/**
 * HemodynIQ v4.0 — English Curriculum Configuration (9 Biophysical Modules)
 */

export const MODULES_CONFIG = [
  {
    id: 'poiseuille',
    number: 1,
    shortTitle: 'Hagen-Poiseuille',
    title: 'Hagen-Poiseuille Law & Vascular Resistance',
    subtitle: 'Why arteriolar radius (r⁴) is the master regulator of blood flow and vascular resistance',
    equationHtml: `
      <div class="eq-box">
        <div class="eq-main">
          <span class="eq-var highlight-flow">Q</span> =
          <span class="eq-frac">
            <span class="eq-num">π · <span class="eq-var highlight-pressure" data-var="deltaPMmHg">ΔP</span> · <span class="eq-var highlight-radius" data-var="radiusMm">r<sup>4</sup></span></span>
            <span class="eq-den">8 · <span class="eq-var highlight-visc" data-var="hematocrit">η</span> · <span class="eq-var" data-var="lengthCm">L</span></span>
          </span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <span class="eq-var highlight-res">R</span> =
          <span class="eq-frac">
            <span class="eq-num">8 · <span class="eq-var highlight-visc" data-var="hematocrit">η</span> · <span class="eq-var" data-var="lengthCm">L</span></span>
            <span class="eq-den">π · <span class="eq-var highlight-radius" data-var="radiusMm">r<sup>4</sup></span></span>
          </span>
        </div>
      </div>
    `,
    baselineParams: {
      radiusMm: 1.5,
      deltaPMmHg: 5.0,
      hematocrit: 45,
      lengthCm: 10
    },
    controls: [
      { key: 'radiusMm', label: 'Vessel Internal Radius (r)', unit: 'mm', min: 0.5, max: 2.5, step: 0.05, hint: '4th-power impact: halving r increases resistance 16-fold!' },
      { key: 'deltaPMmHg', label: 'Pressure Gradient (ΔP = P₁ − P₂)', unit: 'mmHg', min: 1.0, max: 25.0, step: 0.5, hint: 'Linearly proportional to flow Q in laminar conditions.' },
      { key: 'hematocrit', label: 'Hematocrit (Blood Viscosity η)', unit: '%', min: 15, max: 70, step: 1, hint: 'Normal Hct ~45% (η ≈ 3.5 cP). Polycythemia raises η; anemia lowers η.' },
      { key: 'lengthCm', label: 'Vessel Length (L)', unit: 'cm', min: 4, max: 25, step: 1, hint: 'Resistance increases linearly with vessel length.' }
    ],
    presets: [
      {
        id: 'normal',
        name: 'Normal Small Artery',
        badge: 'Baseline',
        params: { radiusMm: 1.5, deltaPMmHg: 5.0, hematocrit: 45, lengthCm: 10 },
        clinicalNote: 'Normal resting muscular artery (r = 1.5 mm, ΔP = 5 mmHg → Q ≈ 227 mL/min, Re ≈ 487). Streamlined parabolic laminar flow.'
      },
      {
        id: 'vasoconstriction',
        name: 'Sympathetic α₁ Vasoconstriction',
        badge: 'Physiology',
        params: { radiusMm: 1.2, deltaPMmHg: 5.0, hematocrit: 45, lengthCm: 10 },
        clinicalNote: 'Just a 20% decrease in radius (1.5 → 1.2 mm) increases resistance 2.44× and cuts blood flow by 59%!'
      },
      {
        id: 'atherosclerosis',
        name: '50% Atherosclerotic Narrowing',
        badge: 'Pathology',
        params: { radiusMm: 0.75, deltaPMmHg: 5.0, hematocrit: 45, lengthCm: 10 },
        clinicalNote: 'Halving the radius (1.5 → 0.75 mm) increases resistance 2⁴ = 16-fold and reduces blood flow to just 6.25% of normal.'
      },
      {
        id: 'polycythemia',
        name: 'Polycythemia Vera (Hct 65%)',
        badge: 'Hematology',
        params: { radiusMm: 1.5, deltaPMmHg: 5.0, hematocrit: 65, lengthCm: 10 },
        clinicalNote: 'High hematocrit elevates blood viscosity (η > 5.6 cP), raising vascular resistance and slowing microvascular perfusion.'
      },
      {
        id: 'anemia',
        name: 'Severe Anemia (Hct 20%)',
        badge: 'Hematology',
        params: { radiusMm: 1.5, deltaPMmHg: 5.0, hematocrit: 20, lengthCm: 10 },
        clinicalNote: 'Low hematocrit reduces viscosity (η ≈ 1.9 cP), lowering resistance and accelerating flow velocity—raising Reynolds number.'
      }
    ],
    pearls: [
      'Arterioles ("stopcocks of the circulation") account for ~60–70% of Total Peripheral Resistance (TPR) because smooth muscle actively regulates radius r.',
      'Parabolic Laminar Profile: Velocity is zero at the endothelial wall (no-slip condition) and maximal (v_max = 2 × v_mean) at the central axis.',
      'Validity Limit: Hagen-Poiseuille strictly assumes steady, laminar, Newtonian flow. When Reynolds number exceeds 2,000, turbulence dissipates energy and flow falls below the Poiseuille prediction.'
    ],
    chartConfig: {
      title: 'Blood Flow Q (mL/min) vs. Vessel Radius r (mm) — 4th-Power Curve',
      xLabel: 'Vessel Radius r (mm)',
      yLabel: 'Flow Q (mL/min)',
      xKey: 'x',
      yKey: 'flowMlMin',
      operatingXKey: 'radiusMm',
      operatingYKey: 'flowMlMin',
      color: '#38bdf8'
    }
  },
  {
    id: 'bernoulli',
    number: 2,
    shortTitle: 'Continuity & Bernoulli',
    title: 'Continuity Equation & Bernoulli’s Principle',
    subtitle: 'Velocity-pressure trade-off (Venturi drop), post-stenotic energy loss, and aneurysmal lateral pressure',
    equationHtml: `
      <div class="eq-box">
        <div class="eq-main">
          <span class="eq-var" data-var="proximalRadiusMm">A₁</span>·<span class="eq-var highlight-flow" data-var="flowRateLMin">v₁</span> = <span class="eq-var" data-var="throatRadiusMm">A₂</span>·<span class="eq-var highlight-flow">v₂</span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <span class="eq-var highlight-pressure" data-var="inletPressureMmHg">P</span> + ½ρ<span class="eq-var highlight-flow" data-var="flowRateLMin">v²</span> = <span class="eq-const">const</span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <span class="eq-var highlight-res">ΔP<sub>echo</sub></span> ≈ 4·<span class="eq-var highlight-flow">v<sub>jet</sub>²</span>
        </div>
      </div>
    `,
    baselineParams: {
      proximalRadiusMm: 4.0,
      throatRadiusMm: 4.0,
      inletPressureMmHg: 100,
      flowRateLMin: 2.4
    },
    controls: [
      { key: 'proximalRadiusMm', label: 'Proximal Radius (r₁)', unit: 'mm', min: 2.5, max: 6.0, step: 0.1, hint: 'Reference radius upstream of the lesion.' },
      { key: 'throatRadiusMm', label: 'Lesion / Sac Radius (r₂)', unit: 'mm', min: 1.4, max: 8.5, step: 0.1, hint: 'r₂ < r₁ = Stenosis (Venturi jet); r₂ > r₁ = Aneurysm.' },
      { key: 'flowRateLMin', label: 'Volumetric Flow (Q)', unit: 'L/min', min: 0.8, max: 5.0, step: 0.2, hint: 'Q = A₁v₁ = A₂v₂ stays constant across the unbranched segment.' },
      { key: 'inletPressureMmHg', label: 'Proximal Pressure (P₁)', unit: 'mmHg', min: 60, max: 160, step: 5, hint: 'Static arterial pressure entering the segment.' }
    ],
    presets: [
      {
        id: 'normal',
        name: 'Healthy Uniform Artery',
        badge: 'Baseline',
        params: { proximalRadiusMm: 4.0, throatRadiusMm: 4.0, inletPressureMmHg: 100, flowRateLMin: 2.4 },
        clinicalNote: 'Constant cross-sectional area keeps velocity uniform with zero Venturi drop or post-stenotic head loss.'
      },
      {
        id: 'stenosis',
        name: 'Severe Stenosis (Venturi Jet)',
        badge: 'Pathology',
        params: { proximalRadiusMm: 4.0, throatRadiusMm: 1.7, inletPressureMmHg: 110, flowRateLMin: 3.0 },
        clinicalNote: 'Narrowing the lumen accelerates the jet >5×, plunging lateral throat pressure P₂ (Venturi) and causing permanent post-stenotic turbulent energy loss (distal hypotension).'
      },
      {
        id: 'aneurysm',
        name: 'Fusiform Aneurysm (r₂ > r₁)',
        badge: 'Pathology',
        params: { proximalRadiusMm: 4.0, throatRadiusMm: 7.5, inletPressureMmHg: 115, flowRateLMin: 3.2 },
        clinicalNote: 'Widening into an aneurysmal sac slows blood velocity v₂; kinetic energy converts back into higher static lateral pressure P₂ pushing outward.'
      },
      {
        id: 'plaque_rupture',
        name: 'Vulnerable Coronary Plaque',
        badge: 'Cardiology',
        params: { proximalRadiusMm: 3.0, throatRadiusMm: 1.4, inletPressureMmHg: 100, flowRateLMin: 1.8 },
        clinicalNote: 'Venturi pressure drop across the thin fibrous cap combined with high shear stress predisposes to plaque fissuring and acute thrombosis.'
      }
    ],
    pearls: [
      'Real vs. Ideal Bernoulli in Stenosis: In an ideal frictionless pipe, pressure fully recovers downstream. In real blood vessels, post-stenotic turbulent eddies permanently dissipate kinetic energy as heat—reducing distal perfusion pressure and causing organ ischemia.',
      'Clinical Echocardiography estimates valvular stenosis gradients using the Simplified Bernoulli Equation: ΔP (mmHg) ≈ 4 × v_jet² (m/s). A 4 m/s jet equals a 64 mmHg severe aortic stenosis gradient.',
      'Systemic Continuity: Billions of parallel capillaries have ~1,000× the total cross-sectional area of the aorta, slowing RBC velocity from ~35 cm/s to ~0.03 cm/s for optimal O₂ diffusion (see Module 9!).'
    ],
    chartConfig: {
      title: 'Axial Pressure (Real vs. Ideal, Left Axis) & Velocity (Right Axis)',
      xLabel: 'Position Along Vessel (%)',
      yLabel: 'Pressure (mmHg)',
      xKey: 'x',
      yKey: 'pressureMmHg',
      idealYKey: 'idealPressureMmHg',
      secondaryYKey: 'velocityCmS',
      secondaryYLabel: 'Velocity (cm/s)',
      dualYAxis: true,
      color: '#f43f5e'
    }
  },
  {
    id: 'reynolds',
    number: 3,
    shortTitle: 'Reynolds Number',
    title: 'Reynolds Number: Laminar vs. Turbulent Flow',
    subtitle: 'Predicting silent laminar flow vs. chaotic turbulent eddies, heart murmurs, and vascular bruits',
    hasStethoscope: true,
    equationHtml: `
      <div class="eq-box">
        <div class="eq-main">
          <span class="eq-var highlight-res">Re</span> =
          <span class="eq-frac">
            <span class="eq-num"><span class="eq-var">ρ</span> · <span class="eq-var highlight-flow" data-var="velocityCmS">v</span> · <span class="eq-var highlight-radius" data-var="diameterMm">D</span></span>
            <span class="eq-den"><span class="eq-var highlight-visc" data-var="hematocrit">η</span></span>
          </span>
        </div>
      </div>
    `,
    baselineParams: {
      velocityCmS: 35,
      diameterMm: 10,
      hematocrit: 45,
      stenosisPct: 0
    },
    controls: [
      { key: 'velocityCmS', label: 'Blood Velocity (v)', unit: 'cm/s', min: 10, max: 120, step: 2, hint: 'High cardiac output states (exercise, hyperthyroidism) raise Re.' },
      { key: 'diameterMm', label: 'Vessel Diameter (D)', unit: 'mm', min: 3, max: 25, step: 1, hint: 'Large vessels (aorta, carotids) have much higher Re than arterioles.' },
      { key: 'hematocrit', label: 'Hematocrit (Viscosity η)', unit: '%', min: 15, max: 65, step: 1, hint: 'Viscosity η is in the denominator: anemia raises Re!' },
      { key: 'stenosisPct', label: 'Focal Stenosis (%)', unit: '%', min: 0, max: 75, step: 5, hint: 'Creates a high-velocity jet and post-stenotic vortex shedding.' }
    ],
    presets: [
      {
        id: 'normal',
        name: 'Resting Artery (Laminar)',
        badge: 'Baseline',
        params: { velocityCmS: 35, diameterMm: 10, hematocrit: 45, stenosisPct: 0 },
        clinicalNote: 'Re ≈ 1,060 (< 2,000). Ordered parabolic laminae—completely silent on stethoscope auscultation.'
      },
      {
        id: 'anemia_murmur',
        name: 'Severe Anemia Flow Murmur',
        badge: 'Classic',
        params: { velocityCmS: 68, diameterMm: 14, hematocrit: 18, stenosisPct: 0 },
        clinicalNote: 'Low viscosity (Hct 18% → η ↓) plus compensatory high velocity (v ↑) drives Re > 3,000, creating an audible systolic flow murmur across normal valves!'
      },
      {
        id: 'carotid_bruit',
        name: '65% Carotid Stenosis (Bruit)',
        badge: 'Pathology',
        params: { velocityCmS: 40, diameterMm: 8, hematocrit: 45, stenosisPct: 65 },
        clinicalNote: 'High-velocity stenotic jet sheds vortices downstream (Re > 3,500), audible as a carotid bruit. Click the Stethoscope button to hear it!'
      },
      {
        id: 'aortic_root',
        name: 'Ascending Aorta Peak Systole',
        badge: 'Physiology',
        params: { velocityCmS: 75, diameterMm: 22, hematocrit: 45, stenosisPct: 0 },
        clinicalNote: 'Large aortic diameter (2.2 cm) and rapid peak systolic velocity push Re into the transitional zone even in healthy hearts.'
      }
    ],
    pearls: [
      'Laminar flow is silent; Turbulent eddies vibrate vessel walls, generating cardiac murmurs, carotid bruits, palpable thrills, and Korotkoff sounds.',
      'Turbulent flow wastes energy as heat and sound, requiring a higher driving pressure gradient ΔP to sustain the same volumetric flow.',
      'Disturbed shear stress at arterial bifurcations (carotid bulb, infrarenal aorta) triggers endothelial dysfunction and localizes atherosclerotic plaques.'
    ],
    chartConfig: {
      title: 'Effective Reynolds Number (Re) vs. Velocity (cm/s)',
      xLabel: 'Upstream Velocity v (cm/s)',
      yLabel: 'Reynolds Number (Re)',
      xKey: 'x',
      yKey: 'reynolds',
      operatingXKey: 'velocityCmS',
      operatingYKey: 'reEffective',
      thresholdLine: 2000,
      thresholdLabel: 'Turbulence Onset (Re = 2000)',
      color: '#f59e0b'
    }
  },
  {
    id: 'laplace',
    number: 4,
    shortTitle: 'Law of Laplace',
    title: 'Law of Laplace: Wall Tension, Aneurysms & Remodeling',
    subtitle: 'How transmural pressure (P), internal radius (r), and wall thickness (h) govern wall stress and rupture risk',
    equationHtml: `
      <div class="eq-box">
        <div class="eq-main">
          <span class="eq-var highlight-res">σ<sub>cyl</sub></span> =
          <span class="eq-frac">
            <span class="eq-num"><span class="eq-var highlight-pressure" data-var="pressureMmHg">P</span> · <span class="eq-var highlight-radius" data-var="radiusMm">r</span></span>
            <span class="eq-den"><span class="eq-var highlight-visc" data-var="thicknessMm">h</span></span>
          </span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <span class="eq-var highlight-res">σ<sub>LV</sub></span> =
          <span class="eq-frac">
            <span class="eq-num"><span class="eq-var highlight-pressure" data-var="pressureMmHg">P</span> · <span class="eq-var highlight-radius" data-var="radiusMm">r</span></span>
            <span class="eq-den">2 · <span class="eq-var highlight-visc" data-var="thicknessMm">h</span></span>
          </span>
        </div>
      </div>
    `,
    baselineParams: {
      geometry: 'cylinder',
      scaleMode: 'macro',
      pressureMmHg: 100,
      radiusMm: 10,
      thicknessMm: 2.0
    },
    controls: [
      { key: 'pressureMmHg', label: 'Transmural Pressure (P)', unit: 'mmHg', min: 15, max: 220, step: 5, hint: 'Intraluminal pressure pushing outward on the vessel/chamber wall.' },
      { key: 'radiusMm', label: 'Internal Radius (r)', unit: 'mm', microUnit: 'μm', min: 2, max: 38, step: 1, hint: 'Diameter D = 2r (in Micro mode, slider represents μm — capillary r ≈ 4 μm).' },
      { key: 'thicknessMm', label: 'Wall Thickness (h)', unit: 'mm', microUnit: 'μm', min: 0.4, max: 16.0, step: 0.2, hint: 'Thicker walls distribute tension and lower circumferential stress σ.' }
    ],
    presets: [
      {
        id: 'normal_aorta',
        name: 'Normal Abdominal Aorta',
        badge: 'Baseline',
        params: { geometry: 'cylinder', scaleMode: 'macro', pressureMmHg: 100, radiusMm: 10, thicknessMm: 2.0 },
        clinicalNote: 'Normal infrarenal aorta (D = 2.0 cm, h = 2.0 mm): Tension T ≈ 133 N/m, safe wall stress σ ≈ 67 kPa.'
      },
      {
        id: 'aaa_rupture',
        name: 'AAA > 5.5 cm (Rupture Risk)',
        badge: 'Surgery',
        params: { geometry: 'cylinder', scaleMode: 'macro', pressureMmHg: 135, radiusMm: 29, thicknessMm: 1.2 },
        clinicalNote: 'Dilation to 5.8 cm (r = 29 mm) + wall thinning (h = 1.2 mm) multiplies wall stress >400% — explaining the ≥5.5 cm surgical repair threshold.'
      },
      {
        id: 'concentric_lvh',
        name: 'Concentric LV Hypertrophy',
        badge: 'Cardiology',
        params: { geometry: 'sphere', scaleMode: 'macro', pressureMmHg: 190, radiusMm: 22, thicknessMm: 14.0 },
        clinicalNote: 'In chronic pressure overload (HTN / Aortic Stenosis), adding sarcomeres in parallel thickens wall h to normalize systolic wall stress (afterload).'
      },
      {
        id: 'dilated_cm',
        name: 'Dilated Cardiomyopathy',
        badge: 'Cardiology',
        params: { geometry: 'sphere', scaleMode: 'macro', pressureMmHg: 120, radiusMm: 36, thicknessMm: 7.0 },
        clinicalNote: 'Large chamber radius r with thin wall h produces severe wall stress (afterload) and elevated myocardial O₂ demand even at normal BP.'
      },
      {
        id: 'capillary_paradox',
        name: 'Capillary Paradox (True 4 μm)',
        badge: 'Micro-Scale',
        params: { geometry: 'cylinder', scaleMode: 'micro', pressureMmHg: 30, radiusMm: 4, thicknessMm: 1.0 },
        clinicalNote: 'True micro-scale! With r = 4 μm (0.004 mm) and h = 1 μm, capillary wall tension is just 0.016 N/m — over 8,000× lower than the aorta!'
      }
    ],
    pearls: [
      'True Capillary Paradox: A single endothelial cell wall (1 μm thick) easily withstands 30 mmHg pressure because T = P·r scales with radius—a 4 μm capillary bears ~8,000× less wall tension than a 10 mm aorta!',
      'AAA Expansion Cycle: Enlarging radius (r ↑) combined with medial wall thinning (h ↓) drives σ = P·r / h exponentially upward even without hypertension.',
      'Ventricular Afterload equals LV systolic wall stress σ = P·r / (2h). Reducing preload shrinks r and immediately lowers afterload and MVO₂.'
    ],
    chartConfig: {
      title: 'Wall Stress σ (kPa) vs. Internal Radius r',
      xLabel: 'Internal Radius r (mm or μm)',
      yLabel: 'Wall Stress σ (kPa)',
      xKey: 'x',
      yKey: 'stressKPa',
      operatingXKey: 'radiusMm',
      operatingYKey: 'wallStressKPa',
      thresholdLine: 280,
      thresholdLabel: 'Critical Rupture / Failure Zone (280 kPa)',
      color: '#ec4899'
    }
  },
  {
    id: 'pascal',
    number: 5,
    shortTitle: 'Pascal & Hydrostatics',
    title: 'Pascal’s Principle & Gravitational Hydrostatics',
    subtitle: 'Postural blood pressure (P = P₀ + ρgh), venous pooling, and sphygmomanometer brachial compression',
    hasStethoscope: true,
    equationHtml: `
      <div class="eq-box">
        <div class="eq-main">
          <span class="eq-var highlight-pressure">P(h)</span> = <span class="eq-var" data-var="mapHeartMmHg">P<sub>heart</sub></span> + <span class="eq-var highlight-visc" data-var="tiltAngleDeg">ρ·g·h·sin(θ)</span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <span class="eq-var highlight-res" data-var="cuffPressureMmHg">ΔP<sub>cuff</sub></span> = const
        </div>
      </div>
    `,
    baselineParams: {
      tiltAngleDeg: 0,
      mapHeartMmHg: 95,
      cvpHeartMmHg: 5,
      valveCompetence: 90,
      cuffPressureMmHg: 0
    },
    controls: [
      { key: 'tiltAngleDeg', label: 'Tilt-Table Posture Angle (θ)', unit: '°', min: 0, max: 90, step: 5, hint: '0° = Supine; 90° = Upright Standing.' },
      { key: 'mapHeartMmHg', label: 'Heart-Level MAP (P_heart)', unit: 'mmHg', min: 55, max: 135, step: 5, hint: 'Mean arterial pressure at right atrium (phlebostatic axis).' },
      { key: 'valveCompetence', label: 'Venous Valves & Muscle Pump', unit: '%', min: 0, max: 100, step: 5, hint: 'Intact valves + walking break the hydrostatic column.' },
      { key: 'cuffPressureMmHg', label: 'Pascal BP Cuff Pressure', unit: 'mmHg', min: 0, max: 160, step: 5, hint: 'Watch the brachial artery squeeze & listen for Korotkoff taps between DBP and SBP!' }
    ],
    presets: [
      {
        id: 'supine',
        name: 'Supine Posture (0°)',
        badge: 'Baseline',
        params: { tiltAngleDeg: 0, mapHeartMmHg: 95, cvpHeartMmHg: 5, valveCompetence: 90, cuffPressureMmHg: 0 },
        clinicalNote: 'Lying flat eliminates gravitational column differences—arterial and venous pressures are nearly identical at head, heart, and feet.'
      },
      {
        id: 'standing_active',
        name: 'Standing + Muscle Pump',
        badge: 'Physiology',
        params: { tiltAngleDeg: 90, mapHeartMmHg: 95, cvpHeartMmHg: 5, valveCompetence: 90, cuffPressureMmHg: 0 },
        clinicalNote: 'Standing adds ~90 mmHg (ρgh) to ankles; competent venous valves & calf contractions keep ankle venous pressure near ~30 mmHg.'
      },
      {
        id: 'varicose_pooling',
        name: 'Varicose Veins / Pooling',
        badge: 'Pathology',
        params: { tiltAngleDeg: 90, mapHeartMmHg: 90, cvpHeartMmHg: 5, valveCompetence: 0, cuffPressureMmHg: 0 },
        clinicalNote: 'Unbroken hydrostatic column raises foot venous pressure to ~95 mmHg, pooling ~500 mL blood in compliant leg veins.'
      },
      {
        id: 'orthostatic',
        name: 'Orthostatic Hypotension',
        badge: 'Clinical',
        params: { tiltAngleDeg: 90, mapHeartMmHg: 65, cvpHeartMmHg: 3, valveCompetence: 15, cuffPressureMmHg: 0 },
        clinicalNote: 'Low heart-level MAP (65 mmHg) minus 30 mmHg hydrostatic drop to head reduces cerebral perfusion pressure to ~35 mmHg → syncope!'
      },
      {
        id: 'pascal_cuff',
        name: 'BP Cuff: Korotkoff Zone',
        badge: 'Exam',
        params: { tiltAngleDeg: 45, mapHeartMmHg: 95, cvpHeartMmHg: 5, valveCompetence: 85, cuffPressureMmHg: 105 },
        clinicalNote: 'Pascal’s Law transmits 105 mmHg cuff pressure equally to the brachial artery (DBP 80 ≤ 105 ≤ SBP 120). Turn on Stethoscope to hear Korotkoff sounds!'
      }
    ],
    pearls: [
      'Why Veins Pool Blood on Standing: Gravity adds +90 mmHg equally to both arteries and veins at the ankle, but veins have ~24× higher compliance so they distend and sequester ~500 mL of blood.',
      'Pascal’s Law in Cardiac Tamponade: Elevated pressure inside the enclosed pericardial fluid sac transmits equally to all 4 cardiac chambers, equalizing diastolic pressures.',
      'BP Measurement Error: Letting the arm hang 25 cm below heart level artificially elevates measured BP by ~+19 mmHg due to ρgh.'
    ],
    chartConfig: {
      title: 'Arterial (Left) & Venous (Right) Hydrostatic Pressure from Head to Foot',
      xLabel: 'Distance from Heart (cm, + below heart)',
      yLabel: 'Arterial Pressure (mmHg)',
      xKey: 'x',
      yKey: 'arterialMmHg',
      secondaryYKey: 'venousMmHg',
      secondaryYLabel: 'Venous Pressure (mmHg)',
      dualYAxis: false,
      color: '#10b981'
    }
  },
  {
    id: 'windkessel',
    number: 6,
    shortTitle: 'Windkessel & Compliance',
    title: 'Windkessel Effect & Arterial Compliance',
    subtitle: '3-Element RK4 ODE model of aortic elastic recoil, pulse pressure, aging, and aortic regurgitation',
    autoShowChart: true,
    hasStethoscope: true,
    equationHtml: `
      <div class="eq-box">
        <div class="eq-main">
          <span class="eq-var highlight-visc" data-var="complianceMlMmHg">C</span>·<span class="eq-frac"><span class="eq-num">dP</span><span class="eq-den">dt</span></span> +
          <span class="eq-frac"><span class="eq-num">P</span><span class="eq-den"><span class="eq-var highlight-res" data-var="svrMmHgMinL">R</span></span></span> =
          <span class="eq-var highlight-flow" data-var="strokeVolumeMl">Q<sub>LV</sub>(t)</span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <span class="eq-var highlight-pressure">PP</span> ≈ <span class="eq-frac"><span class="eq-num" data-var="strokeVolumeMl">SV</span><span class="eq-den" data-var="complianceMlMmHg">C</span></span>
        </div>
      </div>
    `,
    baselineParams: {
      complianceMlMmHg: 1.8,
      strokeVolumeMl: 75,
      heartRateBpm: 70,
      svrMmHgMinL: 18.0,
      regurgFractionPct: 0
    },
    controls: [
      { key: 'complianceMlMmHg', label: 'Aortic Compliance (C)', unit: 'mL/mmHg', min: 0.5, max: 3.0, step: 0.1, hint: 'Elasticity of the aorta; drops markedly with aging/arteriosclerosis.' },
      { key: 'strokeVolumeMl', label: 'LV Stroke Volume (SV)', unit: 'mL', min: 40, max: 135, step: 5, hint: 'Higher SV directly increases Pulse Pressure.' },
      { key: 'heartRateBpm', label: 'Heart Rate (HR)', unit: 'bpm', min: 45, max: 130, step: 5, hint: 'Controls cardiac cycle period and diastolic runoff duration.' },
      { key: 'svrMmHgMinL', label: 'Systemic Resistance (SVR)', unit: 'PRU', min: 8.0, max: 30.0, step: 1.0, hint: 'Determines MAP and diastolic time constant τ = R·C.' },
      { key: 'regurgFractionPct', label: 'Aortic Valve Regurgitation', unit: '%', min: 0, max: 45, step: 5, hint: 'Diastolic leak back into LV widens PP and erases the dicrotic notch!' }
    ],
    presets: [
      {
        id: 'normal',
        name: 'Healthy Young Aorta',
        badge: 'Baseline',
        params: { complianceMlMmHg: 1.8, strokeVolumeMl: 75, heartRateBpm: 70, svrMmHgMinL: 18.0, regurgFractionPct: 0 },
        clinicalNote: 'True 3-element RK4 Windkessel solution (~120/80 mmHg, crisp dicrotic notch, steady diastolic recoil).'
      },
      {
        id: 'aging_ish',
        name: 'Aging / Arteriosclerosis',
        badge: 'Geriatrics',
        params: { complianceMlMmHg: 0.7, strokeVolumeMl: 75, heartRateBpm: 70, svrMmHgMinL: 19.0, regurgFractionPct: 0 },
        clinicalNote: 'Loss of elastin drops compliance C to 0.7 → SBP spikes >155 mmHg while DBP falls, creating Isolated Systolic Hypertension.'
      },
      {
        id: 'aortic_regurg',
        name: 'Aortic Regurgitation',
        badge: 'Cardiology',
        params: { complianceMlMmHg: 1.8, strokeVolumeMl: 120, heartRateBpm: 68, svrMmHgMinL: 16.0, regurgFractionPct: 40 },
        clinicalNote: '40% retrograde diastolic leak into the LV plunges DBP, widens pulse pressure ("water-hammer" pulse), and flattens the dicrotic notch!'
      },
      {
        id: 'septic_shock',
        name: 'Septic / Vasodilatory Shock',
        badge: 'ICU',
        params: { complianceMlMmHg: 1.9, strokeVolumeMl: 85, heartRateBpm: 110, svrMmHgMinL: 9.0, regurgFractionPct: 0 },
        clinicalNote: 'Halving SVR shortens τ = R·C, causing rapid diastolic runoff, low DBP, and dangerously low MAP.'
      }
    ],
    pearls: [
      'Left ventricular coronary blood flow occurs ~80% during DIASTOLE driven by Windkessel aortic recoil pressure (DBP).',
      'In severe Aortic Regurgitation, incomplete valve closure causes rapid retrograde diastolic leakage—collapsing DBP, erasing the dicrotic notch, and producing a diastolic decrescendo murmur.',
      'Pulse Pressure (PP = SBP − DBP) rises whenever Stroke Volume increases or Aortic Compliance decreases (aging).'
    ],
    chartConfig: {
      title: 'RK4 Steady-State Aortic Pressure Waveform P(t) (2.0 s)',
      xLabel: 'Time t (s)',
      yLabel: 'Aortic Pressure (mmHg)',
      xKey: 'x',
      yKey: 'pressureMmHg',
      color: '#a855f7'
    }
  },
  {
    id: 'parallel',
    number: 7,
    shortTitle: 'Series & Parallel',
    title: 'Series vs. Parallel Vascular Networks',
    subtitle: 'Why parallel organ arrangement lowers Total Peripheral Resistance (TPR) and permits selective flow control',
    equationHtml: `
      <div class="eq-box">
        <div class="eq-main">
          <span class="eq-frac"><span class="eq-num">1</span><span class="eq-den"><span class="eq-var highlight-res">TPR</span></span></span> =
          <span class="eq-frac"><span class="eq-num">1</span><span class="eq-den">R<sub>brain</sub></span></span> +
          <span class="eq-frac"><span class="eq-num">1</span><span class="eq-den" data-var="rRenal">R<sub>renal</sub></span></span> +
          <span class="eq-frac"><span class="eq-num">1</span><span class="eq-den" data-var="rGI">R<sub>GI</sub></span></span> +
          <span class="eq-frac"><span class="eq-num">1</span><span class="eq-den" data-var="rMuscle">R<sub>muscle</sub></span></span> +
          <span class="eq-var highlight-visc" data-var="avShuntConductance">G<sub>shunt</sub></span>
        </div>
      </div>
    `,
    baselineParams: {
      mapMmHg: 95,
      rBrain: 125,
      rHeart: 380,
      rRenal: 85,
      rGI: 70,
      rMuscle: 95,
      rSkin: 240,
      avShuntConductance: 0
    },
    controls: [
      { key: 'mapMmHg', label: 'Mean Arterial Pressure (MAP)', unit: 'mmHg', min: 60, max: 140, step: 5, hint: 'Shared driving pressure across all parallel organs.' },
      { key: 'rMuscle', label: 'Skeletal Muscle R', unit: 'PRU', min: 18, max: 160, step: 2, hint: 'Drops sharply during exercise via metabolic vasodilation.' },
      { key: 'rGI', label: 'Splanchnic / GI R', unit: 'PRU', min: 35, max: 180, step: 5, hint: 'Decreases after meals; increases in fight-or-flight.' },
      { key: 'rRenal', label: 'Renal Vascular R', unit: 'PRU', min: 45, max: 220, step: 5, hint: 'Kidneys receive ~20–25% of resting Cardiac Output.' },
      { key: 'avShuntConductance', label: 'AV Fistula / Shunt', unit: 'G', min: 0, max: 3.0, step: 0.25, hint: 'Adds a parallel low-resistance pathway, lowering TPR.' }
    ],
    presets: [
      {
        id: 'resting',
        name: 'Resting Circulation',
        badge: 'Baseline',
        params: { mapMmHg: 95, rBrain: 125, rHeart: 380, rRenal: 85, rGI: 70, rMuscle: 95, rSkin: 240, avShuntConductance: 0 },
        clinicalNote: 'Parallel TPR (~19.5 PRU) is MUCH lower than the single lowest-resistance organ bed (GI = 70 PRU).'
      },
      {
        id: 'exercise',
        name: 'Aerobic Exercise',
        badge: 'Physiology',
        params: { mapMmHg: 110, rBrain: 125, rHeart: 110, rRenal: 145, rGI: 155, rMuscle: 20, rSkin: 140, avShuntConductance: 0 },
        clinicalNote: 'Skeletal muscle & coronary vasodilation outweighs splanchnic/renal vasoconstriction → TPR drops and CO surges >9 L/min.'
      },
      {
        id: 'av_fistula',
        name: 'Dialysis AV Fistula',
        badge: 'Pathology',
        params: { mapMmHg: 95, rBrain: 125, rHeart: 320, rRenal: 95, rGI: 75, rMuscle: 95, rSkin: 240, avShuntConductance: 2.0 },
        clinicalNote: 'Adding a parallel low-resistance shunt increases total conductance, dropping TPR and driving high-output cardiac load.'
      },
      {
        id: 'nephrectomy',
        name: 'Renal Artery Occlusion',
        badge: 'Surgery',
        params: { mapMmHg: 100, rBrain: 125, rHeart: 380, rRenal: 220, rGI: 70, rMuscle: 95, rSkin: 240, avShuntConductance: 0 },
        clinicalNote: 'Removing or clamping a parallel vascular pathway decreases total conductance and INCREASES Total Peripheral Resistance.'
      }
    ],
    pearls: [
      'Parallel Law: TPR is always strictly LESS than the smallest individual organ resistance.',
      'Adding a parallel vascular bed (pregnancy placenta, AV fistula, PDA) LOWERS TPR and raises Cardiac Output.',
      'Within a single organ (artery → arteriole → capillary → vein), vessels are arranged in SERIES (R_organ = ΣR_i).'
    ],
    chartConfig: {
      title: 'Regional Organ Blood Flow Distribution (mL/min)',
      xLabel: 'Parallel Organ Bed',
      yLabel: 'Flow (mL/min)',
      xKey: 'x',
      yKey: 'flowMlMin',
      isBarChart: true,
      color: '#38bdf8'
    }
  },
  {
    id: 'starling',
    number: 8,
    shortTitle: 'Starling & Rheology',
    title: 'Starling’s Law of Capillaries & Fåhræus-Lindqvist Effect',
    subtitle: 'Full Starling filtration rate Jv = Kf[(Pc − Pi) − σ(πc − πi)], edema mechanisms, and microvessel viscosity',
    equationHtml: `
      <div class="eq-box">
        <div class="eq-main">
          <span class="eq-var highlight-flow">J<sub>v</sub></span> =
          <span class="eq-var highlight-radius" data-var="kfMlMinMmHg">K<sub>f</sub></span> · [ (<span class="eq-var highlight-pressure" data-var="pcArtMmHg">P<sub>c</sub></span> − P<sub>i</sub>) −
          <span class="eq-var highlight-res" data-var="reflectionCoeff">σ</span>(<span class="eq-var highlight-visc" data-var="oncoticPlasmaMmHg">π<sub>c</sub></span> − π<sub>i</sub>) ]
        </div>
      </div>
    `,
    baselineParams: {
      pcArtMmHg: 35,
      pcVenMmHg: 15,
      piMmHg: 0,
      oncoticPlasmaMmHg: 25,
      oncoticInterstitialMmHg: 3,
      reflectionCoeff: 0.95,
      kfMlMinMmHg: 1.0,
      lymphCapacity: 100,
      microvesselDiamUm: 24
    },
    controls: [
      { key: 'pcArtMmHg', label: 'Arteriolar Pc', unit: 'mmHg', min: 20, max: 55, step: 1, hint: 'Hydrostatic pressure pushing fluid out at arteriolar end.' },
      { key: 'pcVenMmHg', label: 'Venular Pc', unit: 'mmHg', min: 8, max: 40, step: 1, hint: 'Rises in Heart Failure or DVT, preventing reabsorption.' },
      { key: 'oncoticPlasmaMmHg', label: 'Plasma Oncotic (πc)', unit: 'mmHg', min: 10, max: 32, step: 1, hint: 'Albumin-driven inward osmotic pull (drops in nephrotic syndrome/cirrhosis).' },
      { key: 'kfMlMinMmHg', label: 'Filtration Coeff. (Kf)', unit: '×', min: 0.5, max: 3.5, step: 0.1, hint: 'Endothelial hydraulic permeability; surges 2–3× in sepsis, burns & histamine!' },
      { key: 'reflectionCoeff', label: 'Reflection Coeff. (σ)', unit: '0–1', min: 0.3, max: 1.0, step: 0.05, hint: 'Protein impermeability; drops when tight junctions leak.' },
      { key: 'lymphCapacity', label: 'Lymphatic Drainage', unit: '%', min: 0, max: 120, step: 10, hint: 'Impaired in filariasis or post-mastectomy lymphedema.' },
      { key: 'microvesselDiamUm', label: 'Microvessel D (Fåhræus)', unit: 'μm', min: 6, max: 250, step: 4, hint: 'Below 300 μm, axial RBC alignment lowers apparent viscosity!' }
    ],
    presets: [
      {
        id: 'normal',
        name: 'Normal Capillary Bed',
        badge: 'Baseline',
        params: { pcArtMmHg: 35, pcVenMmHg: 15, piMmHg: 0, oncoticPlasmaMmHg: 25, oncoticInterstitialMmHg: 3, reflectionCoeff: 0.95, kfMlMinMmHg: 1.0, lymphCapacity: 100, microvesselDiamUm: 24 },
        clinicalNote: 'Small net filtration (Jv ≈ +4.1 mL/min) is completely cleared by intact lymphatics — zero clinical edema.'
      },
      {
        id: 'chf_edema',
        name: '1. Heart Failure / DVT (↑ Pc)',
        badge: 'Mechanism 1',
        params: { pcArtMmHg: 42, pcVenMmHg: 30, piMmHg: 0, oncoticPlasmaMmHg: 25, oncoticInterstitialMmHg: 3, reflectionCoeff: 0.95, kfMlMinMmHg: 1.0, lymphCapacity: 100, microvesselDiamUm: 40 },
        clinicalNote: 'Elevated venular Pc (30 mmHg) abolishes reabsorption and drives transudative pitting edema.'
      },
      {
        id: 'nephrotic_cirrhosis',
        name: '2. Nephrotic / Cirrhosis (↓ πc)',
        badge: 'Mechanism 2',
        params: { pcArtMmHg: 35, pcVenMmHg: 15, piMmHg: 0, oncoticPlasmaMmHg: 12, oncoticInterstitialMmHg: 3, reflectionCoeff: 0.95, kfMlMinMmHg: 1.0, lymphCapacity: 100, microvesselDiamUm: 40 },
        clinicalNote: 'Hypoalbuminemia slashes πc to 12 mmHg, causing filtration across the entire capillary length.'
      },
      {
        id: 'sepsis_burns',
        name: '3. Sepsis / Burns (↑ Kf, ↓ σ)',
        badge: 'Mechanism 3',
        params: { pcArtMmHg: 36, pcVenMmHg: 18, piMmHg: 0, oncoticPlasmaMmHg: 22, oncoticInterstitialMmHg: 10, reflectionCoeff: 0.40, kfMlMinMmHg: 2.8, lymphCapacity: 100, microvesselDiamUm: 40 },
        clinicalNote: 'Cytokines triple endothelial permeability (Kf = 2.8×) and open gaps (σ = 0.40), driving massive protein-rich exudative edema (Jv > 60 mL/min)!'
      },
      {
        id: 'lymphedema',
        name: '4. Lymphedema',
        badge: 'Mechanism 4',
        params: { pcArtMmHg: 35, pcVenMmHg: 16, piMmHg: 1, oncoticPlasmaMmHg: 25, oncoticInterstitialMmHg: 9, reflectionCoeff: 0.95, kfMlMinMmHg: 1.0, lymphCapacity: 10, microvesselDiamUm: 40 },
        clinicalNote: 'Obstructed lymphatics (10%) fail to clear fluid and interstitial proteins (πi ↑), causing non-pitting lymphedema.'
      }
    ],
    pearls: [
      '4 Edema Mechanisms: (1) ↑ Pc (CHF, DVT, amlodipine), (2) ↓ πc (Nephrotic syndrome, cirrhosis), (3) ↑ Kf & ↓ σ (Sepsis, burns, anaphylaxis), (4) Lymphatic obstruction (Mastectomy, filariasis).',
      'Fåhræus-Lindqvist Effect: Axial RBC migration in microvessels (<300 μm) creates a cell-free plasma lubrication sleeve at the wall, slashing apparent viscosity from ~3.5 cP down to ~1.5 cP.',
      'Why Sepsis Edema is Explosive: Jv multiplies Kf × NFP—when Kf triples AND σ drops simultaneously, fluid shifts out of plasma catastrophically, causing distributive hypovolemia.'
    ],
    chartConfig: {
      title: 'Net Filtration Pressure (NFP, mmHg) Along Capillary Length',
      xLabel: 'Capillary Position (% Arteriolar → Venular)',
      yLabel: 'NFP (mmHg)',
      xKey: 'x',
      yKey: 'nfpMmHg',
      thresholdLine: 0,
      thresholdLabel: 'Filtration (+) vs. Reabsorption (−)',
      color: '#10b981'
    }
  },
  {
    id: 'vascular_tree',
    number: 9,
    shortTitle: 'Vascular Tree Profile',
    title: 'Integrated Systemic Vascular Tree (Aorta → Capillaries → Vena Cava)',
    subtitle: 'Unifying Poiseuille pressure drop, Continuity capillary slowdown, and Windkessel pulse damping across all 7 vascular segments',
    autoShowChart: true,
    equationHtml: `
      <div class="eq-box">
        <div class="eq-main">
          <span class="eq-var highlight-flow">v</span> = <span class="eq-frac"><span class="eq-num" data-var="cardiacOutputLMin">CO</span><span class="eq-den">A<sub>total</sub></span></span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <span class="eq-var highlight-pressure">MAP</span> = <span class="eq-var" data-var="cardiacOutputLMin">CO</span> · <span class="eq-var highlight-res" data-var="arteriolarTonePct">TPR<sub>arteriole</sub></span> + <span class="eq-var" data-var="cvpMmHg">CVP</span>
        </div>
      </div>
    `,
    baselineParams: {
      cardiacOutputLMin: 5.2,
      arteriolarTonePct: 100,
      aorticCompliance: 1.8,
      cvpMmHg: 4
    },
    controls: [
      { key: 'cardiacOutputLMin', label: 'Cardiac Output (CO)', unit: 'L/min', min: 2.5, max: 14.0, step: 0.3, hint: 'Scales blood velocity v = CO / A_total across every segment.' },
      { key: 'arteriolarTonePct', label: 'Arteriolar Tone (TPR)', unit: '%', min: 50, max: 180, step: 5, hint: 'Arterioles create the steepest pressure drop (~50–60% of MAP drop).' },
      { key: 'aorticCompliance', label: 'Aortic Compliance (C)', unit: 'mL/mmHg', min: 0.6, max: 2.8, step: 0.1, hint: 'Low compliance widens systolic-diastolic pulse pressure envelope.' },
      { key: 'cvpMmHg', label: 'Central Venous P (CVP)', unit: 'mmHg', min: 0, max: 18, step: 1, hint: 'Right atrial pressure at the end of the systemic circuit.' }
    ],
    presets: [
      {
        id: 'normal',
        name: 'Normal Resting Tree',
        badge: 'Baseline',
        params: { cardiacOutputLMin: 5.2, arteriolarTonePct: 100, aorticCompliance: 1.8, cvpMmHg: 4 },
        clinicalNote: 'Watch 3 laws together: Pressure drops steepest across Arterioles (Poiseuille), Velocity drops 1000× in Capillaries (Continuity), and Pulse Pressure dampens to flat steady flow!'
      },
      {
        id: 'hypertension',
        name: 'Arteriolar Vasoconstriction (HTN)',
        badge: 'Pathology',
        params: { cardiacOutputLMin: 5.2, arteriolarTonePct: 155, aorticCompliance: 1.4, cvpMmHg: 5 },
        clinicalNote: 'High arteriolar resistance raises systemic MAP (>140 mmHg) while shielding downstream delicate capillaries via a steeper arteriolar pressure drop.'
      },
      {
        id: 'sepsis_tree',
        name: 'Septic Vasodilation',
        badge: 'ICU',
        params: { cardiacOutputLMin: 7.5, arteriolarTonePct: 55, aorticCompliance: 1.8, cvpMmHg: 3 },
        clinicalNote: 'Arteriolar dilation collapses MAP despite elevated cardiac output—classic warm distributive shock.'
      },
      {
        id: 'aging_tree',
        name: 'Stiff Aged Aorta',
        badge: 'Geriatrics',
        params: { cardiacOutputLMin: 5.0, arteriolarTonePct: 115, aorticCompliance: 0.7, cvpMmHg: 5 },
        clinicalNote: 'Reduced aortic compliance widens the systolic-diastolic pulse envelope and transmits pulsatility deeper into microvessels.'
      },
      {
        id: 'exercise_tree',
        name: 'Aerobic Exercise',
        badge: 'Physiology',
        params: { cardiacOutputLMin: 12.0, arteriolarTonePct: 60, aorticCompliance: 2.0, cvpMmHg: 6 },
        clinicalNote: 'Cardiac output more than doubles while arteriolar vasodilation keeps MAP moderately elevated; velocity increases across all segments.'
      }
    ],
    pearls: [
      'The Master Diagram of Cardiovascular Physiology: (1) Cross-Sectional Area peaks in Capillaries (~4,500 cm²), (2) Blood Velocity is the exact mirror inverse of Area (slowest in capillaries ~0.02 cm/s), (3) Pressure drops steepest across Arterioles (highest total resistance).',
      'Why Capillary Flow is Non-Pulsatile: The combined RC filter of Elastic Aorta (Compliance C) + High-Resistance Arterioles (R) completely damps the 120/80 mmHg pulse into smooth ~25 mmHg capillary pressure.',
      'Notice the Vena Cava: Because total Vena Cava area (~18 cm²) narrows back down compared to capillaries (4,500 cm²), blood velocity SPEEDS BACK UP (~5–10 cm/s) returning to the right atrium!'
    ],
    chartConfig: {
      title: 'Mean Blood Pressure (Left Axis, mmHg) & Velocity (Right Axis, cm/s) Across Segments',
      xLabel: 'Systemic Segment (1: Aorta → 5: Capillaries → 7: Vena Cava)',
      yLabel: 'Pressure (mmHg)',
      xKey: 'x',
      yKey: 'meanPressureMmHg',
      secondaryYKey: 'velocityCmS',
      secondaryYLabel: 'Velocity (cm/s)',
      dualYAxis: true,
      color: '#f43f5e'
    }
  }
];
