/**
 * HemodynIQ — Öğrenci Pratiği İlerleme İzleyici, Analitik & Rapor Üreteci
 *
 * İzlenen veriler:
 *  - Öğrenci kimliği (Ad-Soyad, Öğrenci No, Grup/Şube, opsiyonel e-posta)
 *  - 9 modül bazında ziyaret, aktif geçirilen süre (sn), denenen klinik senaryolar,
 *    parametre slider etkileşimleri, grafik/stetoskop/klinik ipuçları kullanımı
 *  - 22 TUS/USMLE vaka sorusu için İLK DENEME doğruluğu (kilitli), güncel yanıt,
 *    toplam deneme sayısı ve zaman damgaları
 *  - Pratik sonu öğrenci gözlem / değerlendirme notu
 *  - Saf JS SHA-256 tabanlı bütünlük doğrulama kodu (HTTP yerel ağlarda da çalışır)
 */

const STORAGE_KEY = 'hemodyniq_practical_session_v1';

/**
 * Saf JS SHA-256 (FIPS 180-4) — HTTPS gerektirmeden (yerel ağ/HTTP laboratuvar bilgisayarları
 * ve Node.js birim testleri dahil) her ortamda senkron kriptografik bütünlük kodu üretir.
 */
export function sha256Hex(message) {
  const bytes = new TextEncoder().encode(String(message));
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;

  const view = new DataView(padded.buffer);
  const hiBits = Math.floor(bitLen / 0x100000000);
  const loBits = bitLen >>> 0;
  view.setUint32(paddedLen - 8, hiBits, false);
  view.setUint32(paddedLen - 4, loBits, false);

  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((n) => n.toString(16).padStart(8, '0'))
    .join('');
}

export function formatDuration(totalSeconds, lang = 'tr') {
  const sec = Math.max(0, Math.round(totalSeconds || 0));
  const hrs = Math.floor(sec / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  const remSec = sec % 60;
  if (lang === 'tr') {
    if (hrs > 0) return `${hrs} sa ${mins} dk ${remSec} sn`;
    if (mins > 0) return `${mins} dk ${remSec} sn`;
    return `${remSec} sn`;
  }
  if (hrs > 0) return `${hrs}h ${mins}m ${remSec}s`;
  if (mins > 0) return `${mins}m ${remSec}s`;
  return `${remSec}s`;
}

function createEmptyModuleStats() {
  return {
    visited: false,
    firstVisitedAt: null,
    activeSeconds: 0,
    presetsExplored: [],
    sliderInteractions: 0,
    slidersTouched: [],
    viewedChart: false,
    usedStethoscope: false,
    viewedNotes: false,
    viewedQuiz: false
  };
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export class PracticalProgressTracker {
  constructor(moduleIds, storage = null) {
    this.moduleIds = [...moduleIds];
    this.storage = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    this.state = this.load() || this.createFreshSession();
    this.ensureAllModulesPresent();
    this.save();
  }

  createFreshSession() {
    const nowIso = new Date().toISOString();
    const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
    const modules = {};
    this.moduleIds.forEach((id) => {
      modules[id] = createEmptyModuleStats();
    });
    return {
      version: 1,
      sessionId: `LAB-${nowIso.slice(0, 10).replace(/-/g, '')}-${rand}`,
      startedAt: nowIso,
      lastActivityAt: nowIso,
      instructorMode: false,
      student: {
        fullName: '',
        studentId: '',
        group: '',
        email: ''
      },
      instructorEmailOverride: '',
      reflectionNote: '',
      modules,
      quizAttempts: {},
      submissions: []
    };
  }

  ensureAllModulesPresent() {
    if (!this.state.modules || typeof this.state.modules !== 'object') {
      this.state.modules = {};
    }
    this.moduleIds.forEach((id) => {
      if (!this.state.modules[id]) {
        this.state.modules[id] = createEmptyModuleStats();
      }
    });
    if (!this.state.quizAttempts) this.state.quizAttempts = {};
    if (!this.state.submissions) this.state.submissions = [];
    if (!this.state.student) {
      this.state.student = { fullName: '', studentId: '', group: '', email: '' };
    }
  }

  load() {
    if (!this.storage) return null;
    try {
      const raw = this.storage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  save() {
    if (!this.storage) return;
    try {
      this.storage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (_) {}
  }

  touch() {
    this.state.lastActivityAt = new Date().toISOString();
  }

  hasStudentIdentity() {
    return Boolean(this.state.student.fullName.trim() && this.state.student.studentId.trim());
  }

  setStudentInfo({ fullName, studentId, group = '', email = '' }) {
    this.state.student = {
      fullName: String(fullName || '').trim(),
      studentId: String(studentId || '').trim(),
      group: String(group || '').trim(),
      email: String(email || '').trim()
    };
    this.state.instructorMode = false;
    this.touch();
    this.save();
  }

  enableInstructorPreviewMode() {
    this.state.instructorMode = true;
    this.touch();
    this.save();
  }

  setInstructorEmailOverride(email) {
    this.state.instructorEmailOverride = String(email || '').trim();
    this.save();
  }

  setReflectionNote(note) {
    this.state.reflectionNote = String(note || '');
    this.touch();
    this.save();
  }

  resetSession() {
    this.state = this.createFreshSession();
    this.save();
  }

  resetQuizAttemptsOnly() {
    this.state.quizAttempts = {};
    this.touch();
    this.save();
  }

  recordModuleVisit(moduleId) {
    const m = this.state.modules[moduleId];
    if (!m) return;
    if (!m.visited) {
      m.visited = true;
      m.firstVisitedAt = new Date().toISOString();
    }
    this.touch();
    this.save();
  }

  recordActiveTick(moduleId, seconds = 1) {
    const m = this.state.modules[moduleId];
    if (!m || seconds <= 0) return;
    if (!m.visited) {
      m.visited = true;
      m.firstVisitedAt = new Date().toISOString();
    }
    m.activeSeconds += seconds;
    this.touch();
    this.save();
  }

  recordPresetExplored(moduleId, presetId) {
    const m = this.state.modules[moduleId];
    if (!m || !presetId || presetId === 'custom') return;
    if (!m.presetsExplored.includes(presetId)) {
      m.presetsExplored.push(presetId);
    }
    this.touch();
    this.save();
  }

  recordSliderInteraction(moduleId, paramKey) {
    const m = this.state.modules[moduleId];
    if (!m) return;
    m.sliderInteractions += 1;
    if (paramKey && !m.slidersTouched.includes(paramKey)) {
      m.slidersTouched.push(paramKey);
    }
    this.touch();
    this.save();
  }

  recordChartViewed(moduleId) {
    const m = this.state.modules[moduleId];
    if (!m) return;
    m.viewedChart = true;
    this.touch();
    this.save();
  }

  recordStethoscopeUsed(moduleId) {
    const m = this.state.modules[moduleId];
    if (!m) return;
    m.usedStethoscope = true;
    this.touch();
    this.save();
  }

  recordTabViewed(moduleId, tabId) {
    const m = this.state.modules[moduleId];
    if (!m) return;
    if (tabId === 'notes') m.viewedNotes = true;
    if (tabId === 'quiz') m.viewedQuiz = true;
    this.touch();
    this.save();
  }

  /**
   * Vaka sorusu cevabını kaydeder.
   * İlk deneme cevabı (firstAnswerIndex / firstAnswerCorrect) kilitlidir;
   * öğrenci daha sonra başka şık denese bile eğitmen raporda hem ilk deneme
   * başarısını hem toplam deneme sayısını şeffaf biçimde görür.
   */
  recordQuizAnswer(moduleId, questionId, selectedIndex, correctIndex) {
    const nowIso = new Date().toISOString();
    const isCorrect = selectedIndex === correctIndex;
    const existing = this.state.quizAttempts[questionId];

    if (!existing) {
      this.state.quizAttempts[questionId] = {
        moduleId,
        questionId,
        firstAnswerIndex: selectedIndex,
        firstAnswerCorrect: isCorrect,
        firstAnsweredAt: nowIso,
        latestAnswerIndex: selectedIndex,
        latestAnswerCorrect: isCorrect,
        latestAnsweredAt: nowIso,
        attemptCount: 1
      };
    } else {
      existing.latestAnswerIndex = selectedIndex;
      existing.latestAnswerCorrect = isCorrect;
      existing.latestAnsweredAt = nowIso;
      existing.attemptCount += 1;
    }

    const m = this.state.modules[moduleId];
    if (m) m.viewedQuiz = true;
    this.touch();
    this.save();
  }

  recordSubmission({ method, recipient, verificationCode, emailSent }) {
    this.state.submissions.push({
      submittedAt: new Date().toISOString(),
      method,
      recipient,
      verificationCode,
      emailSent: Boolean(emailSent)
    });
    this.save();
  }

  /**
   * 9 modül ve 22 vaka sorusu için kapsamlı pratik özetini hesaplar.
   */
  computeSummary(modulesList, quizzesMap, criteria = { minPresetsOrSliders: 1, requireAllModuleQuizzes: true }) {
    let totalActiveSeconds = 0;
    let visitedModulesCount = 0;
    let completedModulesCount = 0;
    let totalPresetsCount = 0;
    let totalPresetsExplored = 0;
    let totalSliderInteractions = 0;
    let chartsViewedCount = 0;
    let stethoscopesUsedCount = 0;
    let notesViewedCount = 0;

    let totalQuestions = 0;
    let answeredQuestions = 0;
    let firstAttemptCorrect = 0;
    let latestCorrect = 0;
    let totalQuizAttempts = 0;

    const moduleBreakdown = [];
    const questionDetails = [];

    modulesList.forEach((mod) => {
      const m = this.state.modules[mod.id] || createEmptyModuleStats();
      const modQuestions = quizzesMap[mod.id] || [];
      const modTotalPresets = (mod.presets || []).length;

      totalActiveSeconds += m.activeSeconds;
      if (m.visited) visitedModulesCount++;
      totalPresetsCount += modTotalPresets;
      totalPresetsExplored += m.presetsExplored.length;
      totalSliderInteractions += m.sliderInteractions;
      if (m.viewedChart) chartsViewedCount++;
      if (m.usedStethoscope) stethoscopesUsedCount++;
      if (m.viewedNotes) notesViewedCount++;

      let modAnswered = 0;
      let modFirstCorrect = 0;
      let modLatestCorrect = 0;
      let modAttempts = 0;

      modQuestions.forEach((q, idx) => {
        totalQuestions++;
        const rec = this.state.quizAttempts[q.id];
        if (rec) {
          answeredQuestions++;
          modAnswered++;
          totalQuizAttempts += rec.attemptCount;
          modAttempts += rec.attemptCount;
          if (rec.firstAnswerCorrect) {
            firstAttemptCorrect++;
            modFirstCorrect++;
          }
          if (rec.latestAnswerCorrect) {
            latestCorrect++;
            modLatestCorrect++;
          }
        }
        questionDetails.push({
          moduleId: mod.id,
          moduleNumber: mod.number,
          moduleShortTitle: mod.shortTitle,
          questionId: q.id,
          questionIndex: idx + 1,
          stemPreview: q.stem.length > 96 ? `${q.stem.slice(0, 96)}…` : q.stem,
          correctIndex: q.correctIndex,
          answered: Boolean(rec),
          firstAnswerIndex: rec ? rec.firstAnswerIndex : null,
          firstAnswerCorrect: rec ? rec.firstAnswerCorrect : false,
          latestAnswerIndex: rec ? rec.latestAnswerIndex : null,
          latestAnswerCorrect: rec ? rec.latestAnswerCorrect : false,
          attemptCount: rec ? rec.attemptCount : 0,
          firstAnsweredAt: rec ? rec.firstAnsweredAt : null
        });
      });

      const exploredEnough =
        m.presetsExplored.length >= (criteria.minPresetsOrSliders ?? 1) ||
        m.sliderInteractions >= 2;
      const quizzesDone = !criteria.requireAllModuleQuizzes || modQuestions.length === 0 || modAnswered === modQuestions.length;

      let status = 'not_started';
      if (m.visited && exploredEnough && quizzesDone) {
        status = 'completed';
        completedModulesCount++;
      } else if (m.visited || modAnswered > 0) {
        status = 'in_progress';
      }

      // Modül içi yüzdelik ilerleme: %20 ziyaret + %30 keşif + %50 vaka soruları
      const visitScore = m.visited ? 20 : 0;
      const exploreScore = exploredEnough ? 30 : Math.min(20, (m.presetsExplored.length + m.sliderInteractions) * 10);
      const quizScore = modQuestions.length > 0 ? Math.round((modAnswered / modQuestions.length) * 50) : 50;
      const moduleProgressPct = Math.min(100, visitScore + exploreScore + quizScore);

      moduleBreakdown.push({
        id: mod.id,
        number: mod.number,
        shortTitle: mod.shortTitle,
        visited: m.visited,
        activeSeconds: m.activeSeconds,
        presetsExploredCount: m.presetsExplored.length,
        totalPresetsCount: modTotalPresets,
        presetsExplored: [...m.presetsExplored],
        sliderInteractions: m.sliderInteractions,
        slidersTouchedCount: m.slidersTouched.length,
        viewedChart: m.viewedChart,
        usedStethoscope: m.usedStethoscope,
        hasStethoscope: Boolean(mod.hasStethoscope),
        viewedNotes: m.viewedNotes,
        questionsTotal: modQuestions.length,
        questionsAnswered: modAnswered,
        firstAttemptCorrect: modFirstCorrect,
        latestCorrect: modLatestCorrect,
        attemptCount: modAttempts,
        status,
        progressPct: moduleProgressPct
      });
    });

    const overallProgressPct = modulesList.length
      ? Math.round(moduleBreakdown.reduce((acc, m) => acc + m.progressPct, 0) / modulesList.length)
      : 0;

    const firstAttemptAccuracyPct = totalQuestions > 0 ? Math.round((firstAttemptCorrect / totalQuestions) * 100) : 0;
    const latestAccuracyPct = totalQuestions > 0 ? Math.round((latestCorrect / totalQuestions) * 100) : 0;

    const summary = {
      sessionId: this.state.sessionId,
      startedAt: this.state.startedAt,
      lastActivityAt: this.state.lastActivityAt,
      generatedAt: new Date().toISOString(),
      student: { ...this.state.student },
      reflectionNote: this.state.reflectionNote,
      totalModules: modulesList.length,
      visitedModulesCount,
      completedModulesCount,
      overallProgressPct,
      totalActiveSeconds,
      totalPresetsCount,
      totalPresetsExplored,
      totalSliderInteractions,
      chartsViewedCount,
      stethoscopesUsedCount,
      notesViewedCount,
      totalQuestions,
      answeredQuestions,
      firstAttemptCorrect,
      firstAttemptAccuracyPct,
      latestCorrect,
      latestAccuracyPct,
      totalQuizAttempts,
      moduleBreakdown,
      questionDetails
    };

    summary.verificationCode = this.computeVerificationCode(summary);
    return summary;
  }

  /**
   * Rapor bütünlüğünü doğrulamak için deterministik SHA-256 doğrulama kodu üretir (HIQ-XXXX-XXXX-XXXX).
   */
  computeVerificationCode(summary) {
    const canonical = [
      'HEMODYNIQ-V4-PRACTICAL',
      summary.sessionId,
      summary.student.studentId || 'ANON',
      summary.student.fullName || 'ANON',
      summary.startedAt,
      summary.totalActiveSeconds,
      summary.overallProgressPct,
      summary.answeredQuestions,
      summary.firstAttemptCorrect,
      summary.latestCorrect,
      summary.totalQuizAttempts,
      summary.moduleBreakdown
        .map((m) => `${m.id}:${m.visited ? 1 : 0}:${m.activeSeconds}:${m.presetsExploredCount}:${m.sliderInteractions}:${m.firstAttemptCorrect}/${m.questionsTotal}`)
        .join('|'),
      summary.questionDetails
        .map((q) => `${q.questionId}:${q.firstAnswerIndex ?? '-'}:${q.latestAnswerIndex ?? '-'}:${q.attemptCount}`)
        .join(',')
    ].join('::');

    const digest = sha256Hex(canonical).toUpperCase();
    return `HIQ-${digest.slice(0, 4)}-${digest.slice(4, 8)}-${digest.slice(8, 12)}`;
  }

  buildReportPayload(modulesList, quizzesMap, lang = 'tr', config = {}) {
    const summary = this.computeSummary(modulesList, quizzesMap, config.completionCriteria);
    const courseName = lang === 'tr'
      ? (config.courseNameTr || 'Kardiyovasküler Akışkanlar Dinamiği Pratiği')
      : (config.courseNameEn || 'Cardiovascular Fluid Dynamics Lab');

    const payload = {
      appVersion: 'HemodynIQ v4.0',
      lang,
      courseName,
      instructorEmail: this.state.instructorEmailOverride || config.instructorEmail || '',
      summary
    };
    payload.plainText = formatPlainTextReport(payload, lang);
    payload.htmlReport = formatPrintableHtmlReport(payload, lang);
    return payload;
  }
}

/**
 * E-posta gövdesi ve pano kopyalama için okunaklı düz metin rapor oluşturur.
 */
export function formatPlainTextReport(payload, lang = 'tr') {
  const tr = lang === 'tr';
  const s = payload.summary;
  const studentName = s.student.fullName || (tr ? '(Girilmedi)' : '(Not provided)');
  const studentId = s.student.studentId || (tr ? '(Girilmedi)' : '(Not provided)');
  const group = s.student.group || '-';
  const letter = (idx) => (typeof idx === 'number' ? String.fromCharCode(65 + idx) : '-');

  const statusText = (st) => {
    if (st === 'completed') return tr ? 'TAMAMLANDI' : 'COMPLETED';
    if (st === 'in_progress') return tr ? 'DEVAM EDİYOR' : 'IN PROGRESS';
    return tr ? 'BAŞLANMADI' : 'NOT STARTED';
  };

  const lines = [];
  lines.push('================================================================');
  lines.push(`HEMODYNIQ — ${payload.courseName.toUpperCase()}`);
  lines.push(tr ? 'ÖĞRENCİ PRATİK İLERLEME & DEĞERLENDİRME RAPORU' : 'STUDENT LAB PROGRESS & ASSESSMENT REPORT');
  lines.push('================================================================');
  lines.push(`${tr ? 'Öğrenci Adı Soyadı' : 'Student Name'}      : ${studentName}`);
  lines.push(`${tr ? 'Öğrenci Numarası' : 'Student ID'}        : ${studentId}`);
  lines.push(`${tr ? 'Grup / Şube' : 'Group / Section'}   : ${group}`);
  if (s.student.email) {
    lines.push(`${tr ? 'Öğrenci E-posta' : 'Student Email'}     : ${s.student.email}`);
  }
  lines.push(`${tr ? 'Oturum Kimliği' : 'Session ID'}        : ${s.sessionId}`);
  lines.push(`${tr ? 'Başlangıç / Rapor' : 'Start / Generated'} : ${new Date(s.startedAt).toLocaleString(tr ? 'tr-TR' : 'en-US')} → ${new Date(s.generatedAt).toLocaleString(tr ? 'tr-TR' : 'en-US')}`);
  lines.push(`${tr ? 'Doğrulama Kodu' : 'Verification Code'} : ${s.verificationCode}`);
  lines.push('');
  lines.push(tr ? '--- GENEL ÖZET ---' : '--- OVERALL SUMMARY ---');
  lines.push(`${tr ? 'Genel Tamamlanma' : 'Overall Progress'}          : %${s.overallProgressPct} (${s.completedModulesCount}/${s.totalModules} ${tr ? 'modül tamamlandı' : 'modules completed'}, ${s.visitedModulesCount}/${s.totalModules} ${tr ? 'ziyaret edildi' : 'visited'})`);
  lines.push(`${tr ? 'Toplam Aktif Pratik Süresi' : 'Total Active Lab Time'}     : ${formatDuration(s.totalActiveSeconds, lang)}`);
  lines.push(`${tr ? 'İlk Deneme Vaka Başarısı' : 'First-Attempt Quiz Score'}  : ${s.firstAttemptCorrect} / ${s.totalQuestions} (%${s.firstAttemptAccuracyPct})`);
  lines.push(`${tr ? 'Güncel Vaka Skoru' : 'Final Quiz Score'}          : ${s.latestCorrect} / ${s.totalQuestions} (%${s.latestAccuracyPct}) [${tr ? 'Yanıtlanan' : 'Answered'}: ${s.answeredQuestions}/${s.totalQuestions}, ${tr ? 'Toplam Deneme' : 'Total Attempts'}: ${s.totalQuizAttempts}]`);
  lines.push(`${tr ? 'Klinik Senaryo Keşfi' : 'Clinical Presets Explored'} : ${s.totalPresetsExplored} / ${s.totalPresetsCount} | ${tr ? 'Slider Etkileşimi' : 'Slider Interactions'}: ${s.totalSliderInteractions}`);
  lines.push(`${tr ? 'Bilimsel Araç Kullanımı' : 'Tools Used'}                : ${tr ? 'Grafik' : 'Charts'} (${s.chartsViewedCount}/9), ${tr ? 'Stetoskop' : 'Stethoscope'} (${s.stethoscopesUsedCount}/3), ${tr ? 'Klinik İpuçları' : 'Clinical Pearls'} (${s.notesViewedCount}/9)`);
  lines.push('');
  lines.push(tr ? '--- 9 MODÜL BAZLI İLERLEME ---' : '--- PER-MODULE BREAKDOWN ---');
  s.moduleBreakdown.forEach((m) => {
    const tools = [];
    if (m.viewedChart) tools.push(tr ? 'Grafik' : 'Chart');
    if (m.usedStethoscope) tools.push(tr ? 'Stetoskop' : 'Steth');
    if (m.viewedNotes) tools.push(tr ? 'İpuçları' : 'Pearls');
    lines.push(
      `${m.number}. ${m.shortTitle.padEnd(22)} | ${statusText(m.status).padEnd(12)} | %${String(m.progressPct).padStart(3)} | ` +
      `${tr ? 'Süre' : 'Time'}: ${formatDuration(m.activeSeconds, lang).padEnd(10)} | ` +
      `${tr ? 'Senaryo' : 'Presets'}: ${m.presetsExploredCount}/${m.totalPresetsCount} | ` +
      `Slider: ${m.sliderInteractions} | ` +
      `${tr ? 'Vaka (İlk/Son)' : 'Quiz (1st/Fin)'}: ${m.firstAttemptCorrect}/${m.latestCorrect}/${m.questionsTotal}` +
      (tools.length ? ` | [${tools.join(', ')}]` : '')
    );
  });

  lines.push('');
  lines.push(tr ? '--- VAKA SORULARI DETAYI (İLK DENEME vs SON CEVAP) ---' : '--- CLINICAL CASE DETAILS (1ST ATTEMPT vs FINAL) ---');
  s.questionDetails.forEach((q) => {
    if (!q.answered) {
      lines.push(`  [ ] M${q.moduleNumber}-S${q.questionIndex} (${q.questionId}): ${tr ? 'Yanıtlanmadı' : 'Unanswered'}`);
    } else {
      const firstMark = q.firstAnswerCorrect ? '✓' : '✗';
      const latestMark = q.latestAnswerCorrect ? '✓' : '✗';
      lines.push(
        `  [${firstMark}] M${q.moduleNumber}-S${q.questionIndex} (${q.questionId}): ` +
        `${tr ? 'İlk' : '1st'}=${letter(q.firstAnswerIndex)}(${firstMark}) | ` +
        `${tr ? 'Son' : 'Final'}=${letter(q.latestAnswerIndex)}(${latestMark}) | ` +
        `${tr ? 'Doğru' : 'Key'}=${letter(q.correctIndex)} | ` +
        `${tr ? 'Deneme' : 'Tries'}=${q.attemptCount}`
      );
    }
  });

  lines.push('');
  lines.push(tr ? '--- ÖĞRENCİ PRATİK GÖZLEM / DEĞERLENDİRME NOTU ---' : '--- STUDENT LAB REFLECTION NOTE ---');
  lines.push(s.reflectionNote && s.reflectionNote.trim()
    ? s.reflectionNote.trim()
    : (tr ? '(Öğrenci ek not girmedi.)' : '(No reflection note entered.)'));
  lines.push('');
  lines.push('================================================================');
  lines.push(`${tr ? 'Bütünlük Doğrulama Kodu (SHA-256)' : 'Integrity Verification Code (SHA-256)'}: ${s.verificationCode}`);
  lines.push('================================================================');

  return lines.join('\n');
}

/**
 * Hem HTML e-posta gövdesi hem de tarayıcıdan Yazdır / PDF Kaydet için şık rapor üretir.
 */
export function formatPrintableHtmlReport(payload, lang = 'tr') {
  const tr = lang === 'tr';
  const s = payload.summary;
  const letter = (idx) => (typeof idx === 'number' ? String.fromCharCode(65 + idx) : '—');
  const statusBadge = (st) => {
    if (st === 'completed') return `<span style="background:#dcfce7;color:#166534;padding:2px 8px;border-radius:999px;font-weight:700;font-size:11px;">${tr ? 'Tamamlandı' : 'Completed'}</span>`;
    if (st === 'in_progress') return `<span style="background:#fef3c7;color:#92400e;padding:2px 8px;border-radius:999px;font-weight:700;font-size:11px;">${tr ? 'Devam Ediyor' : 'In Progress'}</span>`;
    return `<span style="background:#f1f5f9;color:#475569;padding:2px 8px;border-radius:999px;font-weight:700;font-size:11px;">${tr ? 'Başlanmadı' : 'Not Started'}</span>`;
  };

  const moduleRows = s.moduleBreakdown
    .map(
      (m) => `
      <tr>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;font-weight:600;">${m.number}. ${escapeHtml(m.shortTitle)}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;">${statusBadge(m.status)}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">%${m.progressPct}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">${escapeHtml(formatDuration(m.activeSeconds, lang))}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">${m.presetsExploredCount}/${m.totalPresetsCount}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">${m.sliderInteractions}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">${m.firstAttemptCorrect}/${m.questionsTotal} (${m.latestCorrect}/${m.questionsTotal})</td>
      </tr>
    `
    )
    .join('');

  const quizRows = s.questionDetails
    .map(
      (q) => `
      <tr>
        <td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;font-weight:600;">M${q.moduleNumber} · ${escapeHtml(q.moduleShortTitle)}</td>
        <td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;font-size:12px;color:#334155;">${escapeHtml(q.stemPreview)}</td>
        <td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:center;font-weight:700;color:${!q.answered ? '#64748b' : q.firstAnswerCorrect ? '#059669' : '#dc2626'};">
          ${q.answered ? `${letter(q.firstAnswerIndex)} (${q.firstAnswerCorrect ? '✓' : '✗'})` : '—'}
        </td>
        <td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:center;font-weight:700;color:${!q.answered ? '#64748b' : q.latestAnswerCorrect ? '#059669' : '#dc2626'};">
          ${q.answered ? `${letter(q.latestAnswerIndex)} (${q.latestAnswerCorrect ? '✓' : '✗'})` : '—'}
        </td>
        <td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">${letter(q.correctIndex)}</td>
        <td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">${q.attemptCount}</td>
      </tr>
    `
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <title>HemodynIQ — ${escapeHtml(s.student.fullName || 'Student')} (${escapeHtml(s.student.studentId || '-')})</title>
</head>
<body style="font-family:Inter,Segoe UI,Arial,sans-serif;background:#f8fafc;color:#0f172a;margin:0;padding:24px;">
  <div style="max-width:860px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;padding:28px;">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #0284c7;padding-bottom:14px;margin-bottom:18px;gap:16px;flex-wrap:wrap;">
      <div>
        <div style="font-size:12px;font-weight:700;color:#0284c7;text-transform:uppercase;letter-spacing:0.05em;">HemodynIQ v4.0</div>
        <h1 style="margin:4px 0 2px;font-size:20px;">${escapeHtml(payload.courseName)}</h1>
        <div style="font-size:13px;color:#475569;">${tr ? 'Öğrenci Pratik İlerleme ve Değerlendirme Raporu' : 'Student Practical Progress & Assessment Report'}</div>
      </div>
      <div style="text-align:right;font-size:12px;color:#334155;">
        <div><strong>${tr ? 'Doğrulama Kodu:' : 'Verification:'}</strong> <code style="background:#f1f5f9;padding:2px 6px;border-radius:4px;font-weight:700;">${escapeHtml(s.verificationCode)}</code></div>
        <div style="margin-top:4px;">${tr ? 'Rapor Tarihi:' : 'Generated:'} ${escapeHtml(new Date(s.generatedAt).toLocaleString(tr ? 'tr-TR' : 'en-US'))}</div>
      </div>
    </div>

    <table style="width:100%;border-collapse:collapse;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:18px;font-size:13px;">
      <tr>
        <td style="padding:10px 14px;"><strong>${tr ? 'Öğrenci:' : 'Student:'}</strong> ${escapeHtml(s.student.fullName || '—')}</td>
        <td style="padding:10px 14px;"><strong>${tr ? 'Öğrenci No:' : 'Student ID:'}</strong> ${escapeHtml(s.student.studentId || '—')}</td>
        <td style="padding:10px 14px;"><strong>${tr ? 'Grup / Şube:' : 'Group:'}</strong> ${escapeHtml(s.student.group || '—')}</td>
      </tr>
      <tr>
        <td style="padding:10px 14px;border-top:1px solid #e2e8f0;"><strong>${tr ? 'E-posta:' : 'Email:'}</strong> ${escapeHtml(s.student.email || '—')}</td>
        <td style="padding:10px 14px;border-top:1px solid #e2e8f0;"><strong>${tr ? 'Oturum ID:' : 'Session:'}</strong> ${escapeHtml(s.sessionId)}</td>
        <td style="padding:10px 14px;border-top:1px solid #e2e8f0;"><strong>${tr ? 'Toplam Süre:' : 'Active Time:'}</strong> ${escapeHtml(formatDuration(s.totalActiveSeconds, lang))}</td>
      </tr>
    </table>

    <table style="width:100%;border-collapse:separate;border-spacing:10px 0;margin:0 -10px 20px;">
      <tr>
        <td style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:12px;text-align:center;width:25%;">
          <div style="font-size:11px;color:#1d4ed8;font-weight:700;">${tr ? 'GENEL İLERLEME' : 'OVERALL PROGRESS'}</div>
          <div style="font-size:22px;font-weight:800;color:#0f172a;margin-top:4px;">%${s.overallProgressPct}</div>
          <div style="font-size:11px;color:#475569;">${s.completedModulesCount}/${s.totalModules} ${tr ? 'Modül Tamam' : 'Modules Done'}</div>
        </td>
        <td style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:10px;padding:12px;text-align:center;width:25%;">
          <div style="font-size:11px;color:#047857;font-weight:700;">${tr ? 'İLK DENEME SKORU' : '1ST ATTEMPT QUIZ'}</div>
          <div style="font-size:22px;font-weight:800;color:#0f172a;margin-top:4px;">${s.firstAttemptCorrect}/${s.totalQuestions}</div>
          <div style="font-size:11px;color:#475569;">%${s.firstAttemptAccuracyPct} ${tr ? 'Doğruluk' : 'Accuracy'}</div>
        </td>
        <td style="background:#fdf4ff;border:1px solid #f0abfc;border-radius:10px;padding:12px;text-align:center;width:25%;">
          <div style="font-size:11px;color:#86198f;font-weight:700;">${tr ? 'GÜNCEL VAKA SKORU' : 'FINAL QUIZ SCORE'}</div>
          <div style="font-size:22px;font-weight:800;color:#0f172a;margin-top:4px;">${s.latestCorrect}/${s.totalQuestions}</div>
          <div style="font-size:11px;color:#475569;">${s.totalQuizAttempts} ${tr ? 'Toplam Deneme' : 'Total Attempts'}</div>
        </td>
        <td style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:12px;text-align:center;width:25%;">
          <div style="font-size:11px;color:#b45309;font-weight:700;">${tr ? 'ETKİLEŞİM' : 'INTERACTIONS'}</div>
          <div style="font-size:22px;font-weight:800;color:#0f172a;margin-top:4px;">${s.totalPresetsExplored}/${s.totalPresetsCount}</div>
          <div style="font-size:11px;color:#475569;">${s.totalSliderInteractions} Slider · ${s.chartsViewedCount} ${tr ? 'Grafik' : 'Charts'}</div>
        </td>
      </tr>
    </table>

    <h2 style="font-size:15px;margin:18px 0 8px;color:#0f172a;">${tr ? '9 Biyofizik Modülü İlerleme Tablosu' : '9 Biophysical Modules Breakdown'}</h2>
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;margin-bottom:22px;">
      <thead>
        <tr style="background:#f1f5f9;color:#334155;">
          <th style="padding:8px 10px;text-align:left;">${tr ? 'Modül' : 'Module'}</th>
          <th style="padding:8px 10px;text-align:left;">${tr ? 'Durum' : 'Status'}</th>
          <th style="padding:8px 10px;text-align:center;">${tr ? 'İlerleme' : 'Progress'}</th>
          <th style="padding:8px 10px;text-align:center;">${tr ? 'Süre' : 'Time'}</th>
          <th style="padding:8px 10px;text-align:center;">${tr ? 'Senaryo' : 'Presets'}</th>
          <th style="padding:8px 10px;text-align:center;">Slider</th>
          <th style="padding:8px 10px;text-align:center;">${tr ? 'Vaka İlk (Son)' : 'Quiz 1st (Fin)'}</th>
        </tr>
      </thead>
      <tbody>${moduleRows}</tbody>
    </table>

    <h2 style="font-size:15px;margin:18px 0 8px;color:#0f172a;">${tr ? 'Öğrenci Pratik Gözlem / Değerlendirme Notu' : 'Student Lab Reflection Note'}</h2>
    <div style="background:#f8fafc;border-left:4px solid #0284c7;padding:12px 14px;border-radius:0 8px 8px 0;font-size:13px;line-height:1.6;margin-bottom:22px;white-space:pre-wrap;">${escapeHtml(s.reflectionNote && s.reflectionNote.trim() ? s.reflectionNote.trim() : (tr ? 'Öğrenci ek not girmedi.' : 'No reflection note entered.'))}</div>

    <h2 style="font-size:15px;margin:18px 0 8px;color:#0f172a;">${tr ? 'Vaka Soruları Performans Detayı (22 Soru)' : 'Clinical Case Performance Detail (22 Cases)'}</h2>
    <table style="width:100%;border-collapse:collapse;font-size:12px;">
      <thead>
        <tr style="background:#f1f5f9;color:#334155;">
          <th style="padding:7px 10px;text-align:left;">${tr ? 'Modül' : 'Module'}</th>
          <th style="padding:7px 10px;text-align:left;">${tr ? 'Vaka Özeti' : 'Case Summary'}</th>
          <th style="padding:7px 10px;text-align:center;">${tr ? 'İlk Deneme' : '1st Try'}</th>
          <th style="padding:7px 10px;text-align:center;">${tr ? 'Son Cevap' : 'Final'}</th>
          <th style="padding:7px 10px;text-align:center;">${tr ? 'Anahtar' : 'Key'}</th>
          <th style="padding:7px 10px;text-align:center;">${tr ? 'Deneme' : 'Tries'}</th>
        </tr>
      </thead>
      <tbody>${quizRows}</tbody>
    </table>
  </div>
</body>
</html>`;
}
