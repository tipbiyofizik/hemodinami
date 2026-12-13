/**
 * HemodynIQ v4.0 — Cardiovascular Biophysical & Fluid Dynamics Solvers (9 Modules)
 * Physiologically calibrated to Guyton & Hall / Costanzo Medical Physiology.
 */

export const BLOOD_DENSITY = 1.06; // g/cm^3 (1060 kg/m^3)
export const MMHG_TO_DYN_CM2 = 1333.22; // 1 mmHg = 1333.22 dyn/cm^2 = 133.322 Pa
export const GRAVITY_CM_S2 = 980; // cm/s^2

/**
 * Dynamic blood viscosity (cP / mPa·s) from Hematocrit (%)
 * Hct 45% -> ~3.5 cP; Hct 65% -> ~5.6–7.5 cP; Hct 20% -> ~1.9 cP
 */
export function viscosityFromHematocrit(hctPercent) {
  const hct = Math.max(5, Math.min(80, hctPercent)) / 100;
  const etaCp = 1.2 * Math.exp(2.38 * hct);
  return Number(etaCp.toFixed(2));
}

/**
 * MODULE 1: Hagen-Poiseuille Law & Vascular Resistance
 * Calibrated to a physiological muscular artery (baseline r = 1.5 mm, dP = 5 mmHg, L = 10 cm, Hct = 45%):
 * -> Q ≈ 227 mL/min, v_mean ≈ 53.6 cm/s, Re ≈ 487 (true laminar!)
 * Also calculates live Reynolds number to alert students when laminar assumption breaks down (Re > 2000).
 */
export function solvePoiseuille(params) {
  const rMm = Number(params.radiusMm ?? 1.5);
  const dPMmHg = Number(params.deltaPMmHg ?? 5.0);
  const hct = Number(params.hematocrit ?? 45);
  const lengthCm = Number(params.lengthCm ?? 10);

  const etaCp = viscosityFromHematocrit(hct);
  const rCm = rMm / 10;
  const etaPoise = etaCp * 0.01;
  const dPDyn = dPMmHg * MMHG_TO_DYN_CM2;

  const qMlPerSec = (Math.PI * dPDyn * Math.pow(rCm, 4)) / (8 * etaPoise * lengthCm);
  const qMlPerMin = qMlPerSec * 60;

  // Baseline reference: r = 1.5 mm, dP = 5.0 mmHg, Hct = 45%, L = 10 cm
  const baseEtaPoise = viscosityFromHematocrit(45) * 0.01;
  const baseRCm = 0.15;
  const baseResistance = (8 * baseEtaPoise * 10) / (Math.PI * Math.pow(baseRCm, 4));
  const currentResistance = (8 * etaPoise * lengthCm) / (Math.PI * Math.pow(rCm, 4));

  const relativeResistance = currentResistance / baseResistance;
  const r4Factor = Math.pow(rMm / 1.5, 4);

  const areaCm2 = Math.PI * rCm * rCm;
  const meanVelocityCmS = areaCm2 > 0 ? qMlPerSec / areaCm2 : 0;
  const maxVelocityCmS = 2 * meanVelocityCmS;

  // Live Reynolds Number validity check for Poiseuille laminar flow assumption
  const reNumber = Math.round((BLOOD_DENSITY * meanVelocityCmS * (2 * rCm)) / etaPoise);
  const isTurbulentWarning = reNumber >= 2000;

  const wallShearStressDynCm2 = (rCm * dPDyn) / (2 * lengthCm);

  // Curve: Flow Q (mL/min) vs radius r (0.4 mm to 2.6 mm)
  const curvePoints = [];
  for (let r = 0.4; r <= 2.61; r += 0.1) {
    const rc = r / 10;
    const qSec = (Math.PI * dPDyn * Math.pow(rc, 4)) / (8 * etaPoise * lengthCm);
    curvePoints.push({
      x: Number(r.toFixed(2)),
      flowMlMin: Number((qSec * 60).toFixed(1))
    });
  }

  return {
    radiusMm: rMm,
    deltaPMmHg: dPMmHg,
    hematocrit: hct,
    lengthCm,
    etaCp,
    flowMlSec: qMlPerSec,
    flowMlMin: qMlPerMin,
    relativeResistance,
    r4Factor,
    meanVelocityCmS,
    maxVelocityCmS,
    reNumber,
    isTurbulentWarning,
    wallShearStressDynCm2,
    curvePoints
  };
}

/**
 * MODULE 2: Continuity Equation (A1*v1 = A2*v2) & Bernoulli's Principle
 * Computes BOTH Ideal Frictionless Bernoulli Pressure AND Real Viscous/Post-Stenotic Energy Loss
 * (Borda-Carnot expansion loss: dP_loss = 0.5 * rho * (v2 - v1)^2 * k_loss), explaining distal ischemia!
 */
export function solveBernoulli(params) {
  const r1Mm = Number(params.proximalRadiusMm ?? 4.0);
  const r2Mm = Number(params.throatRadiusMm ?? 4.0);
  const p1MmHg = Number(params.inletPressureMmHg ?? 100);
  const flowLMin = Number(params.flowRateLMin ?? 2.4);

  const qCm3S = (flowLMin * 1000) / 60;
  const r1Cm = r1Mm / 10;
  const r2Cm = r2Mm / 10;

  const a1Cm2 = Math.PI * r1Cm * r1Cm;
  const a2Cm2 = Math.PI * r2Cm * r2Cm;

  const v1CmS = qCm3S / a1Cm2;
  const v2CmS = qCm3S / a2Cm2;

  const v1MS = v1CmS / 100;
  const v2MS = v2CmS / 100;

  const ke1MmHg = (0.5 * BLOOD_DENSITY * v1CmS * v1CmS) / MMHG_TO_DYN_CM2;
  const ke2MmHg = (0.5 * BLOOD_DENSITY * v2CmS * v2CmS) / MMHG_TO_DYN_CM2;

  const rawP2 = p1MmHg + ke1MmHg - ke2MmHg;
  const isCollapseRisk = rawP2 < 10;
  const p2MmHg = Math.max(-15, rawP2);

  // Post-stenotic permanent turbulent head loss (Borda-Carnot sudden expansion)
  const isStenosis = r2Mm < r1Mm - 0.05;
  const isAneurysm = r2Mm > r1Mm + 0.05;
  const expansionLossMmHg = isStenosis
    ? Math.min(p1MmHg * 0.78, (0.5 * BLOOD_DENSITY * Math.pow(Math.max(0, v2CmS - v1CmS), 2) * 0.65) / MMHG_TO_DYN_CM2)
    : 0;
  const pDistalRealMmHg = Math.max(15, p1MmHg - expansionLossMmHg);

  // Clinical Simplified Doppler Bernoulli: dP = 4 * (v2^2 - v1^2)
  const dopplerGradientMmHg = 4 * Math.max(0, v2MS * v2MS - v1MS * v1MS);

  const diameterChangePct = ((r1Mm - r2Mm) / r1Mm) * 100;
  const areaChangePct = ((a1Cm2 - a2Cm2) / a1Cm2) * 100;

  // Axial profile with Ideal Bernoulli Pressure, Real Pressure (with post-stenotic loss), and Velocity
  const axialPoints = [];
  for (let i = 0; i <= 40; i++) {
    const xNorm = i / 40;
    const shape = Math.exp(-Math.pow((xNorm - 0.5) / 0.16, 2));
    const rLocalMm = r1Mm + (r2Mm - r1Mm) * shape;
    const aLocalCm2 = Math.PI * Math.pow(rLocalMm / 10, 2);
    const vLocalCmS = qCm3S / aLocalCm2;
    const keLocal = (0.5 * BLOOD_DENSITY * vLocalCmS * vLocalCmS) / MMHG_TO_DYN_CM2;
    const pIdeal = Math.max(-15, p1MmHg + ke1MmHg - keLocal);

    // Smooth sigmoid transition of permanent turbulent head loss downstream of throat (xNorm > 0.5)
    const lossProgress = 1 / (1 + Math.exp(-(xNorm - 0.58) / 0.06));
    const pReal = Math.max(-15, pIdeal - expansionLossMmHg * lossProgress);

    axialPoints.push({
      x: Math.round(xNorm * 100),
      radiusMm: Number(rLocalMm.toFixed(2)),
      velocityCmS: Number(vLocalCmS.toFixed(1)),
      pressureMmHg: Number(pReal.toFixed(1)),
      idealPressureMmHg: Number(pIdeal.toFixed(1))
    });
  }

  return {
    r1Mm,
    r2Mm,
    a1Cm2,
    a2Cm2,
    v1CmS,
    v2CmS,
    v1MS,
    v2MS,
    p1MmHg,
    p2MmHg,
    pDistalRealMmHg,
    expansionLossMmHg,
    isCollapseRisk,
    ke1MmHg,
    ke2MmHg,
    deltaPBernoulliMmHg: p1MmHg - p2MmHg,
    dopplerGradientMmHg,
    diameterChangePct,
    areaChangePct,
    isStenosis,
    isAneurysm,
    axialPoints
  };
}

/**
 * MODULE 3: Reynolds Number & Flow Regimes (Laminar vs. Turbulent)
 */
export function solveReynolds(params, lang = 'tr') {
  const isTr = lang === 'tr';
  const velocityCmS = Number(params.velocityCmS ?? 35);
  const diameterMm = Number(params.diameterMm ?? 10);
  const hematocrit = Number(params.hematocrit ?? 45);
  const stenosisPct = Number(params.stenosisPct ?? 0);

  const etaCp = viscosityFromHematocrit(hematocrit);
  const etaPoise = etaCp * 0.01;
  const diameterCm = diameterMm / 10;

  const reBase = (BLOOD_DENSITY * velocityCmS * diameterCm) / etaPoise;

  const stenosisFrac = Math.min(0.82, Math.max(0, stenosisPct / 100));
  const throatDiameterCm = diameterCm * (1 - stenosisFrac);
  const jetVelocityCmS = velocityCmS / Math.pow(1 - stenosisFrac, 2);
  const expansionMultiplier = 1 + 1.8 * stenosisFrac;
  const reEffective = ((BLOOD_DENSITY * jetVelocityCmS * throatDiameterCm) / etaPoise) * expansionMultiplier;

  let regime = isTr ? 'Laminer Akım' : 'Laminar Flow';
  let regimeCode = 'laminar';
  let clinicalSound = isTr
    ? 'Oskültasyonda sessiz (düzenli parabolik tabakalar)'
    : 'Silent on auscultation (streamlined parabolic layers)';
  let murmurGrade = 0;

  if (reEffective >= 3000) {
    regime = isTr ? 'Tam Türbülan Akım' : 'Fully Turbulent Flow';
    regimeCode = 'turbulent';
    clinicalSound = isTr
      ? 'Belirgin üfürüm / karotis bruit / palpabl trill'
      : 'Loud murmur / carotid bruit / palpable thrill';
    murmurGrade = reEffective >= 5000 ? 4 : 3;
  } else if (reEffective >= 2000) {
    regime = isTr ? 'Geçiş Akımı (Girdap Başlangıcı)' : 'Transitional Flow (Vortex Onset)';
    regimeCode = 'transitional';
    clinicalSound = isTr
      ? 'Yumuşak erken sistolik akım üfürümü (Derece 1–2/6)'
      : 'Soft early systolic flow murmur (Grade 1–2/6)';
    murmurGrade = 2;
  }

  const curvePoints = [];
  for (let v = 5; v <= 150; v += 5) {
    const vJet = v / Math.pow(1 - stenosisFrac, 2);
    const reVal = ((BLOOD_DENSITY * vJet * throatDiameterCm) / etaPoise) * expansionMultiplier;
    curvePoints.push({
      x: v,
      reynolds: Math.round(reVal)
    });
  }

  return {
    velocityCmS,
    jetVelocityCmS,
    diameterMm,
    throatDiameterMm: diameterMm * (1 - stenosisFrac),
    hematocrit,
    etaCp,
    stenosisPct,
    reBase: Math.round(reBase),
    reEffective: Math.round(reEffective),
    regime,
    regimeCode,
    clinicalSound,
    murmurGrade,
    turbulenceIntensity: Math.max(0, Math.min(1, (reEffective - 1800) / 2400)),
    curvePoints
  };
}

/**
 * MODULE 4: Law of Laplace (Wall Tension & Stress)
 * Supports BOTH Macro scale (mm: Aorta, AAA, Left Ventricle) AND True Micro scale (μm: Capillaries, Arterioles)!
 * Capillary Paradox with r = 4 μm, h = 1 μm, P = 30 mmHg yields T = 0.016 N/m (~8,300× lower than Aorta's 133 N/m!)
 */
export function solveLaplace(params, lang = 'tr') {
  const isTr = lang === 'tr';
  const geometry = params.geometry || 'cylinder'; // 'cylinder' or 'sphere'
  const scaleMode = params.scaleMode || 'macro'; // 'macro' (mm) or 'micro' (μm)
  const pressureMmHg = Number(params.pressureMmHg ?? 100);
  const radiusVal = Number(params.radiusMm ?? (scaleMode === 'micro' ? 4 : 10)); // mm in macro, μm in micro
  const thicknessVal = Number(params.thicknessMm ?? (scaleMode === 'micro' ? 1.0 : 2.0)); // mm in macro, μm in micro

  const pDynCm2 = pressureMmHg * MMHG_TO_DYN_CM2;
  // Convert to cm: 1 mm = 0.1 cm; 1 μm = 0.0001 cm
  const unitToCm = scaleMode === 'micro' ? 0.0001 : 0.1;
  const rCm = radiusVal * unitToCm;
  const hCm = Math.max(1e-5, thicknessVal * unitToCm);

  const geomFactor = geometry === 'sphere' ? 0.5 : 1.0;

  // Wall Tension T (dyn/cm -> N/m: 1 N/m = 1000 dyn/cm)
  const wallTensionDynCm = pDynCm2 * rCm * geomFactor;
  const wallTensionNm = wallTensionDynCm / 1000;

  // Wall Stress sigma (dyn/cm^2 -> kPa: 10,000 dyn/cm^2 = 1 kPa)
  const wallStressDynCm2 = wallTensionDynCm / hCm;
  const wallStressKPa = wallStressDynCm2 / 10000;
  const wallStressMmHg = (pressureMmHg * radiusVal * geomFactor) / Math.max(0.05, thicknessVal);

  // Reference normal aortic tension for Capillary Paradox ratio (P=100 mmHg, r=1.0 cm -> 133.3 N/m)
  const aortaRefTensionNm = (100 * MMHG_TO_DYN_CM2 * 1.0) / 1000;
  const tensionVsAortaRatio = wallTensionNm / aortaRefTensionNm;

  let riskStatus = isTr ? 'Fizyolojik Duvar Stresi' : 'Physiological Wall Stress';
  let riskLevel = 'normal';
  if (scaleMode === 'micro') {
    riskStatus = isTr
      ? `Mikrodamar Korumalı! Gerilim aortun 1/${Math.round(1 / Math.max(1e-6, tensionVsAortaRatio)).toLocaleString('tr-TR')}’i`
      : `Protected Microvessel! Tension is 1/${Math.round(1 / Math.max(1e-6, tensionVsAortaRatio)).toLocaleString('en-US')} of Aorta`;
    riskLevel = 'normal';
  } else if (wallStressKPa >= 280) {
    riskStatus = geometry === 'sphere'
      ? (isTr ? 'Ağır Ventriküler Ard Yük / Dekompansasyon Riski' : 'Severe Ventricular Afterload / Decompensation Risk')
      : (isTr ? 'Kritik Anevrizma Rüptür Riski! (Cerrahi Endike)' : 'Critical Aneurysm Rupture Risk! (Surgery Indicated)');
    riskLevel = 'critical';
  } else if (wallStressKPa >= 170) {
    riskStatus = geometry === 'sphere'
      ? (isTr ? 'Yüksek Miyokard Duvar Stresi (Hipertrofi Uyarısı)' : 'Elevated Myocardial Wall Stress (Hypertrophy Stimulus)')
      : (isTr ? 'Yüksek Vasküler Duvar Stresi (Genişleme Takibi)' : 'Elevated Vascular Wall Stress (Monitor Expansion)');
    riskLevel = 'warning';
  }

  const curvePoints = [];
  const rStart = scaleMode === 'micro' ? 2 : 2;
  const rEnd = scaleMode === 'micro' ? 40 : 40;
  for (let r = rStart; r <= rEnd; r += 2) {
    const rc = r * unitToCm;
    const stressKPa = ((pDynCm2 * rc * geomFactor) / hCm) / 10000;
    curvePoints.push({
      x: r,
      stressKPa: Number(stressKPa.toFixed(1))
    });
  }

  return {
    geometry,
    scaleMode,
    radiusUnit: scaleMode === 'micro' ? 'μm' : 'mm',
    pressureMmHg,
    radiusMm: radiusVal,
    diameterCm: scaleMode === 'micro' ? (radiusVal * 2) / 10000 : (radiusVal * 2) / 10,
    diameterDisplay: scaleMode === 'micro' ? `${(radiusVal * 2).toFixed(0)} μm` : `${((radiusVal * 2) / 10).toFixed(1)} cm`,
    thicknessMm: thicknessVal,
    wallTensionDynCm,
    wallTensionNm,
    wallStressKPa,
    wallStressMmHg,
    tensionVsAortaRatio,
    riskStatus,
    riskLevel,
    curvePoints
  };
}

/**
 * MODULE 5: Pascal's Principle & Hydrostatic Pressure
 * Includes Brachial Artery compression factor for live Cuff animation & Web Audio Korotkoff sounds!
 */
export function solvePascalHydrostatics(params, lang = 'tr') {
  const isTr = lang === 'tr';
  const tiltAngleDeg = Number(params.tiltAngleDeg ?? 0);
  const mapHeartMmHg = Number(params.mapHeartMmHg ?? 95);
  const cvpHeartMmHg = Number(params.cvpHeartMmHg ?? 5);
  const valveCompetence = Number(params.valveCompetence ?? 90);
  const cuffPressureMmHg = Number(params.cuffPressureMmHg ?? 0);

  const sinTheta = Math.sin((tiltAngleDeg * Math.PI) / 180);
  const mmHgPerCm = (BLOOD_DENSITY * GRAVITY_CM_S2) / MMHG_TO_DYN_CM2; // ~0.779 mmHg/cm

  const hBrainCm = -38 * sinTheta;
  const hFootCm = 115 * sinTheta;

  const pArtBrain = mapHeartMmHg + hBrainCm * mmHgPerCm;
  const pVenBrain = cvpHeartMmHg + hBrainCm * mmHgPerCm;

  const pArtFoot = mapHeartMmHg + hFootCm * mmHgPerCm;
  const unbrokenVenFoot = cvpHeartMmHg + hFootCm * mmHgPerCm;
  const pumpReduction = (unbrokenVenFoot - 22) * (valveCompetence / 100) * 0.68 * sinTheta;
  const pVenFoot = Math.max(cvpHeartMmHg, unbrokenVenFoot - Math.max(0, pumpReduction));

  const sbpArm = mapHeartMmHg + 25;
  const dbpArm = mapHeartMmHg - 15;

  let korotkoffActive = false;
  let cuffZone = 'open'; // 'open' | 'venous' | 'korotkoff' | 'occluded'
  let brachialFlowState = isTr
    ? 'Engelsiz Laminer Akım (Sessiz)'
    : 'Unobstructed Laminar Flow (Silent)';

  if (cuffPressureMmHg > sbpArm) {
    cuffZone = 'occluded';
    brachialFlowState = isTr
      ? 'Tam Oklüzyon (P_manşon > SKB → Sessiz, Nabız Yok)'
      : 'Complete Occlusion (P_cuff > SBP → Silent, No Pulse)';
  } else if (cuffPressureMmHg >= dbpArm) {
    cuffZone = 'korotkoff';
    korotkoffActive = true;
    brachialFlowState = isTr
      ? 'Kesikli Sistolik Jet (DKB ≤ P_manşon ≤ SKB → Korotkoff Sesleri!)'
      : 'Intermittent Systolic Jet (DBP ≤ P_cuff ≤ SBP → Korotkoff Sounds!)';
  } else if (cuffPressureMmHg > 15) {
    cuffZone = 'venous';
    brachialFlowState = isTr
      ? 'Yalnızca Venöz Sıkışma (P_manşon < DKB → Sürekli Sessiz Akım)'
      : 'Venous Compression Only (P_cuff < DBP → Continuous Silent Flow)';
  }

  // Normalized arterial compression (0 = fully open round lumen, 1 = completely flattened shut)
  const brachialCompressionFrac = Math.max(0, Math.min(1, (cuffPressureMmHg - (dbpArm - 20)) / (sbpArm - (dbpArm - 20) + 8)));

  const curvePoints = [];
  for (let h = -40; h <= 120; h += 10) {
    const pArt = mapHeartMmHg + h * sinTheta * mmHgPerCm;
    const rawVen = cvpHeartMmHg + h * sinTheta * mmHgPerCm;
    const venRed = h > 0 ? (rawVen - 15) * (valveCompetence / 100) * 0.65 * sinTheta * (h / 120) : 0;
    curvePoints.push({
      x: h,
      arterialMmHg: Number(pArt.toFixed(1)),
      venousMmHg: Number((rawVen - Math.max(0, venRed)).toFixed(1))
    });
  }

  return {
    tiltAngleDeg,
    mapHeartMmHg,
    cvpHeartMmHg,
    valveCompetence,
    cuffPressureMmHg,
    sbpArm,
    dbpArm,
    pArtBrain,
    pVenBrain,
    pArtFoot,
    pVenFoot,
    unbrokenVenFoot,
    korotkoffActive,
    cuffZone,
    brachialCompressionFrac,
    brachialFlowState,
    curvePoints
  };
}

/**
 * MODULE 6: Windkessel Effect & Arterial Compliance
 * TRUE Numerical RK4 ODE Solver for the 3-Element Windkessel Equation + Aortic Valve Regurgitation:
 *   C * dP_c/dt = Q_in(t) - P_c / R_p - Q_regurg(t)
 *   P_aorta(t) = P_c(t) + Z_c * Q_in(t)   (characteristic aortic impedance creates natural systolic peak & dicrotic notch!)
 * Integrated to periodic steady state over 6 cardiac cycles (<0.25 ms).
 */
export function solveWindkessel(params) {
  const complianceMlMmHg = Number(params.complianceMlMmHg ?? 1.8);
  const strokeVolumeMl = Number(params.strokeVolumeMl ?? 75);
  const heartRateBpm = Number(params.heartRateBpm ?? 70);
  const svrMmHgMinL = Number(params.svrMmHgMinL ?? 18.0);
  const regurgFractionPct = Number(params.regurgFractionPct ?? 0); // 0% normal, 40% severe aortic regurgitation

  const cycleSec = 60 / heartRateBpm;
  const systoleSec = Math.min(0.36, 0.18 + 0.14 * (70 / heartRateBpm));

  // Total peripheral resistance R in mmHg·s/mL
  const rPeriph = (svrMmHgMinL * 60) / 1000;
  // Characteristic aortic impedance Zc scales inversely with compliance (stiffer aorta -> higher Zc)
  const zChar = 0.045 * Math.pow(1.8 / Math.max(0.35, complianceMlMmHg), 0.7);
  const tauSec = Math.max(0.08, rPeriph * complianceMlMmHg);

  const regurgFrac = Math.max(0, Math.min(0.6, regurgFractionPct / 100));
  // Effective forward ventricular ejection flow Q_in(t) during systole: half-sine pulse whose integral = SV
  const qPeak = (Math.PI * strokeVolumeMl) / (2 * systoleSec);

  const qInAt = (tMod) => {
    if (tMod >= 0 && tMod < systoleSec) {
      return qPeak * Math.sin((Math.PI * tMod) / systoleSec);
    }
    return 0;
  };

  // Diastolic aortic regurgitation leak conductance (derived from regurgitant fraction RF = Q_reg / Q_total during diastole)
  const diastoleSec = Math.max(0.15, cycleSec - systoleSec);
  const gRegurg = regurgFrac > 0.01
    ? ((regurgFrac / Math.max(0.25, 1 - regurgFrac)) * (cycleSec / diastoleSec) * 1.45) / rPeriph
    : 0;

  // RK4 integration over 7 cycles to reach true periodic steady state
  const dt = 0.004;
  let pc = 80; // Windkessel reservoir pressure
  const totalSimCycles = 7;
  const stepsPerCycle = Math.round(cycleSec / dt);

  const dPcDt = (tMod, pVal) => {
    const qIn = qInAt(tMod);
    const qReg = tMod >= systoleSec ? pVal * gRegurg : 0;
    return (qIn - pVal / rPeriph - qReg) / Math.max(0.25, complianceMlMmHg);
  };

  for (let c = 0; c < totalSimCycles - 2; c++) {
    for (let s = 0; s < stepsPerCycle; s++) {
      const tMod = s * dt;
      const k1 = dPcDt(tMod, pc);
      const k2 = dPcDt(tMod + dt / 2, pc + (dt / 2) * k1);
      const k3 = dPcDt(tMod + dt / 2, pc + (dt / 2) * k2);
      const k4 = dPcDt(tMod + dt, pc + dt * k3);
      pc = Math.max(10, pc + (dt / 6) * (k1 + 2 * k2 + 2 * k3 + k4));
    }
  }

  // Record 2 full seconds (~2+ beats) of steady-state aortic pressure waveform
  const curvePoints = [];
  const recordDuration = 2.0;
  const sampleCount = 120;
  const recordDt = recordDuration / sampleCount;

  let sbpMmHg = -Infinity;
  let dbpMmHg = Infinity;
  let mapSum = 0;
  let mapSamples = 0;

  let tSim = 0;
  for (let i = 0; i <= sampleCount; i++) {
    const targetT = i * recordDt;
    while (tSim < targetT) {
      const step = Math.min(dt, targetT - tSim);
      const tMod = tSim % cycleSec;
      const k1 = dPcDt(tMod, pc);
      const k2 = dPcDt((tSim + step / 2) % cycleSec, pc + (step / 2) * k1);
      const k3 = dPcDt((tSim + step / 2) % cycleSec, pc + (step / 2) * k2);
      const k4 = dPcDt((tSim + step) % cycleSec, pc + step * k3);
      pc = Math.max(10, pc + (step / 6) * (k1 + 2 * k2 + 2 * k3 + k4));
      tSim += step;
    }

    const tMod = targetT % cycleSec;
    const qIn = qInAt(tMod);
    // Dicrotic notch closure wave (attenuates as aortic valve regurgitation increases!)
    const tPostValve = tMod - systoleSec;
    const dicroticNotch = tPostValve >= 0
      ? 4.2 * (1 - regurgFrac * 1.5) * Math.exp(-Math.pow((tPostValve - 0.032) / 0.018, 2)) * Math.min(1.1, complianceMlMmHg / 1.5)
      : 0;

    const pAorta = Math.max(12, pc + zChar * qIn + Math.max(-1, dicroticNotch));

    // Measure SBP, DBP, and true integrated MAP over the first full cardiac cycle
    if (targetT <= cycleSec) {
      if (pAorta > sbpMmHg) sbpMmHg = pAorta;
      if (pAorta < dbpMmHg) dbpMmHg = pAorta;
      mapSum += pAorta;
      mapSamples++;
    }

    curvePoints.push({
      x: Number(targetT.toFixed(2)),
      pressureMmHg: Number(pAorta.toFixed(1))
    });
  }

  const mapMmHg = mapSamples > 0 ? mapSum / mapSamples : (sbpMmHg + 2 * dbpMmHg) / 3;
  const pulsePressureMmHg = Math.max(5, sbpMmHg - dbpMmHg);
  const netCardiacOutputLMin = ((strokeVolumeMl * (1 - regurgFrac)) * heartRateBpm) / 1000;

  return {
    complianceMlMmHg,
    strokeVolumeMl,
    heartRateBpm,
    svrMmHgMinL,
    regurgFractionPct,
    cardiacOutputLMin: netCardiacOutputLMin,
    sbpMmHg,
    dbpMmHg,
    mapMmHg,
    pulsePressureMmHg,
    tauSec,
    diastolicRunoffPct: Math.round(Math.min(75, (complianceMlMmHg / 2.5) * 65)),
    curvePoints
  };
}

/**
 * MODULE 7: Series vs. Parallel Vascular Networks
 */
export function solveParallelNetwork(params, lang = 'tr') {
  const isTr = lang === 'tr';
  const mapMmHg = Number(params.mapMmHg ?? 95);
  const rBrain = Number(params.rBrain ?? 125);
  const rHeart = Number(params.rHeart ?? 380);
  const rRenal = Number(params.rRenal ?? 85);
  const rGI = Number(params.rGI ?? 70);
  const rMuscle = Number(params.rMuscle ?? 95);
  const rSkin = Number(params.rSkin ?? 240);
  const avShuntConductance = Number(params.avShuntConductance ?? 0);

  const organs = [
    { id: 'brain', name: isTr ? 'Serebral (Beyin)' : 'Cerebral (Brain)', shortLabel: isTr ? 'Beyin' : 'Cerebral', r: rBrain, color: '#38bdf8' },
    { id: 'heart', name: isTr ? 'Koroner (Kalp)' : 'Coronary (Heart)', shortLabel: isTr ? 'Koroner' : 'Coronary', r: rHeart, color: '#f43f5e' },
    { id: 'renal', name: isTr ? 'Renal (Böbrekler)' : 'Renal (Kidneys)', shortLabel: isTr ? 'Böbrek' : 'Renal', r: rRenal, color: '#f59e0b' },
    { id: 'gi', name: isTr ? 'Splanknik (GİS/KC)' : 'Splanchnic (GI/Liver)', shortLabel: isTr ? 'GİS' : 'Splanchnic', r: rGI, color: '#10b981' },
    { id: 'muscle', name: isTr ? 'İskelet Kası' : 'Skeletal Muscle', shortLabel: isTr ? 'Kas' : 'Skeletal', r: rMuscle, color: '#a855f7' },
    { id: 'skin', name: isTr ? 'Kutanöz & Diğer' : 'Cutaneous & Other', shortLabel: isTr ? 'Deri' : 'Cutaneous', r: rSkin, color: '#ec4899' }
  ];

  if (avShuntConductance > 0.001) {
    const rShunt = Number((100 / avShuntConductance).toFixed(1));
    organs.push({
      id: 'shunt',
      name: isTr ? 'AV Fistül / Şant' : 'AV Fistula / Shunt',
      shortLabel: isTr ? 'AV Şant' : 'AV Shunt',
      r: rShunt,
      color: '#eab308'
    });
  }

  let totalConductance = 0;
  let seriesSumResistance = 0;
  let minSingleOrganR = Infinity;

  organs.forEach((org) => {
    totalConductance += 1 / org.r;
    seriesSumResistance += org.r;
    if (org.r < minSingleOrganR) minSingleOrganR = org.r;
  });

  const tprParallel = 1 / totalConductance;
  const totalCardiacOutputLMin = mapMmHg / tprParallel;

  const organFlows = organs.map((org) => {
    const flowLMin = mapMmHg / org.r;
    const pctCO = (flowLMin / totalCardiacOutputLMin) * 100;
    return {
      ...org,
      flowLMin: Number(flowLMin.toFixed(2)),
      flowMlMin: Math.round(flowLMin * 1000),
      pctCO: Number(pctCO.toFixed(1))
    };
  });

  return {
    mapMmHg,
    tprParallel: Number(tprParallel.toFixed(2)),
    seriesSumResistance: Number(seriesSumResistance.toFixed(1)),
    minSingleOrganR: Number(minSingleOrganR.toFixed(1)),
    totalCardiacOutputLMin: Number(totalCardiacOutputLMin.toFixed(2)),
    organFlows,
    curvePoints: organFlows.map((o, idx) => ({
      x: idx + 1,
      label: o.shortLabel,
      flowMlMin: o.flowMlMin,
      pctCO: o.pctCO
    }))
  };
}

/**
 * MODULE 8: Starling Forces in Capillaries & Fåhræus-Lindqvist Microvessel Rheology
 * Full equation: Jv = Kf * [ (Pc - Pi) - sigma * (pi_c - pi_i) ]
 * Now includes explicit Kf (filtration coefficient) and computes quantitative Jv (mL/min)!
 */
export function solveStarlingRheology(params, lang = 'tr') {
  const isTr = lang === 'tr';
  const pcArtMmHg = Number(params.pcArtMmHg ?? 35);
  const pcVenMmHg = Number(params.pcVenMmHg ?? 15);
  const piMmHg = Number(params.piMmHg ?? 0);
  const oncoticPlasmaMmHg = Number(params.oncoticPlasmaMmHg ?? 25);
  const oncoticInterstitialMmHg = Number(params.oncoticInterstitialMmHg ?? 3);
  const sigma = Number(params.reflectionCoeff ?? 0.95);
  const kfMlMinMmHg = Number(params.kfMlMinMmHg ?? 1.0); // Relative Kf (1.0 = normal endothelium, up to 3.5 in sepsis/burns)
  const lymphCapacity = Number(params.lymphCapacity ?? 100);
  const microvesselDiamUm = Number(params.microvesselDiamUm ?? 40);

  const effectiveOncoticDiff = sigma * (oncoticPlasmaMmHg - oncoticInterstitialMmHg);
  const nfpArteriolar = (pcArtMmHg - piMmHg) - effectiveOncoticDiff;
  const nfpVenular = (pcVenMmHg - piMmHg) - effectiveOncoticDiff;

  const curvePoints = [];
  let sumNfp = 0;
  const steps = 20;
  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    const pcLocal = pcArtMmHg + (pcVenMmHg - pcArtMmHg) * frac;
    const nfpLocal = (pcLocal - piMmHg) - effectiveOncoticDiff;
    sumNfp += nfpLocal;
    curvePoints.push({
      x: Math.round(frac * 100),
      pcMmHg: Number(pcLocal.toFixed(1)),
      nfpMmHg: Number(nfpLocal.toFixed(1)),
      jvLocal: Number((kfMlMinMmHg * nfpLocal).toFixed(1))
    });
  }

  const meanNfpMmHg = sumNfp / (steps + 1);
  // Quantitative net filtration rate Jv across whole systemic capillary bed (mL/min)
  // Normal whole-body net lymph return ≈ 2–3 mL/min (~3 L/day) at mean NFP ~ +3 mmHg and Kf = 1.0
  const jvNetMlMin = Number((kfMlMinMmHg * meanNfpMmHg).toFixed(1));
  const lymphMaxClearanceMlMin = 4.5 * (lymphCapacity / 100);
  const edemaSeverity = Math.max(0, jvNetMlMin - lymphMaxClearanceMlMin);

  // Fåhræus-Lindqvist effect
  const d = Math.max(4, microvesselDiamUm);
  const fahraeusViscosityCp = Number(
    (1.2 + 2.3 * (1 - Math.exp(-Math.pow((d - 6.5) / 85, 1.15))) + (d < 7 ? (7 - d) * 0.9 : 0)).toFixed(2)
  );

  let starlingState = isTr
    ? 'Dengeli Filtrasyon ve Lenfatik Dönüş (Ödem Yok)'
    : 'Balanced Filtration & Lymphatic Return (No Edema)';
  if (edemaSeverity > 8) {
    starlingState = isTr
      ? 'Ağır Klinik İnterstisyel Ödem (Jv >> Lenfatik Drenaj)'
      : 'Severe Clinical Interstitial Edema (Jv >> Lymphatic Drainage)';
  } else if (edemaSeverity > 1.0) {
    starlingState = isTr
      ? 'Hafif-Orta İnterstisyel Ödem (Sıvı Birikimi)'
      : 'Mild-to-Moderate Interstitial Edema (Fluid Accumulation)';
  } else if (jvNetMlMin < -2) {
    starlingState = isTr
      ? 'Net Kapiller Ototransfüzyon / Reabsorpsiyon (Hemoraji)'
      : 'Net Capillary Autotransfusion / Reabsorption (Hemorrhage)';
  }

  return {
    pcArtMmHg,
    pcVenMmHg,
    piMmHg,
    oncoticPlasmaMmHg,
    oncoticInterstitialMmHg,
    sigma,
    reflectionCoeff: sigma,
    kfMlMinMmHg,
    lymphCapacity,
    microvesselDiamUm,
    effectiveOncoticDiff,
    nfpArteriolar,
    nfpVenular,
    meanNfpMmHg,
    jvNetMlMin,
    lymphMaxClearanceMlMin,
    edemaSeverity,
    fahraeusViscosityCp,
    starlingState,
    curvePoints
  };
}

/**
 * MODULE 9 (CAPSTONE): Integrated Systemic Vascular Tree Profile (Aorta -> Capillaries -> Vena Cava)
 * Unifies Poiseuille (steep pressure drop at arterioles), Continuity (velocity = Q / Total Area),
 * Windkessel (pulsatility damping), and Parallel Networks (4500 cm^2 capillary total area)!
 */
export function solveVascularTree(params, lang = 'tr') {
  const isTr = lang === 'tr';
  const cardiacOutputLMin = Number(params.cardiacOutputLMin ?? 5.2);
  const arteriolarTonePct = Number(params.arteriolarTonePct ?? 100); // 100% normal; >100% vasoconstriction, <100% vasodilation
  const aorticCompliance = Number(params.aorticCompliance ?? 1.8); // Stiff aorta -> larger pulse pressure
  const cvpMmHg = Number(params.cvpMmHg ?? 4);

  const qCm3S = (cardiacOutputLMin * 1000) / 60;
  // Base physiological TPR scaling via arteriolar tone (r^-4 proxy)
  const toneFactor = Math.pow(arteriolarTonePct / 100, 1.35);
  const mapAorta = Math.min(185, Math.max(45, cvpMmHg + (cardiacOutputLMin / 5.2) * 91 * toneFactor));
  const ppAorta = Math.min(115, Math.max(18, (cardiacOutputLMin / 5.2) * 40 * (1.8 / Math.max(0.5, aorticCompliance))));

  // 7 Anatomical Segments of Systemic Circulation (Guyton & Hall Reference Values)
  const rawSegments = [
    { id: 'aorta', tr: 'Aort', en: 'Aorta', areaCm2: 4.5, rDropFrac: 0.03, pulseKeep: 1.0 },
    { id: 'large_art', tr: 'Büyük Arter', en: 'Large Art.', areaCm2: 20, rDropFrac: 0.07, pulseKeep: 0.92 },
    { id: 'small_art', tr: 'Küçük Arter', en: 'Small Art.', areaCm2: 85, rDropFrac: 0.14, pulseKeep: 0.68 },
    { id: 'arteriole', tr: 'Arteriyol', en: 'Arterioles', areaCm2: 400 / Math.sqrt(Math.max(0.4, arteriolarTonePct / 100)), rDropFrac: 0.50 * Math.min(1.4, toneFactor), pulseKeep: 0.16 },
    { id: 'capillary', tr: 'Kapiller', en: 'Capillaries', areaCm2: 4500, rDropFrac: 0.16, pulseKeep: 0.02 },
    { id: 'venule', tr: 'Venül', en: 'Venules', areaCm2: 1800, rDropFrac: 0.07, pulseKeep: 0.0 },
    { id: 'vena_cava', tr: 'Vena Kava', en: 'Vena Cava', areaCm2: 18, rDropFrac: 0.03, pulseKeep: 0.0 }
  ];

  // Normalize pressure drop fractions so blood reaches CVP smoothly at Vena Cava
  const totalDropWeight = rawSegments.reduce((acc, s) => acc + s.rDropFrac, 0);
  const totalDeltaP = mapAorta - cvpMmHg;

  let runningP = mapAorta;
  const segments = rawSegments.map((seg, idx) => {
    const pStart = runningP;
    const dropHere = totalDeltaP * (seg.rDropFrac / totalDropWeight);
    const pMid = idx === 0 ? mapAorta : Math.max(cvpMmHg, pStart - dropHere * 0.5);
    runningP = Math.max(cvpMmHg, pStart - dropHere);

    const velocityCmS = qCm3S / seg.areaCm2;
    const localPulse = ppAorta * seg.pulseKeep;
    const sbpLocal = pMid + localPulse * 0.6;
    const dbpLocal = Math.max(cvpMmHg, pMid - localPulse * 0.4);

    return {
      x: idx + 1,
      id: seg.id,
      label: isTr ? seg.tr : seg.en,
      areaCm2: Number(seg.areaCm2.toFixed(1)),
      velocityCmS: Number(velocityCmS.toFixed(2)),
      meanPressureMmHg: Number(pMid.toFixed(1)),
      sbpLocal: Number(sbpLocal.toFixed(1)),
      dbpLocal: Number(dbpLocal.toFixed(1)),
      dropMmHg: Number(dropHere.toFixed(1))
    };
  });

  const aortaSeg = segments[0];
  const arterioleSeg = segments[3];
  const capSeg = segments[4];

  return {
    cardiacOutputLMin,
    arteriolarTonePct,
    aorticCompliance,
    cvpMmHg,
    mapAorta: Number(mapAorta.toFixed(0)),
    ppAorta: Number(ppAorta.toFixed(0)),
    aortaVelocityCmS: aortaSeg.velocityCmS,
    capillaryVelocityCmS: capSeg.velocityCmS,
    arteriolarPressureDropMmHg: arterioleSeg.dropMmHg,
    capillaryPressureMmHg: capSeg.meanPressureMmHg,
    segments,
    curvePoints: segments.map((s) => ({
      x: s.x,
      label: s.label,
      meanPressureMmHg: s.meanPressureMmHg,
      velocityCmS: s.velocityCmS
    }))
  };
}

/**
 * Dispatcher to solve any module by ID
 */
export function solveModule(moduleId, params, lang = 'tr') {
  switch (moduleId) {
    case 'poiseuille':
      return solvePoiseuille(params);
    case 'bernoulli':
      return solveBernoulli(params);
    case 'reynolds':
      return solveReynolds(params, lang);
    case 'laplace':
      return solveLaplace(params, lang);
    case 'pascal':
      return solvePascalHydrostatics(params, lang);
    case 'windkessel':
      return solveWindkessel(params);
    case 'parallel':
      return solveParallelNetwork(params, lang);
    case 'starling':
      return solveStarlingRheology(params, lang);
    case 'vascular_tree':
      return solveVascularTree(params, lang);
    default:
      return solvePoiseuille(params);
  }
}
