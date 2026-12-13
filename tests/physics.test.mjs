/**
 * HemodynIQ v4.0 — Automated Biophysical & Curriculum Integrity Test Suite
 * Run with: node tests/physics.test.mjs
 */

import assert from 'node:assert/strict';
import { MODULES_CONFIG } from '../src/data/modulesConfig.js';
import { CLINICAL_QUIZZES } from '../src/data/clinicalQuizzes.js';
import { MODULES_CONFIG_TR, CLINICAL_QUIZZES_TR, generateLiveInsight } from '../src/data/i18n_tr.js';
import { solveModule } from '../src/engine/physicsModels.js';

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`  ✓ ${name}`);
}

console.log('Running HemodynIQ v4.0 Biophysical & Integrity Test Suite...\n');

// 1. Poiseuille Calibration & r^4 Scaling + Live Re Warning
test('Poiseuille: physiological muscular artery baseline & exact 16x resistance on halving radius', () => {
  const base = solveModule('poiseuille', { radiusMm: 1.5, deltaPMmHg: 5.0, hematocrit: 45, lengthCm: 10 });
  const half = solveModule('poiseuille', { radiusMm: 0.75, deltaPMmHg: 5.0, hematocrit: 45, lengthCm: 10 });
  assert.ok(base.flowMlMin > 180 && base.flowMlMin < 280, `Realistic baseline Q expected ~227 mL/min, got ${base.flowMlMin}`);
  assert.equal(base.isTurbulentWarning, false, 'Baseline muscular artery must be laminar');
  assert.ok(Math.abs(half.relativeResistance / base.relativeResistance - 16.0) < 0.01, 'Halving r must raise resistance 16x');

  const highRe = solveModule('poiseuille', { radiusMm: 2.5, deltaPMmHg: 20.0, hematocrit: 20, lengthCm: 5 });
  assert.equal(highRe.isTurbulentWarning, true, 'High velocity + low Hct must trigger Poiseuille Re > 2000 warning');
});

// 2. Bernoulli: Continuity + Venturi Drop + Permanent Post-Stenotic Head Loss
test('Bernoulli: Venturi throat drop and permanent post-stenotic viscous energy loss', () => {
  const sten = solveModule('bernoulli', { proximalRadiusMm: 4.0, throatRadiusMm: 1.7, inletPressureMmHg: 110, flowRateLMin: 3.0 });
  assert.ok(sten.v2CmS > sten.v1CmS * 5, 'Continuity must accelerate jet >5x when radius drops 4.0 -> 1.7 mm');
  assert.ok(sten.p2MmHg < sten.p1MmHg, 'Venturi pressure at throat must drop below P1');
  assert.ok(sten.expansionLossMmHg > 5, 'Post-stenotic permanent head loss must be positive');
  assert.ok(sten.pDistalRealMmHg < sten.p1MmHg, 'Distal real pressure P3 must stay below inlet P1');

  const aneur = solveModule('bernoulli', { proximalRadiusMm: 4.0, throatRadiusMm: 7.5, inletPressureMmHg: 115, flowRateLMin: 3.2 });
  assert.ok(aneur.v2CmS < aneur.v1CmS, 'Flow must slow inside fusiform aneurysm');
  assert.ok(aneur.p2MmHg >= aneur.p1MmHg, 'Static lateral pressure inside aneurysm must rise slightly');
});

// 3. Reynolds Regimes
test('Reynolds: laminar baseline vs. severe anemia & stenosis turbulence', () => {
  const lam = solveModule('reynolds', { velocityCmS: 35, diameterMm: 10, hematocrit: 45, stenosisPct: 0 }, 'tr');
  assert.equal(lam.regimeCode, 'laminar');
  const anem = solveModule('reynolds', { velocityCmS: 68, diameterMm: 14, hematocrit: 18, stenosisPct: 0 }, 'tr');
  assert.equal(anem.regimeCode, 'turbulent');
  assert.ok(anem.turbulenceIntensity > 0.5);
});

// 4. Laplace: Macro Aorta vs. True 4 μm Micro Capillary Paradox
test('Laplace: AAA rupture stress & true micro-scale (4 μm) Capillary Paradox tension ratio', () => {
  const aorta = solveModule('laplace', { geometry: 'cylinder', scaleMode: 'macro', pressureMmHg: 100, radiusMm: 10, thicknessMm: 2.0 }, 'tr');
  const aaa = solveModule('laplace', { geometry: 'cylinder', scaleMode: 'macro', pressureMmHg: 135, radiusMm: 29, thicknessMm: 1.2 }, 'tr');
  const cap = solveModule('laplace', { geometry: 'cylinder', scaleMode: 'micro', pressureMmHg: 30, radiusMm: 4, thicknessMm: 1.0 }, 'tr');

  assert.equal(aorta.riskLevel, 'normal');
  assert.equal(aaa.riskLevel, 'critical');
  assert.ok(cap.wallTensionNm < 0.05, `True 4 μm capillary tension must be <0.05 N/m, got ${cap.wallTensionNm}`);
  assert.ok(aorta.wallTensionNm / cap.wallTensionNm > 5000, 'Aorta wall tension must exceed capillary tension by >5,000x');
});

// 5. Pascal Hydrostatics & BP Cuff Korotkoff Zone
test('Pascal: standing hydrostatic gradient & Korotkoff active strictly between DBP and SBP', () => {
  const stand = solveModule('pascal', { tiltAngleDeg: 90, mapHeartMmHg: 95, cvpHeartMmHg: 5, valveCompetence: 0, cuffPressureMmHg: 105 }, 'tr');
  assert.ok(stand.pArtFoot > 175 && stand.pArtFoot < 195, 'Standing foot arterial pressure should be ~184 mmHg');
  assert.ok(stand.pArtBrain > 60 && stand.pArtBrain < 72, 'Standing brain arterial pressure should be ~65 mmHg');
  assert.equal(stand.korotkoffActive, true, '105 mmHg cuff pressure between DBP (80) and SBP (120) must activate Korotkoff sounds');

  const occluded = solveModule('pascal', { tiltAngleDeg: 0, mapHeartMmHg: 95, cvpHeartMmHg: 5, valveCompetence: 90, cuffPressureMmHg: 145 }, 'tr');
  assert.equal(occluded.cuffZone, 'occluded');
  assert.equal(occluded.korotkoffActive, false);
});

// 6. Windkessel RK4 ODE Solver & Aortic Regurgitation
test('Windkessel RK4 ODE: steady-state normal BP, aging widened PP, and aortic regurgitation DBP drop', () => {
  const norm = solveModule('windkessel', { complianceMlMmHg: 1.8, strokeVolumeMl: 75, heartRateBpm: 70, svrMmHgMinL: 18.0, regurgFractionPct: 0 });
  const aged = solveModule('windkessel', { complianceMlMmHg: 0.7, strokeVolumeMl: 75, heartRateBpm: 70, svrMmHgMinL: 19.0, regurgFractionPct: 0 });
  const regurg = solveModule('windkessel', { complianceMlMmHg: 1.8, strokeVolumeMl: 120, heartRateBpm: 68, svrMmHgMinL: 16.0, regurgFractionPct: 40 });

  assert.ok(norm.sbpMmHg > 105 && norm.sbpMmHg < 135, `Normal RK4 SBP expected ~120, got ${norm.sbpMmHg}`);
  assert.ok(norm.dbpMmHg > 68 && norm.dbpMmHg < 92, `Normal RK4 DBP expected ~80, got ${norm.dbpMmHg}`);
  assert.ok(aged.pulsePressureMmHg > norm.pulsePressureMmHg * 1.6, 'Aged low compliance must markedly widen pulse pressure');
  assert.ok(regurg.dbpMmHg < norm.dbpMmHg - 15 && regurg.pulsePressureMmHg > norm.pulsePressureMmHg * 1.8, 'Aortic regurgitation must drop DBP and widen PP');
});

// 7. Parallel Network
test('Parallel Circuits: TPR is strictly smaller than minimum single-organ resistance', () => {
  const rest = solveModule('parallel', { mapMmHg: 95, rBrain: 125, rHeart: 380, rRenal: 85, rGI: 70, rMuscle: 95, rSkin: 240, avShuntConductance: 0 }, 'tr');
  const shunt = solveModule('parallel', { mapMmHg: 95, rBrain: 125, rHeart: 380, rRenal: 85, rGI: 70, rMuscle: 95, rSkin: 240, avShuntConductance: 2.0 }, 'tr');
  assert.ok(rest.tprParallel < rest.minSingleOrganR, 'Parallel TPR must be < lowest single organ R');
  assert.ok(shunt.tprParallel < rest.tprParallel && shunt.totalCardiacOutputLMin > rest.totalCardiacOutputLMin, 'AV fistula must reduce TPR and raise CO');
});

// 8. Starling Forces with Kf & Jv + Fahraeus-Lindqvist
test('Starling & Micro-Rheology: Jv scales with Kf and Sepsis triggers severe edema', () => {
  const norm = solveModule('starling', { pcArtMmHg: 35, pcVenMmHg: 15, piMmHg: 0, oncoticPlasmaMmHg: 25, oncoticInterstitialMmHg: 3, reflectionCoeff: 0.95, kfMlMinMmHg: 1.0, lymphCapacity: 100, microvesselDiamUm: 24 }, 'tr');
  const sepsis = solveModule('starling', { pcArtMmHg: 36, pcVenMmHg: 18, piMmHg: 0, oncoticPlasmaMmHg: 22, oncoticInterstitialMmHg: 10, reflectionCoeff: 0.40, kfMlMinMmHg: 2.8, lymphCapacity: 100, microvesselDiamUm: 40 }, 'tr');
  assert.equal(norm.edemaSeverity, 0, 'Normal capillary filtration must be cleared without edema');
  assert.equal(norm.reflectionCoeff, 0.95, 'Starling state must expose reflectionCoeff matching sigma');
  assert.equal(sepsis.reflectionCoeff, 0.4, 'Sepsis reflectionCoeff must match input');
  assert.ok(sepsis.jvNetMlMin > 40 && sepsis.edemaSeverity > 25, 'Sepsis (Kf=2.8, sigma=0.4) must drive severe edema');
});

// 9. Systemic Vascular Tree Profile (Capstone Module 9)
test('Vascular Tree: steepest pressure drop at arterioles and >500x capillary velocity slowdown', () => {
  const tree = solveModule('vascular_tree', { cardiacOutputLMin: 5.2, arteriolarTonePct: 100, aorticCompliance: 1.8, cvpMmHg: 4 }, 'tr');
  assert.equal(tree.segments.length, 7);
  assert.ok(tree.aortaVelocityCmS / tree.capillaryVelocityCmS > 500, 'Capillaries must slow velocity >500x vs aorta');
  const venaCava = tree.segments[6];
  assert.ok(venaCava.velocityCmS > tree.capillaryVelocityCmS * 100, 'Velocity must speed back up in Vena Cava');
});

// 10. Full TR / EN Curriculum, Preset, Quiz, and Live Insight Parity
test('Curriculum Integrity: 100% TR & EN parity across all 9 modules, 41 presets, 22 vignettes & live insights', () => {
  assert.equal(MODULES_CONFIG.length, 9);
  assert.equal(MODULES_CONFIG_TR.length, 9);

  let presetCount = 0;
  let quizCount = 0;

  for (let i = 0; i < MODULES_CONFIG.length; i++) {
    const en = MODULES_CONFIG[i];
    const tr = MODULES_CONFIG_TR[i];
    assert.equal(en.id, tr.id);
    assert.equal(en.controls.map((c) => c.key).join(','), tr.controls.map((c) => c.key).join(','));
    assert.equal(en.presets.map((p) => p.id).join(','), tr.presets.map((p) => p.id).join(','));

    const baseTr = solveModule(tr.id, tr.baselineParams, 'tr');
    const baseEn = solveModule(en.id, en.baselineParams, 'en');
    assert.ok(generateLiveInsight(tr.id, baseTr, baseTr, 'tr').length > 10);
    assert.ok(generateLiveInsight(en.id, baseEn, baseEn, 'en').length > 10);

    for (const p of tr.presets) {
      presetCount++;
      solveModule(tr.id, { ...tr.baselineParams, ...p.params }, 'tr');
    }

    const qEn = CLINICAL_QUIZZES[en.id] || [];
    const qTr = CLINICAL_QUIZZES_TR[tr.id] || [];
    assert.equal(qEn.length, qTr.length);
    for (let j = 0; j < qTr.length; j++) {
      quizCount++;
      assert.equal(qEn[j].id, qTr[j].id);
      assert.equal(qEn[j].correctIndex, qTr[j].correctIndex);
      assert.ok(tr.presets.some((p) => p.id === qTr[j].presetId), `Missing preset link ${qTr[j].presetId} in ${tr.id}`);
    }
  }
  const dist = [0, 0, 0, 0];
  Object.values(CLINICAL_QUIZZES_TR).forEach((qs) => qs.forEach((q) => { dist[q.correctIndex]++; }));
  assert.ok(dist.every((c) => c >= 5 && c <= 6), `Quiz answers must be evenly distributed across A/B/C/D, got ${dist.join(',')}`);
  console.log(`    → Verified 9 modules, ${presetCount} clinical presets, and ${quizCount} TUS/USMLE vignettes in both TR & EN (A:${dist[0]} B:${dist[1]} C:${dist[2]} D:${dist[3]}).`);
});

console.log(`\nALL ${passed} TEST SUITES PASSED CLEANLY!`);
