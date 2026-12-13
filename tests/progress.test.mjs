/**
 * HemodynIQ — Student Practical Progress Tracker & Report Integrity Test Suite
 * Run with: node tests/progress.test.mjs
 */

import assert from 'node:assert/strict';
import { MODULES_CONFIG } from '../src/data/modulesConfig.js';
import { CLINICAL_QUIZZES } from '../src/data/clinicalQuizzes.js';
import { MODULES_CONFIG_TR, CLINICAL_QUIZZES_TR } from '../src/data/i18n_tr.js';
import { PRACTICAL_CONFIG_DEFAULTS } from '../src/config/practicalConfig.js';
import {
  PracticalProgressTracker,
  sha256Hex,
  formatDuration,
  formatPlainTextReport,
  formatPrintableHtmlReport
} from '../src/engine/progressTracker.js';

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k)
  };
}

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`  ✓ ${name}`);
}

console.log('Running HemodynIQ Practical Progress & Reporting Test Suite...\n');

test('SHA-256 pure JS implementation matches NIST standard test vector ("abc")', () => {
  const expected = 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';
  assert.equal(sha256Hex('abc'), expected);
  assert.equal(
    sha256Hex(''),
    'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
  );
});

test('Tracker persists student identity, active time, presets, sliders, chart, stethoscope, and reflection', () => {
  const mem = createMemoryStorage();
  const ids = MODULES_CONFIG.map((m) => m.id);
  const tracker = new PracticalProgressTracker(ids, mem);

  assert.equal(tracker.hasStudentIdentity(), false);
  tracker.setStudentInfo({
    fullName: 'Zeynep Yılmaz',
    studentId: '202401045',
    group: 'Grup A',
    email: 'zeynep@uni.edu.tr'
  });
  assert.equal(tracker.hasStudentIdentity(), true);

  tracker.recordModuleVisit('poiseuille');
  tracker.recordActiveTick('poiseuille', 45);
  tracker.recordPresetExplored('poiseuille', 'atherosclerosis');
  tracker.recordPresetExplored('poiseuille', 'atherosclerosis'); // duplicate ignored
  tracker.recordSliderInteraction('poiseuille', 'radiusMm');
  tracker.recordChartViewed('poiseuille');
  tracker.recordTabViewed('poiseuille', 'notes');

  tracker.recordModuleVisit('reynolds');
  tracker.recordStethoscopeUsed('reynolds');
  tracker.setReflectionNote('Yarıçapın 4. kuvveti akımı dramatik biçimde etkiliyor.');

  // Reload from memory storage to verify persistence
  const reloaded = new PracticalProgressTracker(ids, mem);
  assert.equal(reloaded.state.student.fullName, 'Zeynep Yılmaz');
  assert.equal(reloaded.state.modules.poiseuille.activeSeconds, 45);
  assert.equal(reloaded.state.modules.poiseuille.presetsExplored.length, 1);
  assert.equal(reloaded.state.modules.poiseuille.sliderInteractions, 1);
  assert.equal(reloaded.state.modules.reynolds.usedStethoscope, true);
  assert.ok(reloaded.state.reflectionNote.includes('4. kuvveti'));
});

test('Quiz telemetry locks first-attempt answer even when student retries', () => {
  const mem = createMemoryStorage();
  const tracker = new PracticalProgressTracker(MODULES_CONFIG.map((m) => m.id), mem);

  const q1 = CLINICAL_QUIZZES_TR.poiseuille[0]; // correctIndex = 3
  const q2 = CLINICAL_QUIZZES_TR.poiseuille[1]; // correctIndex = 1
  const q3 = CLINICAL_QUIZZES_TR.poiseuille[2]; // correctIndex = 2

  // Wrong on first try, then corrected on second try
  tracker.recordQuizAnswer('poiseuille', q1.id, 0, q1.correctIndex);
  tracker.recordQuizAnswer('poiseuille', q1.id, q1.correctIndex, q1.correctIndex);
  // Correct on first try
  tracker.recordQuizAnswer('poiseuille', q2.id, q2.correctIndex, q2.correctIndex);
  tracker.recordQuizAnswer('poiseuille', q3.id, q3.correctIndex, q3.correctIndex);

  tracker.recordModuleVisit('poiseuille');
  tracker.recordPresetExplored('poiseuille', 'atherosclerosis');

  const summary = tracker.computeSummary(MODULES_CONFIG_TR, CLINICAL_QUIZZES_TR);
  const poisMod = summary.moduleBreakdown.find((m) => m.id === 'poiseuille');

  assert.equal(summary.answeredQuestions, 3);
  assert.equal(summary.firstAttemptCorrect, 2, 'First-attempt score must remain 2/3 after retry');
  assert.equal(summary.latestCorrect, 3, 'Latest score must reflect 3/3');
  assert.equal(summary.totalQuizAttempts, 4, 'Total attempts must count all 4 clicks');
  assert.equal(poisMod.status, 'completed', 'Poiseuille module must be marked completed');
  assert.equal(poisMod.progressPct, 100);
});

test('Verification checksum is deterministic and tamper-sensitive', () => {
  const mem = createMemoryStorage();
  const tracker = new PracticalProgressTracker(MODULES_CONFIG.map((m) => m.id), mem);
  tracker.setStudentInfo({ fullName: 'Ali Demir', studentId: '2024001', group: 'B' });
  tracker.recordModuleVisit('laplace');
  tracker.recordActiveTick('laplace', 120);

  const s1 = tracker.computeSummary(MODULES_CONFIG_TR, CLINICAL_QUIZZES_TR);
  const s2 = tracker.computeSummary(MODULES_CONFIG_TR, CLINICAL_QUIZZES_TR);
  assert.match(s1.verificationCode, /^HIQ-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/);
  assert.equal(s1.verificationCode, s2.verificationCode, 'Same state must yield identical verification code');

  // Tamper check: changing firstAttemptCorrect changes verification code
  const tampered = { ...s1, firstAttemptCorrect: s1.firstAttemptCorrect + 1 };
  const tamperedCode = tracker.computeVerificationCode(tampered);
  assert.notEqual(tamperedCode, s1.verificationCode, 'Tampering with score must invalidate checksum');
});

test('Report payload generates valid Plain Text and Printable HTML in both TR & EN', () => {
  const mem = createMemoryStorage();
  const tracker = new PracticalProgressTracker(MODULES_CONFIG.map((m) => m.id), mem);
  tracker.setStudentInfo({ fullName: 'Dr. Adayı <Test>', studentId: '2024999', group: 'Şube 1' });
  tracker.recordModuleVisit('starling');
  tracker.recordActiveTick('starling', 65);
  tracker.setReflectionNote('Sepsis durumunda Kf artışı ödemi hızlandırıyor.');

  const payloadTr = tracker.buildReportPayload(MODULES_CONFIG_TR, CLINICAL_QUIZZES_TR, 'tr', PRACTICAL_CONFIG_DEFAULTS);
  const payloadEn = tracker.buildReportPayload(MODULES_CONFIG, CLINICAL_QUIZZES, 'en', PRACTICAL_CONFIG_DEFAULTS);

  assert.ok(payloadTr.plainText.includes(payloadTr.summary.verificationCode));
  assert.ok(payloadTr.plainText.includes('Sepsis durumunda Kf artışı'));
  assert.ok(payloadTr.htmlReport.includes('&lt;Test&gt;'), 'HTML report must escape special characters');
  assert.ok(payloadEn.plainText.includes('STUDENT LAB PROGRESS'));
  assert.ok(formatPrintableHtmlReport(payloadEn, 'en').includes('Student Practical Progress'));
  assert.equal(formatDuration(125, 'tr'), '2 dk 5 sn');
  assert.equal(formatDuration(125, 'en'), '2m 5s');
});

test('Shared-PC session lifecycle: unfinished session persists while submitted session flags auto-reset', () => {
  const mem = createMemoryStorage();
  const ids = MODULES_CONFIG.map((m) => m.id);
  const t1 = new PracticalProgressTracker(ids, mem);
  t1.setStudentInfo({ fullName: 'Ayşe Kaya', studentId: '2024555', group: 'Grup C' });
  t1.recordModuleVisit('poiseuille');
  t1.recordActiveTick('poiseuille', 30);

  // Reload mid-lab before submitting -> unfinished session preserved for resume-or-reset prompt
  const t2 = new PracticalProgressTracker(ids, mem);
  assert.equal(t2.hasStudentIdentity(), true);
  assert.equal(t2.isSubmitted(), false);
  assert.equal(t2.state.modules.poiseuille.activeSeconds, 30);

  // Student submits report -> next reload sees isSubmitted() === true and resets cleanly
  t2.recordSubmission({
    method: 'google_apps_script',
    recipient: 'tipbiyofizik@akdeniz.edu.tr',
    verificationCode: 'HIQ-1111-2222-3333',
    emailSent: true
  });
  const t3 = new PracticalProgressTracker(ids, mem);
  assert.equal(t3.isSubmitted(), true);
  t3.resetSession();
  assert.equal(t3.hasStudentIdentity(), false);
  assert.equal(t3.isSubmitted(), false);
  assert.equal(t3.state.modules.poiseuille.activeSeconds, 0);
});

console.log(`\nALL ${passed} PRACTICAL PROGRESS TEST SUITES PASSED CLEANLY!`);
