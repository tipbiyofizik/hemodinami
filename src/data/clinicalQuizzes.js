/**
 * HemodynIQ — USMLE Step 1 & 2nd-Year Medical Physiology Clinical Case Vignettes
 * Every vignette links directly to a simulator preset so students can visualize the physics.
 */

export const CLINICAL_QUIZZES = {
  poiseuille: [
    {
      id: 'pois_q1',
      stem: 'A 62-year-old man with a 40-pack-year smoking history presents with intermittent claudication in his left calf when walking two blocks. Angiography reveals a focal atherosclerotic plaque that reduces the internal radius of a segment of the femoral artery to 50% of normal. Assuming blood viscosity, segment length, and the pressure gradient across the segment remain constant, how does the vascular resistance across this stenotic segment change compared to normal?',
      options: [
        'Increases by a factor of 2',
        'Increases by a factor of 4',
        'Increases by a factor of 8',
        'Increases by a factor of 16'
      ],
      correctIndex: 3,
      explanation: 'By the Hagen-Poiseuille resistance equation R = (8·η·L) / (π·r⁴), resistance is inversely proportional to the FOURTH power of the radius (r⁴). When radius is halved (r₂ = 0.5·r₁), resistance changes by 1 / (0.5)⁴ = 1 / 0.0625 = 16-fold increase!',
      presetId: 'atherosclerosis'
    },
    {
      id: 'pois_q2',
      stem: 'A 58-year-old man is diagnosed with a JAK2 V617F mutation (Polycythemia Vera) after presenting with headache, blurry vision, and erythromelalgia. Laboratory studies show a hematocrit of 66%. How does this isolated hematologic abnormality directly alter systemic hemodynamics according to Poiseuille’s Law?',
      options: [
        'Decreases blood viscosity (η) and increases venous return',
        'Increases blood viscosity (η), increasing Total Peripheral Resistance (TPR) and decreasing tissue blood flow',
        'Decreases vessel length (L) and lowers resistance',
        'Converts parabolic laminar velocity profiles into hyperdynamic turbulent jets'
      ],
      correctIndex: 1,
      explanation: 'Hematocrit is the primary determinant of whole-blood viscosity (η). In Polycythemia Vera (Hct 66%), blood viscosity more than doubles compared to normal (Hct 45%), which directly increases vascular resistance (R ∝ η) and decreases blood flow (Q ∝ 1/η), causing sluggish microvascular flow and thrombosis.',
      presetId: 'polycythemia'
    },
    {
      id: 'pois_q3',
      stem: 'During acute hemorrhage, sympathetic α₁-adrenergic stimulation causes generalized vasoconstriction of splanchnic and cutaneous arterioles, reducing their internal diameter by 20% (to 80% of baseline). If perfusion pressure is held constant, flow through those arterioles becomes approximately:',
      options: [
        '80% of baseline',
        '64% of baseline',
        '41% of baseline',
        '20% of baseline'
      ],
      correctIndex: 2,
      explanation: 'Since Q ∝ r⁴, a reduction of radius (or diameter) to 0.80 of baseline reduces blood flow to (0.80)⁴ = 0.4096 ≈ 41% of baseline (a 59% reduction in flow!). This explains why tiny smooth muscle adjustments in arteriolar radius powerfully redistribute cardiac output.',
      presetId: 'vasoconstriction'
    }
  ],

  bernoulli: [
    {
      id: 'bern_q1',
      stem: 'A 74-year-old woman is evaluated for exertional syncope and a harsh crescendo-decrescendo systolic murmur at the right second intercostal space radiating to the carotids. Doppler echocardiography measures a peak systolic blood jet velocity of 4.0 m/s across the stenotic aortic valve (normal ~1.0 m/s). Using the clinical simplified Bernoulli equation (ΔP ≈ 4v²), what is the approximate peak transvalvular pressure gradient?',
      options: [
        '8 mmHg',
        '16 mmHg',
        '32 mmHg',
        '64 mmHg'
      ],
      correctIndex: 3,
      explanation: 'Clinical Doppler echocardiography uses the simplified Bernoulli equation: ΔP (mmHg) ≈ 4 × v_jet² (where v is in m/s). For v_jet = 4.0 m/s, ΔP = 4 × (4.0)² = 64 mmHg, confirming severe aortic stenosis.',
      presetId: 'stenosis'
    },
    {
      id: 'bern_q2',
      stem: 'Blood leaves the ascending aorta (cross-sectional area ~4.5 cm²) at a mean velocity of ~35 cm/s and enters the systemic capillary bed, where velocity slows to ~0.03 cm/s. According to the Continuity Equation (Q = A₁v₁ = A₂v₂), what accounts for this >1,000-fold reduction in blood flow velocity in the capillaries?',
      options: [
        'Total cardiac output drops by 99% before reaching the capillaries',
        'The combined total cross-sectional area of all systemic capillaries in parallel is ~1,000 times larger than that of the aorta',
        'Blood viscosity increases 1,000-fold inside individual capillaries',
        'Capillaries have thicker muscular walls than the aorta'
      ],
      correctIndex: 1,
      explanation: 'By conservation of mass (Continuity Equation: Q = A_aorta × v_aorta = A_total_capillaries × v_capillaries), total flow Q is the same (~5 L/min) through both segments. Because billions of capillaries are arranged in parallel, their combined total cross-sectional area (~4,500 cm²) is ~1,000× greater than the aorta (~4.5 cm²), slowing velocity so red blood cells have sufficient transit time (1–2 s) for O₂ and nutrient diffusion.',
      presetId: 'normal'
    },
    {
      id: 'bern_q3',
      stem: 'As blood flows from a normal segment of the abdominal aorta into a wide fusiform aneurysmal sac (where cross-sectional area A₂ > A₁), how do the blood flow velocity (v₂) and the lateral static fluid pressure against the aneurysm wall (P₂) change inside the sac (neglecting viscous friction)?',
      options: [
        'Velocity increases; Lateral pressure decreases',
        'Velocity decreases; Lateral pressure increases',
        'Velocity increases; Lateral pressure increases',
        'Both velocity and lateral pressure remain unchanged'
      ],
      correctIndex: 1,
      explanation: 'By the Continuity Equation (A₁v₁ = A₂v₂), as the lumen widens into the aneurysm (A₂ ↑), blood velocity slows down (v₂ ↓). By Bernoulli’s Principle (P + ½ρv² = constant), the decrease in kinetic energy (½ρv₂² ↓) converts into an increase in lateral static pressure (P₂ ↑), pushing outward on the already weakened aneurysmal wall.',
      presetId: 'aneurysm'
    }
  ],

  reynolds: [
    {
      id: 'reyn_q1',
      stem: 'A 24-year-old woman presents with fatigue, pallor, and heavy menstrual bleeding. Her hemoglobin is 6.2 g/dL (Hematocrit 19%). Cardiac auscultation reveals a grade 2/6 midsystolic murmur over the pulmonic and aortic areas, even though an echocardiogram shows structurally normal heart valves. Which pair of changes in the Reynolds Number equation (Re = ρ·v·D / η) explains her murmur?',
      options: [
        'Increased viscosity (η ↑) and decreased blood velocity (v ↓)',
        'Decreased blood viscosity (η ↓) and compensatory increased blood velocity (v ↑)',
        'Decreased vessel diameter (D ↓) and increased blood density (ρ ↑)',
        'Transition from turbulent flow to silent laminar flow'
      ],
      correctIndex: 1,
      explanation: 'Severe anemia causes a classic functional ("innocent") systolic flow murmur via two synergistic effects on Re = (ρ·v·D)/η: (1) Fewer red blood cells reduce blood viscosity η (denominator ↓), and (2) tissue hypoxia triggers sympathetic activation and high cardiac output, increasing ejection velocity v (numerator ↑). Both push Re > 2,500–3,000, creating audible turbulence across normal valves!',
      presetId: 'anemia_murmur'
    },
    {
      id: 'reyn_q2',
      stem: 'When taking a patient’s blood pressure with a sphygmomanometer cuff and stethoscope over the brachial artery, the examiner inflates the cuff to 160 mmHg (silent) and slowly deflates it. Tapping sounds (Korotkoff sounds) are heard between 125 mmHg and 80 mmHg, and disappear below 80 mmHg. What is the physical basis of Korotkoff sounds?',
      options: [
        'Ideal parabolic laminar flow occurring when the artery is completely open',
        'Intermittent high-velocity turbulent blood jets (Re > 2000) spurting through the partially compressed artery during systole',
        'Resonance of the venous valves closing in the basilic vein',
        'Cavitation of nitrogen gas bubbles in the plasma'
      ],
      correctIndex: 1,
      explanation: 'When cuff pressure is between Systolic (125 mmHg) and Diastolic (80 mmHg) pressure, the brachial artery opens briefly during each systolic peak. Blood spurts through the narrowed, partially compressed lumen at high velocity, exceeding the critical Reynolds number and creating turbulent vortices that vibrate the arterial wall (Korotkoff sounds). Below DBP, the artery stays fully open and returns to silent laminar flow.',
      presetId: 'carotid_bruit'
    }
  ],

  laplace: [
    {
      id: 'lap_q1',
      stem: 'A 69-year-old male smoker undergoes abdominal ultrasound screening, which identifies an infrarenal Abdominal Aortic Aneurysm (AAA). Vascular surgery guidelines recommend elective repair once the diameter reaches ≥5.5 cm because the risk of spontaneous rupture rises exponentially above this size. According to the Law of Laplace for a cylinder (σ = P·r / h), why does aneurysmal dilation create a self-accelerating cycle toward rupture?',
      options: [
        'As radius (r) increases, wall tension drops to zero',
        'As radius (r) increases and the wall stretches thinner (h decreases), circumferential wall stress (σ) increases dramatically even if blood pressure (P) stays normal',
        'Blood pressure (P) inside an aneurysm drops to zero according to Laplace',
        'Larger vessels always have thicker muscular walls that prevent rupture'
      ],
      correctIndex: 1,
      explanation: 'By the Law of Laplace (σ = P·r / h), dilation increases the internal radius r (numerator ↑) while stretching and thinning the degraded medial wall h (denominator ↓). Consequently, wall stress σ rises steeply even at unchanged blood pressure, causing further stretching and eventual rupture.',
      presetId: 'aaa_rupture'
    },
    {
      id: 'lap_q2',
      stem: 'A patient with longstanding severe aortic stenosis develops peak left ventricular systolic pressures of 200 mmHg. In response, the left ventricular myocardium undergoes concentric hypertrophy, doubling its wall thickness (h) while maintaining a normal internal chamber radius (r). According to the Law of Laplace for a sphere (σ = P·r / 2h), what is the primary physiological benefit of increasing wall thickness (h)?',
      options: [
        'It increases ventricular wall stress to maximize stroke volume',
        'It normalizes (reduces) systolic myocardial wall stress (afterload) despite the elevated intraventricular pressure (P)',
        'It eliminates the need for coronary artery perfusion during diastole',
        'It converts the left ventricle into a low-pressure capacitance reservoir'
      ],
      correctIndex: 1,
      explanation: 'In chronic pressure overload (aortic stenosis or systemic hypertension), sarcomeres are added in parallel, increasing wall thickness h. Because h is in the denominator of Laplace’s equation (σ = P·r / 2h), doubling h offsets the doubling of systolic pressure P, keeping individual cardiomyocyte wall stress (afterload) near normal.',
      presetId: 'concentric_lvh'
    },
    {
      id: 'lap_q3',
      stem: 'Systemic capillaries have an internal pressure of ~25–35 mmHg (comparable to pulmonary arteries) yet possess fragile walls composed of only a single layer of endothelial cells (~1 μm thick) with no smooth muscle or elastin. Why don’t capillaries rupture under this pressure?',
      options: [
        'Capillaries have an extremely tiny internal radius (r ≈ 4 μm), so circumferential wall tension (T = P · r) is minuscule',
        'Capillaries are surrounded by rigid cartilage rings',
        'Hydrostatic pressure inside capillaries is negative',
        'Red blood cells absorb all transmural pressure'
      ],
      correctIndex: 0,
      explanation: 'This is the classic "Capillary Paradox" explained by the Law of Laplace (T = P · r). Because a capillary’s radius (~4 × 10⁻⁴ cm) is ~3,000 times smaller than the aorta’s radius (~1.2 cm), the circumferential tension T that its wall must withstand is ~3,000 times smaller!',
      presetId: 'capillary_paradox'
    }
  ],

  pascal: [
    {
      id: 'pasc_q1',
      stem: 'A healthy 25-year-old medical student moves from lying flat (supine) on an examination table to standing upright quietly at attention. If mean arterial pressure at the level of the heart (right atrium) is 95 mmHg and central venous pressure is 5 mmHg, what happens to the intravascular hydrostatic pressure in the dorsalis pedis artery and saphenous vein at the ankle (~115 cm below the heart) immediately upon standing still?',
      options: [
        'Arterial pressure increases by ~90 mmHg, while venous pressure remains at 5 mmHg',
        'Both arterial and venous pressures at the ankle increase by ~85–90 mmHg (ρgh) due to the gravitational blood column',
        'Both arterial and venous pressures at the ankle decrease by ~90 mmHg',
        'Venous pressure increases by 90 mmHg, while arterial pressure remains unchanged'
      ],
      correctIndex: 1,
      explanation: 'By hydrostatics (P = P_heart + ρgh), a vertical blood column of 115 cm adds ~89 mmHg (0.77 mmHg/cm × 115 cm) equally to BOTH the arterial side (95 → ~184 mmHg) and the unbroken venous side (5 → ~94 mmHg). Because veins are ~24× more compliant than arteries, this high venous hydrostatic pressure distends leg veins and pools ~500 mL of blood unless the skeletal muscle pump and venous valves break up the column.',
      presetId: 'varicose_pooling'
    },
    {
      id: 'pasc_q2',
      stem: 'A patient presents to the emergency department after stab trauma to the chest with Beck’s triad (hypotension, jugular venous distension, muffled heart sounds). Rapid accumulation of 250 mL of blood inside the non-compliant fibrous pericardial sac compresses the heart (Cardiac Tamponade). Right heart catheterization shows equalization of diastolic pressures across all chambers (RA ≈ RV diastolic ≈ PA diastolic ≈ PCWP ≈ 20 mmHg). Which physical law directly governs this uniform transmission of pressure throughout the enclosed pericardial fluid space?',
      options: [
        'Hagen-Poiseuille Law',
        'Pascal’s Principle',
        'Fåhræus-Lindqvist Effect',
        'Starling’s Law of Capillary Oncotic Pressure'
      ],
      correctIndex: 1,
      explanation: 'Pascal’s Principle states that a pressure change applied to an enclosed, incompressible fluid is transmitted undiminished to every portion of the fluid and the walls of its container. Because the pericardial space is a closed sac surrounding the cardiac chambers, elevated intrapericardial fluid pressure compresses all chambers equally during diastole.',
      presetId: 'pascal_cuff'
    }
  ],

  windkessel: [
    {
      id: 'wind_q1',
      stem: 'An 80-year-old man has a routine blood pressure reading of 170/72 mmHg (Pulse Pressure = 98 mmHg), compared to 120/80 mmHg (Pulse Pressure = 40 mmHg) when he was 25 years old. His left ventricular stroke volume and heart rate are unchanged. Which age-related biophysical change in the aorta best accounts for his Isolated Systolic Hypertension and widened pulse pressure?',
      options: [
        'Increased aortic compliance (C ↑) due to smooth muscle hypertrophy',
        'Decreased aortic compliance (C ↓) due to loss of elastic fibers and collagen cross-linking (arteriosclerosis)',
        'Complete absence of systemic vascular resistance',
        'Increased venous capacitance in the lower extremities'
      ],
      correctIndex: 1,
      explanation: 'Pulse pressure is inversely proportional to arterial compliance (PP ≈ SV / C). With aging (arteriosclerosis), elastic lamellae in the aorta fragment and stiffen, decreasing compliance C. When the left ventricle ejects the same Stroke Volume (SV) into a stiff, low-compliance aorta, systolic pressure spikes markedly (170 mmHg) and less elastic energy is stored to maintain diastolic pressure (72 mmHg)—widening the pulse pressure.',
      presetId: 'aging_ish'
    },
    {
      id: 'wind_q2',
      stem: 'If the elastic ascending aorta were replaced by a completely rigid, non-compliant metal pipe (Compliance C → 0), what would happen to systemic blood flow during ventricular diastole when the aortic valve is closed?',
      options: [
        'Diastolic blood flow would increase twofold',
        'Diastolic blood flow would drop to zero (flow would occur only during systole), severely compromising left ventricular coronary perfusion',
        'Pulse pressure would become zero (non-pulsatile continuous flow)',
        'Systolic peak pressure would decrease significantly'
      ],
      correctIndex: 1,
      explanation: 'The Windkessel ("elastic reservoir") effect stores ~50–60% of the stroke volume in the distended elastic walls of the aorta during systole and recoils during diastole to propel blood continuously through peripheral capillaries and the coronary arteries. In a rigid pipe (C → 0), pressure spikes violently during systole and drops to zero immediately in diastole, halting diastolic runoff.',
      presetId: 'aging_ish'
    }
  ],

  parallel: [
    {
      id: 'para_q1',
      stem: 'A 54-year-old patient with end-stage renal disease undergoes surgical creation of a Brescia-Cimino radiocephalic arteriovenous (AV) fistula in his forearm for hemodialysis access. Immediately after unclamping the fistula, how do Total Peripheral Resistance (TPR) and Cardiac Output (CO) change?',
      options: [
        'TPR increases; Cardiac Output decreases',
        'TPR decreases; Cardiac Output increases',
        'Both TPR and Cardiac Output remain unchanged because the fistula is in the forearm',
        'TPR increases; Cardiac Output increases'
      ],
      correctIndex: 1,
      explanation: 'Systemic vascular beds are arranged in parallel: 1/TPR = 1/R₁ + 1/R₂ + ... + 1/R_shunt. Adding a low-resistance parallel circuit (an AV fistula, Patent Ductus Arteriosus, or uteroplacental bed in pregnancy) increases total vascular conductance (1/TPR), thereby LOWERING Total Peripheral Resistance and increasing venous return and Cardiac Output.',
      presetId: 'av_fistula'
    },
    {
      id: 'para_q2',
      stem: 'In the resting systemic circulation, suppose the individual vascular resistances of the major parallel organ beds range from 70 PRU (splanchnic/GI) to 380 PRU (coronary). Which of the following values represents a physically valid Total Peripheral Resistance (TPR) for the entire parallel systemic circuit?',
      options: [
        '890 PRU (the sum of all individual organ resistances)',
        '225 PRU (the arithmetic average of all organ resistances)',
        '19.5 PRU (a value smaller than the lowest single organ resistance of 70 PRU)',
        '70 PRU (equal to the lowest single organ resistance)'
      ],
      correctIndex: 2,
      explanation: 'Because all major systemic organ beds are arranged in PARALLEL (1/R_total = Σ 1/R_i), providing multiple parallel paths for blood flow always makes Total Peripheral Resistance (TPR ≈ 19.5 PRU) significantly LESS than the resistance of any single organ bed on its own (< 70 PRU).',
      presetId: 'resting'
    }
  ],

  starling: [
    {
      id: 'star_q1',
      stem: 'A 9-year-old boy presents with periorbital puffiness and generalized pitting edema of the lower extremities. Urinalysis reveals 4+ proteinuria and fatty casts, and serum albumin is 1.6 g/dL (normal 3.5–5.0 g/dL). Which alteration in Starling forces is the primary driver of his generalized edema?',
      options: [
        'Increased capillary hydrostatic pressure (↑ P_c)',
        'Decreased plasma colloid osmotic/oncotic pressure (↓ π_c)',
        'Decreased endothelial reflection coefficient (↓ σ) from bacterial toxins',
        'Mechanical obstruction of lymphatic vessels'
      ],
      correctIndex: 1,
      explanation: 'In Nephrotic Syndrome (Minimal Change Disease in children), massive urinary loss of albumin causes severe hypoalbuminemia, which directly reduces plasma colloid osmotic (oncotic) pressure (↓ π_c). Because π_c is the main force pulling fluid back into the capillary, net filtration (Jv) increases along the entire capillary bed, overwhelming lymphatics and producing generalized transudative pitting edema.',
      presetId: 'nephrotic_cirrhosis'
    },
    {
      id: 'star_q2',
      stem: 'In a peripheral tissue capillary, the following Starling pressures are measured: Capillary hydrostatic pressure (P_c) = 34 mmHg, Interstitial hydrostatic pressure (P_i) = +1 mmHg, Plasma oncotic pressure (π_c) = 25 mmHg, Interstitial oncotic pressure (π_i) = 5 mmHg, and the protein reflection coefficient (σ) = 0.80. What is the Net Filtration Pressure (NFP) and direction of fluid movement?',
      options: [
        'NFP = +17 mmHg (Net Filtration out of capillary)',
        'NFP = +13 mmHg (Net Filtration out of capillary)',
        'NFP = −17 mmHg (Net Reabsorption into capillary)',
        'NFP = 0 mmHg (No net fluid movement)'
      ],
      correctIndex: 0,
      explanation: 'Using the Starling equation: NFP = (P_c − P_i) − σ·(π_c − π_i) = (34 − 1) − 0.80 × (25 − 5) = 33 − 0.80 × (20) = 33 − 16 = +17 mmHg. Because NFP is positive (+17 mmHg), fluid filters OUT of the capillary into the interstitium.',
      presetId: 'normal'
    },
    {
      id: 'star_q3',
      stem: 'As blood flows from a 500-μm muscular artery into a 15-μm arteriole and 8-μm capillary, how does the apparent viscosity (η) of blood change—known as the Fåhræus-Lindqvist effect—and why?',
      options: [
        'Apparent viscosity increases 10-fold because red blood cells clump together',
        'Apparent viscosity decreases because red blood cells stream single-file along the fast central axis, leaving a cell-free plasma lubrication layer along the endothelial wall',
        'Apparent viscosity remains strictly constant because blood is an ideal Newtonian fluid',
        'Apparent viscosity drops to zero because plasma evaporates in capillaries'
      ],
      correctIndex: 1,
      explanation: 'The Fåhræus-Lindqvist effect describes the counterintuitive drop in apparent blood viscosity in microvessels (<300 μm down to ~7 μm). Axial migration of deformable red blood cells creates a cell-free plasma sleeve near the vessel wall that lubricates flow and dramatically reduces microvascular resistance.',
      presetId: 'normal'
    }
  ],

  vascular_tree: [
    {
      id: 'tree_q1',
      stem: 'Across the entire systemic circulatory circuit from the ascending aorta to the vena cava, which vascular segment exhibits BOTH the largest collective pressure drop (ΔP) AND the highest proportion of Total Peripheral Resistance (TPR)?',
      options: [
        'Ascending Aorta and Large Elastic Arteries',
        'Systemic Arterioles',
        'Systemic Capillaries',
        'Inferior and Superior Vena Cava'
      ],
      correctIndex: 1,
      explanation: 'Arterioles are the primary resistance vessels of the systemic circulation (~60–70% of TPR). Although each individual capillary is narrower, billions of capillaries are arranged in parallel, making collective capillary resistance lower than collective arteriolar resistance. Consequently, the steepest drop in mean arterial pressure (~85 → 35 mmHg) occurs across the arterioles.',
      presetId: 'normal'
    },
    {
      id: 'tree_q2',
      stem: 'After red blood cells slowly traverse the systemic capillary network (~0.02–0.03 cm/s) and enter the venules, veins, and finally the vena cava returning to the right atrium, what happens to their linear flow velocity (v) and why?',
      options: [
        'Velocity continues to decrease all the way to 0 cm/s in the vena cava',
        'Velocity increases again (~5–15 cm/s in the vena cava) because total cross-sectional area decreases sharply from ~4,500 cm² in capillaries back down to ~18 cm² in the vena cava',
        'Velocity remains constant at 0.03 cm/s throughout the venous system',
        'Velocity exceeds aortic velocity because venous pressure is higher than arterial pressure'
      ],
      correctIndex: 1,
      explanation: 'By the Continuity Equation (v = Q / A_total), total blood flow Q (~5.2 L/min) is identical in the aorta, capillaries, and vena cava. Because the combined cross-sectional area narrows from ~4,500 cm² (capillaries) down to ~18 cm² (vena cava), blood velocity accelerates dramatically back up on the venous return side!',
      presetId: 'normal'
    }
  ]
};
