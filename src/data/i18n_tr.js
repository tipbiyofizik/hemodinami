/**
 * HemodynIQ v4.0 — Merkezi Türkçe/İngilizce UI Sözlüğü, 9 Biyofizik Modülü,
 * 41 Klinik Senaryo, 22 TUS/USMLE Vaka Sorusu ve Canlı Fizyolojik Yorum Üreteci
 */

export const UI_STRINGS = {
  tr: {
    medYearPill: 'Dönem 2 Fizyoloji & Biyofizik',
    formulaBtn: '📐 Formül Özeti',
    themeLight: '☀️ Aydınlık',
    themeDark: '🌙 Karanlık',
    sidebarHeading: '9 Biyofizik Modülü',
    tabSim: '🔬 Simülasyon',
    tabNotes: '📘 Klinik İpuçları',
    tabQuiz: (n) => `📝 Vaka Soruları (${n})`,
    visualizerHeader: 'Canlı Simülasyon',
    showChart: '📈 Grafiği Göster',
    hideChart: '📈 Grafiği Gizle',
    pauseBtn: '⏸ Duraklat',
    playBtn: '▶ Devam Et',
    stethOff: '🔊 Stetoskop',
    stethOn: '🔇 Sesi Kapat',
    parametersHeader: 'Parametreler',
    compareBtn: '⚖️ Bazal Farkı',
    resetBtn: '↺ Sıfırla',
    pearlsHeader: 'Yüksek Verimli Klinik & Fizyolojik Noktalar',
    quizzesHeader: 'Klinik Vaka Soruları (Dönem 2 Komite & TUS)',
    resetQuizBtn: 'İlerlemeyi Sıfırla',
    drawerTitle: '9 Biyofizik Yasası Formül Özeti',
    closeBtn: '✕ Kapat',
    geomCylinder: 'Silindirik Damar (σ = P·r / h)',
    geomSphere: 'Sol Ventrikül / Küre (σ = P·r / 2h)',
    scaleMacro: 'Büyük Damar (mm)',
    scaleMicro: 'Kapiller / Mikro (μm)',
    matchesBaseline: 'Normal bazal değerde',
    vsNormal: (sign, pct) => `Normale göre ${sign}%${pct}`,
    stepIndicator: (idx, total) => `Soru ${idx} / ${total}`,
    prevQuestion: '← Önceki',
    nextQuestion: 'Sonraki →',
    loadCaseBtn: '🔬 Simülatörde Göster',
    quizCorrect: '✓ Doğru Yanıt!',
    quizWrong: (letter) => `✗ Yanlış Yanıt (Doğru Seçenek: ${letter})`,
    quizScore: (c, a, total) => `Skor: ${c} / ${a} (${total} Vaka)`,
    lawBadge: (n) => `Modül ${n}`,
    // Practical Progress & Reporting Strings
    studentLoginBtn: '👤 Öğrenci Girişi',
    instructorPreviewPill: '🎓 Eğitmen Önizleme',
    reportBtn: '📊 Pratik Raporu',
    sidebarProgressLabel: 'Pratik İlerlemesi',
    studentModalBadge: 'Öğrenci Pratiği Oturumu',
    studentModalTitle: 'Pratiğe Başlamak İçin Bilgilerinizi Girin',
    studentModalDesc: 'Simülasyon boyunca gezdiğiniz modüller, denediğiniz senaryolar, aktif çalışma süreniz ve vaka soruları performansınız otomatik olarak kaydedilip pratik sonunda eğitmeninize raporlanacaktır.',
    lblStudentName: 'Ad Soyad *',
    lblStudentId: 'Öğrenci Numarası *',
    lblStudentGroup: 'Grup / Şube',
    lblStudentEmail: 'Öğrenci E-posta (İsteğe Bağlı)',
    skipStudentBtn: 'Eğitmen / Önizleme Modu',
    saveStudentBtn: 'Pratiğe Başla →',
    updateStudentBtn: 'Bilgileri Güncelle',
    reportModalTitle: 'Öğrenci Pratik İlerleme Raporu',
    editStudentBtn: '✏️ Öğrenci Bilgisi',
    reportModulesHeading: '9 Biyofizik Modülü İlerleme Dökümü',
    reportQuizSummary: (ans, total) => `📝 Vaka Soruları Detayı — İlk Deneme vs. Son Cevap (${ans}/${total} Yanıtlandı)`,
    reportReflectionLabel: 'Pratik Sonu Gözlem & Değerlendirme Notu (İsteğe Bağlı)',
    reportReflectionPlaceholder: 'Simülasyonda en dikkat çekici bulduğunuz biyofiziksel ilişkiyi veya klinik çıkarımınızı kısaca yazabilirsiniz...',
    reportSendHeading: '✉️ Raporu Doğrudan Eğitmene Gönder',
    lblInstructorEmail: 'Eğitmen E-posta Adresi',
    sendEmailBtn: '✉️ Raporu Eğitmene Gönder',
    sendingEmailBtn: '⏳ Gönderiliyor...',
    printReportBtn: '🖨️ PDF / Yazdır',
    copyReportBtn: '📋 Metni Kopyala',
    copiedReportBtn: '✓ Kopyalandı!',
    downloadJsonBtn: '💾 JSON İndir',
    mailtoFallbackBtn: '📧 Mail Uygulamasında Aç',
    newSessionBtn: '🔄 Yeni Öğrenci Oturumu',
    confirmNewSession: 'Mevcut öğrencinin tüm ilerleme verileri, süre kaydı ve vaka yanıtları sıfırlanacak. Yeni bir öğrenci oturumu başlatmak istiyor musunuz?',
    statusCompleted: 'Tamamlandı',
    statusInProgress: 'Devam Ediyor',
    statusNotStarted: 'Başlanmadı',
    channelGoogleAppsScriptReady: 'Google Apps Script Hazır (Şifresiz)',
    channelPowerAutomateReady: 'Power Automate Hazır (Şifresiz)',
    channelFormspreeReady: 'Formspree Hazır (Şifresiz)',
    channelLocalArchive: 'Web App / Form URL Bekleniyor',
    channelFallbackOnly: 'Web App / Form URL Bekleniyor',
    needStudentIdentity: 'Raporu göndermeden önce lütfen Ad-Soyad ve Öğrenci Numaranızı girin.',
    needInstructorEmail: 'Lütfen geçerli bir eğitmen e-posta adresi girin.',
    submitGasEmailAndSheetOk: (to, code) => `✓ Rapor doğrudan ${to} adresine e-posta olarak gönderildi ve Google E-Tabloya kaydedildi! Doğrulama Kodu: ${code}`,
    submitGasSheetOnlyOk: (code) => `✓ Raporunuz Google E-Tabloya başarıyla kaydedildi! (Günlük ücretsiz e-posta kotası dolduğu için kayıt doğrudan eğitmen tablosuna işlendi.) Doğrulama Kodu: ${code}`,
    submitPowerAutomateOk: (to, code) => `✓ Rapor Microsoft Power Automate üzerinden doğrudan ${to} adresine iletildi! Doğrulama Kodu: ${code}`,
    submitFormspreeOk: (to, code) => `✓ Rapor Formspree üzerinden doğrudan ${to || 'eğitmen'} adresine gönderildi! Doğrulama Kodu: ${code}`,
    submitArchivedNoEndpoint: (file, code) => `ℹ️ Rapor yerel yedek olarak kaydedildi (${file} · Kod: ${code}). Doğrudan e-posta için practicalConfig.js içine Google Apps Script (veya Formspree) URL'nizi yapıştırabilirsiniz; şimdilik alttaki "Mail Uygulamasında Aç" veya "PDF / Yazdır" butonlarını kullanabilirsiniz.`,
    submitNoBackendConfigured: (code) => `ℹ️ Google Apps Script veya Formspree bağlantısı henüz practicalConfig.js dosyasına eklenmemiş. Raporunuz hazır (Kod: ${code}); aşağıdaki "Mail Uygulamasında Aç", "PDF / Yazdır" veya "Metni Kopyala" butonlarını kullanabilirsiniz.`,
    submitErrorPrefix: '✗ Gönderim sırasında bir hata oluştu: '
  },
  en: {
    medYearPill: 'Year 2 Physiology & Biophysics',
    formulaBtn: '📐 Formula Sheet',
    themeLight: '☀️ Light',
    themeDark: '🌙 Dark',
    sidebarHeading: '9 Biophysical Modules',
    tabSim: '🔬 Simulation',
    tabNotes: '📘 Clinical Pearls',
    tabQuiz: (n) => `📝 Case Questions (${n})`,
    visualizerHeader: 'Live Simulation',
    showChart: '📈 Show Graph',
    hideChart: '📈 Hide Graph',
    pauseBtn: '⏸ Pause',
    playBtn: '▶ Resume',
    stethOff: '🔊 Stethoscope',
    stethOn: '🔇 Mute',
    parametersHeader: 'Parameters',
    compareBtn: '⚖️ Baseline Diff',
    resetBtn: '↺ Reset',
    pearlsHeader: 'High-Yield Clinical & Physiological Pearls',
    quizzesHeader: 'Clinical Case Questions (USMLE Step 1)',
    resetQuizBtn: 'Reset Progress',
    drawerTitle: '9 Biophysical Laws Formula Sheet',
    closeBtn: '✕ Close',
    geomCylinder: 'Cylindrical Vessel (σ = P·r / h)',
    geomSphere: 'Left Ventricle / Sphere (σ = P·r / 2h)',
    scaleMacro: 'Macro Vessel (mm)',
    scaleMicro: 'Capillary / Micro (μm)',
    matchesBaseline: 'At normal baseline',
    vsNormal: (sign, pct) => `${sign}${pct}% vs normal`,
    stepIndicator: (idx, total) => `Question ${idx} of ${total}`,
    prevQuestion: '← Prev',
    nextQuestion: 'Next →',
    loadCaseBtn: '🔬 View in Simulator',
    quizCorrect: '✓ Correct!',
    quizWrong: (letter) => `✗ Incorrect (Correct Answer: ${letter})`,
    quizScore: (c, a, total) => `Score: ${c} / ${a} (${total} Cases)`,
    lawBadge: (n) => `Module ${n}`,
    // Practical Progress & Reporting Strings
    studentLoginBtn: '👤 Student Sign-In',
    instructorPreviewPill: '🎓 Instructor Preview',
    reportBtn: '📊 Lab Report',
    sidebarProgressLabel: 'Lab Progress',
    studentModalBadge: 'Student Practical Session',
    studentModalTitle: 'Enter Your Details to Start the Lab',
    studentModalDesc: 'Your visited modules, explored clinical scenarios, active study time, and clinical case accuracy will be tracked automatically and compiled into a verified report for your instructor.',
    lblStudentName: 'Full Name *',
    lblStudentId: 'Student ID *',
    lblStudentGroup: 'Group / Section',
    lblStudentEmail: 'Student Email (Optional)',
    skipStudentBtn: 'Instructor / Preview Mode',
    saveStudentBtn: 'Start Lab →',
    updateStudentBtn: 'Update Details',
    reportModalTitle: 'Student Practical Progress Report',
    editStudentBtn: '✏️ Student Info',
    reportModulesHeading: '9 Biophysical Modules Breakdown',
    reportQuizSummary: (ans, total) => `📝 Clinical Case Details — 1st Attempt vs. Final (${ans}/${total} Answered)`,
    reportReflectionLabel: 'End-of-Lab Reflection & Clinical Takeaway (Optional)',
    reportReflectionPlaceholder: 'Briefly note the most striking biophysical relationship or clinical insight from this practical...',
    reportSendHeading: '✉️ Send Report Directly to Instructor',
    lblInstructorEmail: 'Instructor Email Address',
    sendEmailBtn: '✉️ Send Report to Instructor',
    sendingEmailBtn: '⏳ Sending...',
    printReportBtn: '🖨️ Print / PDF',
    copyReportBtn: '📋 Copy Text',
    copiedReportBtn: '✓ Copied!',
    downloadJsonBtn: '💾 Download JSON',
    mailtoFallbackBtn: '📧 Open in Mail App',
    newSessionBtn: '🔄 New Student Session',
    confirmNewSession: 'This will clear the current student progress, timer, and quiz answers to start a fresh session. Continue?',
    statusCompleted: 'Completed',
    statusInProgress: 'In Progress',
    statusNotStarted: 'Not Started',
    channelGoogleAppsScriptReady: 'Google Apps Script Ready (Passwordless)',
    channelPowerAutomateReady: 'Power Automate Ready (Passwordless)',
    channelFormspreeReady: 'Formspree Ready (Passwordless)',
    channelLocalArchive: 'Awaiting Web App / Form URL',
    channelFallbackOnly: 'Awaiting Web App / Form URL',
    needStudentIdentity: 'Please enter your Full Name and Student ID before sending the report.',
    needInstructorEmail: 'Please enter a valid instructor email address.',
    submitGasEmailAndSheetOk: (to, code) => `✓ Report emailed directly to ${to} and logged to Google Sheets! Verification Code: ${code}`,
    submitGasSheetOnlyOk: (code) => `✓ Report saved to instructor Google Sheet! (Daily email quota reached, so your score was safely logged to the sheet.) Verification Code: ${code}`,
    submitPowerAutomateOk: (to, code) => `✓ Report delivered via Microsoft Power Automate to ${to}! Verification Code: ${code}`,
    submitFormspreeOk: (to, code) => `✓ Report submitted via Formspree to ${to || 'instructor'}! Verification Code: ${code}`,
    submitArchivedNoEndpoint: (file, code) => `ℹ️ Report backed up locally (${file} · Code: ${code}). Add your Google Apps Script (or Formspree) URL in practicalConfig.js for direct email delivery, or use "Open in Mail App" / "Print / PDF" below.`,
    submitNoBackendConfigured: (code) => `ℹ️ No Google Apps Script or Formspree URL is configured in practicalConfig.js yet. Your verified report (${code}) is ready—use "Open in Mail App", "Print / PDF", or "Copy Text" below.`,
    submitErrorPrefix: '✗ Delivery failed: '
  }
};

/**
 * Dynamically generates a crisp 1-sentence physiological interpretation whenever the student
 * manually moves sliders (so the clinical banner NEVER displays stale preset text!).
 */
export function generateLiveInsight(moduleId, s, b, lang = 'tr') {
  const tr = lang === 'tr';
  switch (moduleId) {
    case 'poiseuille': {
      const warn = s.isTurbulentWarning
        ? (tr
          ? ` ⚠️ Dikkat: Re = ${s.reNumber} (>2000) ile türbülans başladı; Poiseuille yasası yalnızca laminer akımda tam geçerlidir!`
          : ` ⚠️ Alert: Re = ${s.reNumber} (>2000) indicates turbulence; Poiseuille strictly requires laminar flow!`)
        : '';
      return tr
        ? `Özel ayar: r = ${s.radiusMm.toFixed(2)} mm için direnç normalin ${s.relativeResistance.toFixed(2)} katı, akım ${s.flowMlMin.toFixed(0)} mL/dk (Re = ${s.reNumber}).${warn}`
        : `Custom: At r = ${s.radiusMm.toFixed(2)} mm, resistance is ${s.relativeResistance.toFixed(2)}× normal and flow is ${s.flowMlMin.toFixed(0)} mL/min (Re = ${s.reNumber}).${warn}`;
    }
    case 'bernoulli': {
      if (s.isStenosis) {
        return tr
          ? `Özel stenoz: Jet hızı ${s.v2CmS.toFixed(0)} cm/sn’ye çıktı; Venturi basıncı P₂ = ${s.p2MmHg.toFixed(0)} mmHg ve darlık sonrası kalıcı basınç kaybı ${s.expansionLossMmHg.toFixed(0)} mmHg.`
          : `Custom stenosis: Jet accelerates to ${s.v2CmS.toFixed(0)} cm/s; Venturi throat P₂ = ${s.p2MmHg.toFixed(0)} mmHg with ${s.expansionLossMmHg.toFixed(0)} mmHg permanent post-stenotic head loss.`;
      }
      if (s.isAneurysm) {
        return tr
          ? `Özel anevrizma: Genişleyen kesede hız ${s.v2CmS.toFixed(0)} cm/sn’ye yavaşladı; kinetik enerji yanal basınca (P₂ = ${s.p2MmHg.toFixed(1)} mmHg) dönüştü.`
          : `Custom aneurysm: Flow slows to ${s.v2CmS.toFixed(0)} cm/s inside the sac, converting kinetic energy back into static lateral pressure P₂ = ${s.p2MmHg.toFixed(1)} mmHg.`;
      }
      return tr
        ? `Sabit çaplı damar (r₁ = r₂ = ${s.r1Mm.toFixed(1)} mm): Hız (${s.v1CmS.toFixed(0)} cm/sn) ve yanal basınç (${s.p1MmHg} mmHg) sabit kalıyor.`
        : `Uniform conduit (r₁ = r₂ = ${s.r1Mm.toFixed(1)} mm): Velocity (${s.v1CmS.toFixed(0)} cm/s) and lateral pressure (${s.p1MmHg} mmHg) stay constant.`;
    }
    case 'reynolds':
      return tr
        ? `Özel ayar: Re = ${s.reEffective} (${s.regime}) — ${s.clinicalSound}.`
        : `Custom: Re = ${s.reEffective} (${s.regime}) — ${s.clinicalSound}.`;
    case 'laplace':
      return tr
        ? `Özel ayar (${s.scaleMode === 'micro' ? 'Mikro μm' : 'Makro mm'}): Duvar gerilimi T = ${s.wallTensionNm < 1 ? s.wallTensionNm.toFixed(3) : s.wallTensionNm.toFixed(1)} N/m, duvar stresi σ = ${s.wallStressKPa.toFixed(1)} kPa — ${s.riskStatus}.`
        : `Custom (${s.scaleMode === 'micro' ? 'Micro μm' : 'Macro mm'}): Wall tension T = ${s.wallTensionNm < 1 ? s.wallTensionNm.toFixed(3) : s.wallTensionNm.toFixed(1)} N/m, stress σ = ${s.wallStressKPa.toFixed(1)} kPa — ${s.riskStatus}.`;
    case 'pascal':
      return tr
        ? `Postür ${s.tiltAngleDeg}°: Beyin arter basıncı ${s.pArtBrain.toFixed(0)} mmHg, ayak bileği venöz basıncı ${s.pVenFoot.toFixed(0)} mmHg. Manşon (${s.cuffPressureMmHg} mmHg): ${s.brachialFlowState}.`
        : `Tilt ${s.tiltAngleDeg}°: Brain arterial P = ${s.pArtBrain.toFixed(0)} mmHg, ankle venous P = ${s.pVenFoot.toFixed(0)} mmHg. Cuff (${s.cuffPressureMmHg} mmHg): ${s.brachialFlowState}.`;
    case 'windkessel':
      return tr
        ? `RK4 Çözümü: Kan basıncı ${s.sbpMmHg.toFixed(0)}/${s.dbpMmHg.toFixed(0)} mmHg (Nabız Basıncı ${s.pulsePressureMmHg.toFixed(0)} mmHg, OAB ${s.mapMmHg.toFixed(0)} mmHg, τ = ${s.tauSec.toFixed(2)} sn).`
        : `RK4 Solution: BP ${s.sbpMmHg.toFixed(0)}/${s.dbpMmHg.toFixed(0)} mmHg (Pulse P ${s.pulsePressureMmHg.toFixed(0)} mmHg, MAP ${s.mapMmHg.toFixed(0)} mmHg, τ = ${s.tauSec.toFixed(2)} s).`;
    case 'parallel':
      return tr
        ? `Paralel devre: Toplam direnç TPR = ${s.tprParallel.toFixed(1)} PRU (en düşük organ ${s.minSingleOrganR} PRU’dan küçük) ve toplam Kalp Debisi = ${s.totalCardiacOutputLMin.toFixed(2)} L/dk.`
        : `Parallel circuit: TPR = ${s.tprParallel.toFixed(1)} PRU (below lowest organ ${s.minSingleOrganR} PRU), total Cardiac Output = ${s.totalCardiacOutputLMin.toFixed(2)} L/min.`;
    case 'starling':
      return tr
        ? `Net filtrasyon debisi Jv = ${s.jvNetMlMin >= 0 ? '+' : ''}${s.jvNetMlMin} mL/dk (Kf = ${s.kfMlMinMmHg}×, lenfatik kapasite ${s.lymphMaxClearanceMlMin.toFixed(1)} mL/dk) — ${s.starlingState}.`
        : `Net filtration Jv = ${s.jvNetMlMin >= 0 ? '+' : ''}${s.jvNetMlMin} mL/min (Kf = ${s.kfMlMinMmHg}×, lymph capacity ${s.lymphMaxClearanceMlMin.toFixed(1)} mL/min) — ${s.starlingState}.`;
    case 'vascular_tree':
      return tr
        ? `Sistemik profil: Aort OAB ${s.mapAorta} mmHg (hız ${s.aortaVelocityCmS} cm/sn) → arteriyollerde ${s.arteriolarPressureDropMmHg} mmHg basınç düşüşü → kapiller hız ${s.capillaryVelocityCmS} cm/sn.`
        : `Systemic profile: Aortic MAP ${s.mapAorta} mmHg (v = ${s.aortaVelocityCmS} cm/s) → ${s.arteriolarPressureDropMmHg} mmHg drop across arterioles → capillary v = ${s.capillaryVelocityCmS} cm/s.`;
    default:
      return '';
  }
}

export const MODULES_CONFIG_TR = [
  {
    id: 'poiseuille',
    number: 1,
    shortTitle: 'Hagen-Poiseuille',
    title: 'Hagen-Poiseuille Yasası ve Vasküler Direnç',
    subtitle: 'Arteriyol yarıçapının (r⁴) kan akımı ve damar direnci üzerindeki belirleyici gücü',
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
      { key: 'radiusMm', label: 'Damar İç Yarıçapı (r)', unit: 'mm', min: 0.5, max: 2.5, step: 0.05, hint: '4. kuvvet etkisi: yarıçapın yarıya inmesi direnci 16 kat artırır!' },
      { key: 'deltaPMmHg', label: 'Basınç Farkı (ΔP = P₁ − P₂)', unit: 'mmHg', min: 1.0, max: 25.0, step: 0.5, hint: 'Laminer akımda kan akımı Q ile doğru orantılıdır.' },
      { key: 'hematocrit', label: 'Hematokrit (Viskozite η)', unit: '%', min: 15, max: 70, step: 1, hint: 'Normal Hct ~%45 (η ≈ 3.5 cP). Polisitemi artırır, anemi düşürür.' },
      { key: 'lengthCm', label: 'Damar Uzunluğu (L)', unit: 'cm', min: 4, max: 25, step: 1, hint: 'Direnç uzunlukla doğrusal artar.' }
    ],
    presets: [
      {
        id: 'normal',
        name: 'Normal Küçük Arter',
        badge: 'Bazal',
        params: { radiusMm: 1.5, deltaPMmHg: 5.0, hematocrit: 45, lengthCm: 10 },
        clinicalNote: 'Fizyolojik kalibre musküler arter (r = 1.5 mm, ΔP = 5 mmHg → Q ≈ 227 mL/dk, Re ≈ 487). Düzenli parabolik laminer akım.'
      },
      {
        id: 'vasoconstriction',
        name: 'Sempatik α₁ Vazokonstriksiyon',
        badge: 'Fizyoloji',
        params: { radiusMm: 1.2, deltaPMmHg: 5.0, hematocrit: 45, lengthCm: 10 },
        clinicalNote: 'Yarıçaptaki yalnızca %20 daralma (1.5 → 1.2 mm) direnci 2.44 kat artırır ve kan akımını %59 azaltır!'
      },
      {
        id: 'atherosclerosis',
        name: '%50 Aterosklerotik Daralma',
        badge: 'Patoloji',
        params: { radiusMm: 0.75, deltaPMmHg: 5.0, hematocrit: 45, lengthCm: 10 },
        clinicalNote: 'Yarıçap yarıya indiğinde (1.5 → 0.75 mm) direnç 2⁴ = 16 kat artar ve akım normalin %6.25’ine düşer.'
      },
      {
        id: 'polycythemia',
        name: 'Polisitemia Vera (Hct %65)',
        badge: 'Hematoloji',
        params: { radiusMm: 1.5, deltaPMmHg: 5.0, hematocrit: 65, lengthCm: 10 },
        clinicalNote: 'Yüksek hematokrit kan viskozitesini artırır (η > 5.6 cP), mikrodolaşımı yavaşlatır ve tromboz riskini yükseltir.'
      },
      {
        id: 'anemia',
        name: 'Ağır Anemi (Hct %20)',
        badge: 'Hematoloji',
        params: { radiusMm: 1.5, deltaPMmHg: 5.0, hematocrit: 20, lengthCm: 10 },
        clinicalNote: 'Düşük hematokrit viskoziteyi azaltır (η ≈ 1.9 cP), direnci düşürür ve akım hızını artırarak Reynolds sayısını yükseltir.'
      }
    ],
    pearls: [
      'Arteriyoller ("dolaşımın muslukları") düz kasları sayesinde yarıçapı (r) aktif değiştirebildikleri için Toplam Periferik Direncin ~%60–70’ini oluşturur.',
      'Parabolik Laminer Profil: Endotel duvarında hız sıfırdır (kaymama koşulu), merkez eksende maksimumdur (v_maks = 2 × v_ort).',
      'Geçerlilik Sınırı: Hagen-Poiseuille yasası yalnızca laminer akımda geçerlidir. Reynolds sayısı 2.000’i aştığında türbülans enerji kaybettirir ve gerçek akım Poiseuille tahmininin altına düşer!'
    ],
    chartConfig: {
      title: 'Kan Akımı Q (mL/dk) vs. Damar Yarıçapı r (mm) — Dördüncü Kuvvet Eğrisi',
      xLabel: 'Damar Yarıçapı r (mm)',
      yLabel: 'Akım Q (mL/dk)',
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
    shortTitle: 'Süreklilik & Bernoulli',
    title: 'Süreklilik Denklemi ve Bernoulli Prensibi',
    subtitle: 'Stenozda Venturi jeti, darlık sonrası viskoz basınç kaybı ve anevrizmada yanal basınç artışı',
    equationHtml: `
      <div class="eq-box">
        <div class="eq-main">
          <span class="eq-var" data-var="proximalRadiusMm">A₁</span>·<span class="eq-var highlight-flow" data-var="flowRateLMin">v₁</span> = <span class="eq-var" data-var="throatRadiusMm">A₂</span>·<span class="eq-var highlight-flow">v₂</span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <span class="eq-var highlight-pressure" data-var="inletPressureMmHg">P</span> + ½ρ<span class="eq-var highlight-flow" data-var="flowRateLMin">v²</span> = <span class="eq-const">sabit</span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <span class="eq-var highlight-res">ΔP<sub>eko</sub></span> ≈ 4·<span class="eq-var highlight-flow">v<sub>jet</sub>²</span>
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
      { key: 'proximalRadiusMm', label: 'Proksimal Yarıçap (r₁)', unit: 'mm', min: 2.5, max: 6.0, step: 0.1, hint: 'Lezyon öncesi referans damar yarıçapı.' },
      { key: 'throatRadiusMm', label: 'Lezyon / Kese Yarıçapı (r₂)', unit: 'mm', min: 1.4, max: 8.5, step: 0.1, hint: 'r₂ < r₁ Stenoz (Venturi jeti); r₂ > r₁ Anevrizma.' },
      { key: 'flowRateLMin', label: 'Hacimsel Debi (Q)', unit: 'L/dk', min: 0.8, max: 5.0, step: 0.2, hint: 'Süreklilik yasası gereği Q = A₁v₁ = A₂v₂ sabittir.' },
      { key: 'inletPressureMmHg', label: 'Proksimal Basınç (P₁)', unit: 'mmHg', min: 60, max: 160, step: 5, hint: 'Segmente giren statik arteriyel basınç.' }
    ],
    presets: [
      {
        id: 'normal',
        name: 'Sağlıklı Sabit Çaplı Arter',
        badge: 'Bazal',
        params: { proximalRadiusMm: 4.0, throatRadiusMm: 4.0, inletPressureMmHg: 100, flowRateLMin: 2.4 },
        clinicalNote: 'Sabit kesit alanında akım hızı ve yanal basınç değişmez; post-stenotik enerji kaybı sıfırdır.'
      },
      {
        id: 'stenosis',
        name: 'Ciddi Stenoz (Venturi Jeti)',
        badge: 'Patoloji',
        params: { proximalRadiusMm: 4.0, throatRadiusMm: 1.7, inletPressureMmHg: 110, flowRateLMin: 3.0 },
        clinicalNote: 'Darlık jeti >5 kat hızlandırır, boğazdaki yanal basıncı (P₂) düşürür ve darlık sonrası kalıcı türbülan enerji kaybı (distal hipotansiyon) yaratır!'
      },
      {
        id: 'aneurysm',
        name: 'Fuziform Anevrizma (r₂ > r₁)',
        badge: 'Patoloji',
        params: { proximalRadiusMm: 4.0, throatRadiusMm: 7.5, inletPressureMmHg: 115, flowRateLMin: 3.2 },
        clinicalNote: 'Geniş kesede hız v₂ yavaşlar; azalan kinetik enerji yanal statik basınca (P₂) dönüşerek zayıf duvarı dışa iter.'
      },
      {
        id: 'plaque_rupture',
        name: 'Hassas Koroner Plak',
        badge: 'Kardiyoloji',
        params: { proximalRadiusMm: 3.0, throatRadiusMm: 1.4, inletPressureMmHg: 100, flowRateLMin: 1.8 },
        clinicalNote: 'İnce fibröz kapsül üzerindeki Venturi basınç düşüşü ve yüksek kayma gerilimi plak rüptürü ve akut tromboza zemin hazırlar.'
      }
    ],
    pearls: [
      'Gerçek vs. İdeal Bernoulli: İdeal sürtünmesiz boruda basınç darlıktan sonra tamamen eski haline döner. Gerçek damarda ise darlık sonrası türbülan girdaplar enerjiyi ısıya çevirdiği için distal basınç kalıcı olarak düşük kalır (organ iskemisinin sebebi!).',
      'Klinik Ekokardiyografide Basitleştirilmiş Bernoulli Denklemi: ΔP (mmHg) ≈ 4 × v_jet² (m/sn). 4 m/sn pik jet hızı = 64 mmHg (ciddi aort darlığı).',
      'Sistemik Süreklilik: Milyarlarca paralel kapillerin toplam kesit alanı aorttan ~1.000 kat büyüktür; böylece eritrosit hızı ~0.03 cm/sn’ye düşer (Bkz. 9. Modül!).'
    ],
    chartConfig: {
      title: 'Eksenel Basınç (Gerçek vs. İdeal, Sol Eksen) ve Hız (Sağ Eksen)',
      xLabel: 'Damar Boyunca Konum (%)',
      yLabel: 'Basınç (mmHg)',
      xKey: 'x',
      yKey: 'pressureMmHg',
      idealYKey: 'idealPressureMmHg',
      secondaryYKey: 'velocityCmS',
      secondaryYLabel: 'Hız (cm/sn)',
      dualYAxis: true,
      color: '#f43f5e'
    }
  },
  {
    id: 'reynolds',
    number: 3,
    shortTitle: 'Reynolds Sayısı',
    title: 'Reynolds Sayısı: Laminer ve Türbülan Akım',
    subtitle: 'Sessiz düzenli kan akımının üfürüm ve bruit yaratan kaotik girdaplara dönüşümü',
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
      { key: 'velocityCmS', label: 'Kan Akım Hızı (v)', unit: 'cm/sn', min: 10, max: 120, step: 2, hint: 'Egzersiz, gebelik ve hipertiroidide hız artışı Re’yi yükseltir.' },
      { key: 'diameterMm', label: 'Damar İç Çapı (D)', unit: 'mm', min: 3, max: 25, step: 1, hint: 'Büyük arterlerde (aort, karotis) Re arteriyollerden çok yüksektir.' },
      { key: 'hematocrit', label: 'Hematokrit (Viskozite η)', unit: '%', min: 15, max: 65, step: 1, hint: 'Viskozite η paydadadır: anemi Re sayısını yükseltir!' },
      { key: 'stenosisPct', label: 'Fokal Darlık Oranı (%)', unit: '%', min: 0, max: 75, step: 5, hint: 'Yüksek hızlı jet ve darlık sonrası girdaplar yaratır.' }
    ],
    presets: [
      {
        id: 'normal',
        name: 'İstirahat Arteri (Laminer)',
        badge: 'Bazal',
        params: { velocityCmS: 35, diameterMm: 10, hematocrit: 45, stenosisPct: 0 },
        clinicalNote: 'Re ≈ 1.060 (< 2.000). Düzenli laminer akım; stetoskopla yalnızca temiz S1–S2 duyulur.'
      },
      {
        id: 'anemia_murmur',
        name: 'Ağır Anemi Akım Üfürümü',
        badge: 'TUS Klasiği',
        params: { velocityCmS: 68, diameterMm: 14, hematocrit: 18, stenosisPct: 0 },
        clinicalNote: 'Düşük viskozite (Hct %18 → η ↓) + kompansatuvar yüksek hız (v ↑) Re > 3.000 yapar. 🔊 Stetoskop butonuna basıp sistolik üfürümü dinleyin!'
      },
      {
        id: 'carotid_bruit',
        name: '%65 Karotis Darlığı (Bruit)',
        badge: 'Patoloji',
        params: { velocityCmS: 40, diameterMm: 8, hematocrit: 45, stenosisPct: 65 },
        clinicalNote: 'Darlıktan fışkıran jet distalde girdaplar yaratır (Re > 3.500) ve boyunda karotis üfürümü (bruit) olarak duyulur.'
      },
      {
        id: 'aortic_root',
        name: 'Çıkan Aort Pik Sistol',
        badge: 'Fizyoloji',
        params: { velocityCmS: 75, diameterMm: 22, hematocrit: 45, stenosisPct: 0 },
        clinicalNote: 'Geniş çap (2.2 cm) ve yüksek sistolik ejeksiyon hızı nedeniyle sağlıklı bireylerde bile pik sistolde geçiş eşiğine yaklaşılır.'
      }
    ],
    pearls: [
      'Laminer akım sessizdir; Türbülan girdaplar damar duvarlarını titreştirerek kalp üfürümleri, karotis bruit, palpabl trill ve Korotkoff seslerini üretir.',
      'Türbülan akımda mekanik enerji ısıya ve sese harcandığından aynı debiyi sürdürmek daha yüksek itici basınç (ΔP) ve miyokard işi gerektirir.',
      'Dallanma noktalarındaki bozulmuş kayma gerilimi (karotis bifurkasyonu, abdominal aort) endotel hasarı yaratarak aterosklerozu tam bu bölgelere yerleştirir.'
    ],
    chartConfig: {
      title: 'Efektif Reynolds Sayısı (Re) vs. Akım Hızı (cm/sn)',
      xLabel: 'Giriş Akım Hızı v (cm/sn)',
      yLabel: 'Reynolds Sayısı (Re)',
      xKey: 'x',
      yKey: 'reynolds',
      operatingXKey: 'velocityCmS',
      operatingYKey: 'reEffective',
      thresholdLine: 2000,
      thresholdLabel: 'Türbülans Eşiği (Re = 2000)',
      color: '#f59e0b'
    }
  },
  {
    id: 'laplace',
    number: 4,
    shortTitle: 'Laplace Yasası',
    title: 'Laplace Yasası: Duvar Gerilimi, Anevrizmalar ve Hipertrofi',
    subtitle: 'Basınç (P), yarıçap (r) ve duvar kalınlığının (h) aort rüptürü, ventrikül ard yükü ve kapillerleri belirlemesi',
    equationHtml: `
      <div class="eq-box">
        <div class="eq-main">
          <span class="eq-var highlight-res">σ<sub>sil</sub></span> =
          <span class="eq-frac">
            <span class="eq-num"><span class="eq-var highlight-pressure" data-var="pressureMmHg">P</span> · <span class="eq-var highlight-radius" data-var="radiusMm">r</span></span>
            <span class="eq-den"><span class="eq-var highlight-visc" data-var="thicknessMm">h</span></span>
          </span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <span class="eq-var highlight-res">σ<sub>SV</sub></span> =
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
      { key: 'pressureMmHg', label: 'Transmural Basınç (P)', unit: 'mmHg', min: 15, max: 220, step: 5, hint: 'Damar veya ventrikül duvarını dışa iten basınç.' },
      { key: 'radiusMm', label: 'Lümen İç Yarıçapı (r)', unit: 'mm', microUnit: 'μm', min: 2, max: 38, step: 1, hint: 'Çap D = 2r (Kapiller modunda birim μm’dir; gerçek kapiller r ≈ 4 μm).' },
      { key: 'thicknessMm', label: 'Duvar Kalınlığı (h)', unit: 'mm', microUnit: 'μm', min: 0.4, max: 16.0, step: 0.2, hint: 'Kalınlaşmış duvar (hipertrofi) gerilimi dağıtarak duvar stresini düşürür.' }
    ],
    presets: [
      {
        id: 'normal_aorta',
        name: 'Normal Abdominal Aort',
        badge: 'Bazal',
        params: { geometry: 'cylinder', scaleMode: 'macro', pressureMmHg: 100, radiusMm: 10, thicknessMm: 2.0 },
        clinicalNote: 'Normal infrarenal aort (Çap = 2.0 cm, h = 2.0 mm): Duvar gerilimi T ≈ 133 N/m, güvenli stres σ ≈ 67 kPa.'
      },
      {
        id: 'aaa_rupture',
        name: 'AAA > 5.5 cm (Rüptür Riski)',
        badge: 'Cerrahi',
        params: { geometry: 'cylinder', scaleMode: 'macro', pressureMmHg: 135, radiusMm: 29, thicknessMm: 1.2 },
        clinicalNote: 'Çap 5.8 cm’ye çıkıp duvar inceldiğinde (h = 1.2 mm) stres >%400 artar — ≥5.5 cm elektif cerrahi sınırının biyofiziksel nedeni!'
      },
      {
        id: 'concentric_lvh',
        name: 'Konsantrik SV Hipertrofisi',
        badge: 'Kardiyoloji',
        params: { geometry: 'sphere', scaleMode: 'macro', pressureMmHg: 190, radiusMm: 22, thicknessMm: 14.0 },
        clinicalNote: 'Aort darlığı / hipertansiyonda duvar kalınlığı (h = 14 mm) artarak sistolik duvar stresini (ard yükü) normale çeker.'
      },
      {
        id: 'dilated_cm',
        name: 'Dilate Kardiyomiyopati',
        badge: 'Kardiyoloji',
        params: { geometry: 'sphere', scaleMode: 'macro', pressureMmHg: 120, radiusMm: 36, thicknessMm: 7.0 },
        clinicalNote: 'Genişlemiş boşluk (büyük r) ve ince duvar (küçük h), normal kan basıncında bile çok yüksek ard yük ve miyokard O₂ tüketimi yaratır.'
      },
      {
        id: 'capillary_paradox',
        name: 'Kapiller Paradoksu (Gerçek 4 μm)',
        badge: 'Mikro Ölçek',
        params: { geometry: 'cylinder', scaleMode: 'micro', pressureMmHg: 30, radiusMm: 4, thicknessMm: 1.0 },
        clinicalNote: 'Gerçek mikro ölçek! r = 4 μm (0.004 mm) ve h = 1 μm ile kapiller duvar gerilimi yalnızca 0.016 N/m’dir — aorttan >8.000 kat küçük!'
      }
    ],
    pearls: [
      'Gerçek Kapiller Paradoksu: Tek katlı endotel duvarı (1 μm) 30 mmHg basınca yırtılmadan dayanır; çünkü T = P·r yarıçapla orantılıdır ve 4 μm’lik kapillerin gerilimi aorttan ~8.000 kat düşüktür!',
      'AAA Rüptür Kısır Döngüsü: Anevrizma genişledikçe hem r büyür hem duvar h incelir; σ = P·r / h tansiyon yükselmese bile hızla kritik eşiği aşar.',
      'Ventriküler Ard Yük (Afterload) = Sol Ventrikül Sistolik Duvar Stresi σ = P·r / (2h). Diüretik ve vazodilatörler r’yi küçülterek ard yükü düşürür.'
    ],
    chartConfig: {
      title: 'Duvar Stresi σ (kPa) vs. Lümen İç Yarıçapı r',
      xLabel: 'İç Yarıçap r (mm veya μm)',
      yLabel: 'Duvar Stresi σ (kPa)',
      xKey: 'x',
      yKey: 'stressKPa',
      operatingXKey: 'radiusMm',
      operatingYKey: 'wallStressKPa',
      thresholdLine: 280,
      thresholdLabel: 'Kritik Rüptür / Yetmezlik Sınırı (280 kPa)',
      color: '#ec4899'
    }
  },
  {
    id: 'pascal',
    number: 5,
    shortTitle: 'Pascal & Hidrostatik',
    title: 'Pascal Prensibi ve Yerçekimsel Hidrostatik Basınç',
    subtitle: 'Postür değişimleri (P = P₀ + ρgh), venöz göllenme ve tansiyon manşonunda brakiyal arter sıkışması',
    hasStethoscope: true,
    equationHtml: `
      <div class="eq-box">
        <div class="eq-main">
          <span class="eq-var highlight-pressure">P(h)</span> = <span class="eq-var" data-var="mapHeartMmHg">P<sub>kalp</sub></span> + <span class="eq-var highlight-visc" data-var="tiltAngleDeg">ρ·g·h·sin(θ)</span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <span class="eq-var highlight-res" data-var="cuffPressureMmHg">ΔP<sub>manşon</sub></span> = sabit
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
      { key: 'tiltAngleDeg', label: 'Vücut Postür Açısı (θ)', unit: '°', min: 0, max: 90, step: 5, hint: '0° = Supin (sırtüstü); 90° = Dik Ayakta Duruş.' },
      { key: 'mapHeartMmHg', label: 'Kalp Seviyesi OAB (P_kalp)', unit: 'mmHg', min: 55, max: 135, step: 5, hint: 'Flebostatik eksen (sağ atriyum) ortalama arter basıncı.' },
      { key: 'valveCompetence', label: 'Venöz Kapak & Kas Pompası', unit: '%', min: 0, max: 100, step: 5, hint: 'Sağlam kapaklar ve yürüyüş dikey hidrostatik sütunu böler.' },
      { key: 'cuffPressureMmHg', label: 'Pascal Tansiyon Manşonu', unit: 'mmHg', min: 0, max: 160, step: 5, hint: 'Brakiyal arterin sıkışmasını izleyin ve DKB–SKB arasında 🔊 Stetoskop ile Korotkoff vurularını dinleyin!' }
    ],
    presets: [
      {
        id: 'supine',
        name: 'Supin Pozisyon (0°)',
        badge: 'Bazal',
        params: { tiltAngleDeg: 0, mapHeartMmHg: 95, cvpHeartMmHg: 5, valveCompetence: 90, cuffPressureMmHg: 0 },
        clinicalNote: 'Sırtüstü yatışta yerçekimi sütunu sıfırlanır; baş, kalp ve ayaklarda damar basınçları eşittir.'
      },
      {
        id: 'standing_active',
        name: 'Ayakta + Kas Pompası',
        badge: 'Fizyoloji',
        params: { tiltAngleDeg: 90, mapHeartMmHg: 95, cvpHeartMmHg: 5, valveCompetence: 90, cuffPressureMmHg: 0 },
        clinicalNote: 'Ayakta durmak ayak bileğine +90 mmHg hidrostatik basınç ekler; aktif kas pompası venöz basıncı ~30 mmHg’de tutar.'
      },
      {
        id: 'varicose_pooling',
        name: 'Variköz Venler / Göllenme',
        badge: 'Patoloji',
        params: { tiltAngleDeg: 90, mapHeartMmHg: 90, cvpHeartMmHg: 5, valveCompetence: 0, cuffPressureMmHg: 0 },
        clinicalNote: 'Kesintisiz hidrostatik sütun ayak venöz basıncını ~95 mmHg’ye çıkarır → ~500 mL venöz göllenme ve ödem!'
      },
      {
        id: 'orthostatic',
        name: 'Ortostatik Hipotansiyon',
        badge: 'Klinik',
        params: { tiltAngleDeg: 90, mapHeartMmHg: 65, cvpHeartMmHg: 3, valveCompetence: 15, cuffPressureMmHg: 0 },
        clinicalNote: 'Kalp OAB 65 mmHg iken beyne −30 mmHg hidrostatik düşüş eklenince serebral basınç ~35 mmHg’ye iner → senkop!'
      },
      {
        id: 'pascal_cuff',
        name: 'Tansiyon Manşonu: Korotkoff',
        badge: 'Muayene',
        params: { tiltAngleDeg: 45, mapHeartMmHg: 95, cvpHeartMmHg: 5, valveCompetence: 85, cuffPressureMmHg: 105 },
        clinicalNote: 'Pascal Yasası ile 105 mmHg manşon basıncı brakiyal artere eşit iletilir (DKB 80 ≤ 105 ≤ SKB 120). 🔊 Stetoskop’u açıp Korotkoff seslerini dinleyin!'
      }
    ],
    pearls: [
      'Neden Venlerde Göllenme Olur: ρgh (+90 mmHg) hem arterlere hem venlere eşit eklenir; ancak venlerin kompliyansı 24 kat yüksek olduğu için bacak venleri şişer ve ~500 mL kan tutar.',
      'Kardiyak Tamponadda Pascal Prensibi: Kapalı perikard kesesindeki sıvı basıncı dört kalp boşluğuna her yönden eşit iletilir ve diyastolik basınçları eşitler.',
      'Tansiyon Ölçüm Hatası: Kolu kalp seviyesinin 25 cm aşağısında tutmak hidrostatik sütun nedeniyle tansiyonu ~+19 mmHg yapay yüksek ölçtürür.'
    ],
    chartConfig: {
      title: 'Beyinden (−40 cm) Ayaklara (+120 cm) Arteriyel ve Venöz Basınç',
      xLabel: 'Kalbe Göre Dikey Mesafe (cm, + kalp altı)',
      yLabel: 'Arteriyel Basınç (mmHg)',
      xKey: 'x',
      yKey: 'arterialMmHg',
      secondaryYKey: 'venousMmHg',
      secondaryYLabel: 'Venöz Basınç (mmHg)',
      dualYAxis: false,
      color: '#10b981'
    }
  },
  {
    id: 'windkessel',
    number: 6,
    shortTitle: 'Windkessel & Kompliyans',
    title: 'Windkessel Etkisi ve Arteriyel Kompliyans',
    subtitle: '3-Elemanlı gerçek RK4 diferansiyel çözücüsü ile elastik geri yaylanma, yaşlanma ve aort yetmezliği',
    autoShowChart: true,
    hasStethoscope: true,
    equationHtml: `
      <div class="eq-box">
        <div class="eq-main">
          <span class="eq-var highlight-visc" data-var="complianceMlMmHg">C</span>·<span class="eq-frac"><span class="eq-num">dP</span><span class="eq-den">dt</span></span> +
          <span class="eq-frac"><span class="eq-num">P</span><span class="eq-den"><span class="eq-var highlight-res" data-var="svrMmHgMinL">R</span></span></span> =
          <span class="eq-var highlight-flow" data-var="strokeVolumeMl">Q<sub>SV</sub>(t)</span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <span class="eq-var highlight-pressure">NB</span> ≈ <span class="eq-frac"><span class="eq-num" data-var="strokeVolumeMl">SV</span><span class="eq-den" data-var="complianceMlMmHg">C</span></span>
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
      { key: 'complianceMlMmHg', label: 'Aort Kompliyansı (C)', unit: 'mL/mmHg', min: 0.5, max: 3.0, step: 0.1, hint: 'Büyük arter esnekliği; yaşlanma ve arteriyosklerozda belirgin düşer.' },
      { key: 'strokeVolumeMl', label: 'Atım Hacmi (SV)', unit: 'mL', min: 40, max: 135, step: 5, hint: 'Yüksek SV doğrudan Nabız Basıncını genişletir.' },
      { key: 'heartRateBpm', label: 'Kalp Hızı (KH)', unit: 'atım/dk', min: 45, max: 130, step: 5, hint: 'Kardiyak siklus süresini ve diyastolik boşalma zamanını belirler.' },
      { key: 'svrMmHgMinL', label: 'Periferik Direnç (TPR)', unit: 'PRU', min: 8.0, max: 30.0, step: 1.0, hint: 'OAB ve diyastolik zaman sabiti τ = R·C’yi yönetir.' },
      { key: 'regurgFractionPct', label: 'Aort Kapağı Yetmezliği', unit: '%', min: 0, max: 45, step: 5, hint: 'Diyastolde sol ventriküle geri kaçış DKB’yi düşürür ve dikrotik çentiği siler!' }
    ],
    presets: [
      {
        id: 'normal',
        name: 'Sağlıklı Genç Aort',
        badge: 'Bazal',
        params: { complianceMlMmHg: 1.8, strokeVolumeMl: 75, heartRateBpm: 70, svrMmHgMinL: 18.0, regurgFractionPct: 0 },
        clinicalNote: 'Gerçek RK4 Windkessel çözümü (~120/80 mmHg, belirgin dikrotik çentik ve sürekli diyastolik geri yaylanma akımı).'
      },
      {
        id: 'aging_ish',
        name: 'Yaşlanma / Arteriyoskleroz',
        badge: 'Geriatri',
        params: { complianceMlMmHg: 0.7, strokeVolumeMl: 75, heartRateBpm: 70, svrMmHgMinL: 19.0, regurgFractionPct: 0 },
        clinicalNote: 'Elastin kaybı kompliyansı C = 0.7’ye düşürür → SKB >155 mmHg’ye fırlar, DKB düşer (İzole Sistolik Hipertansiyon).'
      },
      {
        id: 'aortic_regurg',
        name: 'Ciddi Aort Yetmezliği',
        badge: 'Kardiyoloji',
        params: { complianceMlMmHg: 1.8, strokeVolumeMl: 120, heartRateBpm: 68, svrMmHgMinL: 16.0, regurgFractionPct: 40 },
        clinicalNote: '%40 diyastolik geri kaçış DKB’yi hızla düşürür, sıçrayıcı nabız (geniş NB) yaratır ve dikrotik çentiği siler! 🔊 Stetoskopla diyastolik üfürümü dinleyin.'
      },
      {
        id: 'septic_shock',
        name: 'Septik / Vazodilatör Şok',
        badge: 'Yoğun Bakım',
        params: { complianceMlMmHg: 1.9, strokeVolumeMl: 85, heartRateBpm: 110, svrMmHgMinL: 9.0, regurgFractionPct: 0 },
        clinicalNote: 'TPR’nin yarıya düşmesi zaman sabitini (τ = R·C) kısaltarak hızlı diyastolik boşalmaya ve tehlikeli hipotansiyona yol açar.'
      }
    ],
    pearls: [
      'Sol ventrikül koroner kan akımının ~%80’i DİYASTOLDE aortun Windkessel elastik geri yaylanma basıncı (DKB) ile sağlanır.',
      'Ciddi Aort Yetmezliğinde kapak tam kapanamadığı için diyastolde kan sol ventriküle geri kaçar; DKB çöker, dikrotik çentik kaybolur ve erken diyastolik dekreşendo üfürüm duyulur.',
      'Nabız Basıncı (NB = SKB − DKB) Atım Hacmi arttıkça veya Aort Kompliyansı azaldıkça (yaşlanma) genişler.'
    ],
    chartConfig: {
      title: 'RK4 Sayısal Çözüm: Arteriyel Kan Basıncı Dalga Formu P(t) (2.0 sn)',
      xLabel: 'Zaman t (saniye)',
      yLabel: 'Aort Basıncı (mmHg)',
      xKey: 'x',
      yKey: 'pressureMmHg',
      color: '#a855f7'
    }
  },
  {
    id: 'parallel',
    number: 7,
    shortTitle: 'Seri & Paralel Devreler',
    title: 'Seri ve Paralel Vasküler Devreler',
    subtitle: 'Paralel organ diziliminin TPR’yi düşürmesi ve bölgesel kan akımının bağımsız dağılımı',
    equationHtml: `
      <div class="eq-box">
        <div class="eq-main">
          <span class="eq-frac"><span class="eq-num">1</span><span class="eq-den"><span class="eq-var highlight-res">TPR</span></span></span> =
          <span class="eq-frac"><span class="eq-num">1</span><span class="eq-den">R<sub>beyin</sub></span></span> +
          <span class="eq-frac"><span class="eq-num">1</span><span class="eq-den" data-var="rRenal">R<sub>böbrek</sub></span></span> +
          <span class="eq-frac"><span class="eq-num">1</span><span class="eq-den" data-var="rGI">R<sub>GİS</sub></span></span> +
          <span class="eq-frac"><span class="eq-num">1</span><span class="eq-den" data-var="rMuscle">R<sub>kas</sub></span></span> +
          <span class="eq-var highlight-visc" data-var="avShuntConductance">G<sub>şant</sub></span>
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
      { key: 'mapMmHg', label: 'Ortalama Arter Basıncı (OAB)', unit: 'mmHg', min: 60, max: 140, step: 5, hint: 'Tüm paralel organlara etkiyen ortak perfüzyon basıncı.' },
      { key: 'rMuscle', label: 'İskelet Kası Direnci', unit: 'PRU', min: 18, max: 160, step: 2, hint: 'Egzersizde metabolik vazodilatasyonla hızla düşer.' },
      { key: 'rGI', label: 'Splanknik / GİS Direnci', unit: 'PRU', min: 35, max: 180, step: 5, hint: 'Yemek sonrası azalır, sempatik deşarjda artar.' },
      { key: 'rRenal', label: 'Renal (Böbrek) Direnci', unit: 'PRU', min: 45, max: 220, step: 5, hint: 'Böbrekler istirahat debisinin ~%20–25’ini alır.' },
      { key: 'avShuntConductance', label: 'AV Fistül / Şant İletkenliği', unit: 'G', min: 0, max: 3.0, step: 0.25, hint: 'Paralel şant eklemek TPR’yi düşürür ve yüksek debili kalp yükü yaratır.' }
    ],
    presets: [
      {
        id: 'resting',
        name: 'İstirahat Dolaşımı',
        badge: 'Bazal',
        params: { mapMmHg: 95, rBrain: 125, rHeart: 380, rRenal: 85, rGI: 70, rMuscle: 95, rSkin: 240, avShuntConductance: 0 },
        clinicalNote: 'Paralel TPR (~19.5 PRU), tek başındaki en düşük dirençli organdan bile (GİS = 70 PRU) çok daha düşüktür!'
      },
      {
        id: 'exercise',
        name: 'Aerobik Egzersiz',
        badge: 'Fizyoloji',
        params: { mapMmHg: 110, rBrain: 125, rHeart: 110, rRenal: 145, rGI: 155, rMuscle: 20, rSkin: 140, avShuntConductance: 0 },
        clinicalNote: 'Kas ve koroner vazodilatasyonu GİS/böbrek vazokonstriksiyonuna baskın gelir → TPR düşer, Kalp Debisi >9 L/dk’ya fırlar.'
      },
      {
        id: 'av_fistula',
        name: 'Diyaliz AV Fistülü',
        badge: 'Patoloji',
        params: { mapMmHg: 95, rBrain: 125, rHeart: 320, rRenal: 95, rGI: 75, rMuscle: 95, rSkin: 240, avShuntConductance: 2.0 },
        clinicalNote: 'Paralel düşük dirençli şant eklenmesi toplam iletkenliği artırır, TPR’yi düşürür ve Yüksek Debili Kalp Yetmezliğine zemin hazırlar.'
      },
      {
        id: 'nephrectomy',
        name: 'Renal Arter Klempajı',
        badge: 'Cerrahi',
        params: { mapMmHg: 100, rBrain: 125, rHeart: 380, rRenal: 220, rGI: 70, rMuscle: 95, rSkin: 240, avShuntConductance: 0 },
        clinicalNote: 'Paralel bir damar yatağının kapatılması toplam iletkenliği azaltır ve Toplam Periferik Direnci (TPR) ARTIRIR.'
      }
    ],
    pearls: [
      'Paralel Devre Kuralı: TPR daima sistemdeki en düşük tekil organ direncinden daha küçüktür.',
      'Sisteme paralel yatak eklenmesi (gebelikte plasenta, AV fistül, PDA) TPR’yi DÜŞÜRÜR ve Kalp Debisini artırır.',
      'Tek bir organın kendi içinde (arter → arteriyol → kapiller → ven) dirençler SERİ toplanır (R_organ = ΣR_i).'
    ],
    chartConfig: {
      title: 'Bölgesel Organ Kan Akımı Dağılımı (mL/dk)',
      xLabel: 'Paralel Sistemik Organ Yatağı',
      yLabel: 'Kan Akımı (mL/dk)',
      xKey: 'x',
      yKey: 'flowMlMin',
      isBarChart: true,
      color: '#38bdf8'
    }
  },
  {
    id: 'starling',
    number: 8,
    shortTitle: 'Starling & Mikro-Reoloji',
    title: 'Kapiller Starling Yasası ve Fåhræus-Lindqvist Reolojisi',
    subtitle: 'Tam Starling debisi Jv = Kf[(Pc − Pi) − σ(πc − πi)], 4 ödem mekanizması ve mikrodamar viskozitesi',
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
      { key: 'pcArtMmHg', label: 'Arteriyoler Pc', unit: 'mmHg', min: 20, max: 55, step: 1, hint: 'Arteriyoler uçta sıvıyı dışarı iten hidrostatik basınç.' },
      { key: 'pcVenMmHg', label: 'Venüler Pc', unit: 'mmHg', min: 8, max: 40, step: 1, hint: 'Kalp yetmezliği veya DVT’de yükselir, reabsorpsiyonu engeller.' },
      { key: 'oncoticPlasmaMmHg', label: 'Plazma Onkotik (πc)', unit: 'mmHg', min: 10, max: 32, step: 1, hint: 'Albümin kaynaklı içe çekim (nefrotik sendrom ve sirozda düşer).' },
      { key: 'kfMlMinMmHg', label: 'Filtrasyon Katsayısı (Kf)', unit: '×', min: 0.5, max: 3.5, step: 0.1, hint: 'Endotel hidrolik geçirgenliği; sepsis, yanık ve histaminde 2–3 kat artar!' },
      { key: 'reflectionCoeff', label: 'Yansıma Katsayısı (σ)', unit: '0–1', min: 0.3, max: 1.0, step: 0.05, hint: 'Protein geçirimsizliği; endotel aralığı açılınca düşer.' },
      { key: 'lymphCapacity', label: 'Lenfatik Drenaj', unit: '%', min: 0, max: 120, step: 10, hint: 'Filaryazis veya post-mastektomi lenfödeminde azalır.' },
      { key: 'microvesselDiamUm', label: 'Mikrodamar D (Fåhræus)', unit: 'μm', min: 6, max: 250, step: 4, hint: '<300 μm damarlarda eksenel eritrosit göçü viskoziteyi düşürür!' }
    ],
    presets: [
      {
        id: 'normal',
        name: 'Normal Kapiller Yatak',
        badge: 'Bazal',
        params: { pcArtMmHg: 35, pcVenMmHg: 15, piMmHg: 0, oncoticPlasmaMmHg: 25, oncoticInterstitialMmHg: 3, reflectionCoeff: 0.95, kfMlMinMmHg: 1.0, lymphCapacity: 100, microvesselDiamUm: 24 },
        clinicalNote: 'Hafif net filtrasyon (Jv ≈ +4.1 mL/dk) sağlam lenfatiklerle tamamen temizlenir — klinik ödem gelişmez.'
      },
      {
        id: 'chf_edema',
        name: '1. Kalp Yetmezliği / DVT (↑ Pc)',
        badge: 'Mekanizma 1',
        params: { pcArtMmHg: 42, pcVenMmHg: 30, piMmHg: 0, oncoticPlasmaMmHg: 25, oncoticInterstitialMmHg: 3, reflectionCoeff: 0.95, kfMlMinMmHg: 1.0, lymphCapacity: 100, microvesselDiamUm: 40 },
        clinicalNote: 'Yüksek venüler basınç (Pc,ven = 30 mmHg) reabsorpsiyonu durdurarak transüdatif gode bırakan ödem yaratır.'
      },
      {
        id: 'nephrotic_cirrhosis',
        name: '2. Nefrotik / Siroz (↓ πc)',
        badge: 'Mekanizma 2',
        params: { pcArtMmHg: 35, pcVenMmHg: 15, piMmHg: 0, oncoticPlasmaMmHg: 12, oncoticInterstitialMmHg: 3, reflectionCoeff: 0.95, kfMlMinMmHg: 1.0, lymphCapacity: 100, microvesselDiamUm: 40 },
        clinicalNote: 'Hipoalbüminemi plazma onkotik basıncını 12 mmHg’ye düşürür; tüm kapiller boyunca aralıksız filtrasyon olur.'
      },
      {
        id: 'sepsis_burns',
        name: '3. Sepsis / Yanık (↑ Kf, ↓ σ)',
        badge: 'Mekanizma 3',
        params: { pcArtMmHg: 36, pcVenMmHg: 18, piMmHg: 0, oncoticPlasmaMmHg: 22, oncoticInterstitialMmHg: 10, reflectionCoeff: 0.40, kfMlMinMmHg: 2.8, lymphCapacity: 100, microvesselDiamUm: 40 },
        clinicalNote: 'Sitokinler endotel geçirgenliğini ~3 kat artırır (Kf = 2.8×) ve protein sızdırır (σ = 0.40) → yoğun eksüdatif ödem (Jv > 60 mL/dk)!'
      },
      {
        id: 'lymphedema',
        name: '4. Lenfödem',
        badge: 'Mekanizma 4',
        params: { pcArtMmHg: 35, pcVenMmHg: 16, piMmHg: 1, oncoticPlasmaMmHg: 25, oncoticInterstitialMmHg: 9, reflectionCoeff: 0.95, kfMlMinMmHg: 1.0, lymphCapacity: 10, microvesselDiamUm: 40 },
        clinicalNote: 'Tıkalı lenfatikler (%10) interstisyel sıvı ve proteinleri temizleyemez (πi ↑) → gode bırakmayan lenfödem.'
      }
    ],
    pearls: [
      'Ödemin 4 Klasik Mekanizması: (1) ↑ Pc (KKY, DVT, amlodipin), (2) ↓ πc (Nefrotik sendrom, siroz), (3) ↑ Kf ve ↓ σ (Sepsis, yanık, anaflaksi), (4) Lenfatik obstrüksiyon (Mastektomi, filaryazis).',
      'Fåhræus-Lindqvist Etkisi: <300 μm mikrodamarlarda eritrositlerin merkez eksene göçü duvarda hücresiz plazma katmanı yaratarak görünür viskoziteyi ~3.5 cP’den ~1.5 cP’ye düşürür.',
      'Sepsis Ödemi Neden Çok Hızlıdır: Jv = Kf × NFP çarpımıdır; Kf’nin 3 kat artıp σ’nın düşmesi damar içi sıvıyı dakikalar içinde interstisyuma kaçırarak hipovolemik şoku derinleştirir.'
    ],
    chartConfig: {
      title: 'Kapiller Boyunca Net Filtrasyon Basıncı (NFP, mmHg)',
      xLabel: 'Kapiller Konumu (% Arteriyoler → Venüler)',
      yLabel: 'NFP (mmHg)',
      xKey: 'x',
      yKey: 'nfpMmHg',
      thresholdLine: 0,
      thresholdLabel: 'Filtrasyon (+) vs. Reabsorpsiyon (−)',
      color: '#10b981'
    }
  },
  {
    id: 'vascular_tree',
    number: 9,
    shortTitle: 'Sistemik Dolaşım Profili',
    title: 'Bütünleşik Sistemik Dolaşım Profili (Aort → Kapiller → Vena Kava)',
    subtitle: 'Poiseuille arteriyol basınç düşüşü, Süreklilik kapiller hız azalması ve Windkessel sönümlenmesinin tek ekranda birleşimi',
    autoShowChart: true,
    equationHtml: `
      <div class="eq-box">
        <div class="eq-main">
          <span class="eq-var highlight-flow">v</span> = <span class="eq-frac"><span class="eq-num" data-var="cardiacOutputLMin">KD</span><span class="eq-den">A<sub>toplam</sub></span></span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <span class="eq-var highlight-pressure">OAB</span> = <span class="eq-var" data-var="cardiacOutputLMin">KD</span> · <span class="eq-var highlight-res" data-var="arteriolarTonePct">TPR<sub>arteriyol</sub></span> + <span class="eq-var" data-var="cvpMmHg">SVB</span>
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
      { key: 'cardiacOutputLMin', label: 'Kalp Debisi (KD)', unit: 'L/dk', min: 2.5, max: 14.0, step: 0.3, hint: 'Tüm damar segmentlerindeki doğrusal akım hızını (v = KD / A) ölçekler.' },
      { key: 'arteriolarTonePct', label: 'Arteriyoler Tonus (TPR)', unit: '%', min: 50, max: 180, step: 5, hint: 'Sistemik basınç düşüşünün ~%50–60’ı arteriyollerde gerçekleşir.' },
      { key: 'aorticCompliance', label: 'Aort Kompliyansı (C)', unit: 'mL/mmHg', min: 0.6, max: 2.8, step: 0.1, hint: 'Düşük kompliyans sistolik-diyastolik nabız basıncı zarfını genişletir.' },
      { key: 'cvpMmHg', label: 'Santral Venöz Basınç (SVB)', unit: 'mmHg', min: 0, max: 18, step: 1, hint: 'Dolaşımın sonundaki sağ atriyum basıncı.' }
    ],
    presets: [
      {
        id: 'normal',
        name: 'Normal İstirahat Profili',
        badge: 'Bazal',
        params: { cardiacOutputLMin: 5.2, arteriolarTonePct: 100, aorticCompliance: 1.8, cvpMmHg: 4 },
        clinicalNote: '3 yasa tek grafikte: En sert basınç düşüşü Arteriyollerde (Poiseuille), 1000× hız düşüşü Kapillerlerde (Süreklilik) ve pulsatilite sönümlenmesi (Windkessel)!'
      },
      {
        id: 'hypertension',
        name: 'Arteriyoler Vazokonstriksiyon (HT)',
        badge: 'Patoloji',
        params: { cardiacOutputLMin: 5.2, arteriolarTonePct: 155, aorticCompliance: 1.4, cvpMmHg: 5 },
        clinicalNote: 'Artmış arteriyol direnci sistemik OAB’yi yükseltirken (>140 mmHg) arteriyol sonrası daha sert düşüşle hassas kapillerleri korur.'
      },
      {
        id: 'sepsis_tree',
        name: 'Septik Vazodilatasyon',
        badge: 'Yoğun Bakım',
        params: { cardiacOutputLMin: 7.5, arteriolarTonePct: 55, aorticCompliance: 1.8, cvpMmHg: 3 },
        clinicalNote: 'Yaygın arteriyoler vazodilatasyon artmış kalp debisine rağmen sistemik OAB’yi çökertir (sıcak dağılımsal şok).'
      },
      {
        id: 'aging_tree',
        name: 'Yaşlı Sert Aort',
        badge: 'Geriatri',
        params: { cardiacOutputLMin: 5.0, arteriolarTonePct: 115, aorticCompliance: 0.7, cvpMmHg: 5 },
        clinicalNote: 'Azalan aort kompliyansı sistolik-diyastolik nabız dalgasını genişletir ve pulsatiliteyi mikrodamarlara daha derine iletir.'
      },
      {
        id: 'exercise_tree',
        name: 'Aerobik Egzersiz',
        badge: 'Fizyoloji',
        params: { cardiacOutputLMin: 12.0, arteriolarTonePct: 60, aorticCompliance: 2.0, cvpMmHg: 6 },
        clinicalNote: 'Kalp debisi 2 kattan fazla artarken arteriyoler dilatasyon OAB’yi dengede tutar; tüm segmentlerde kan akım hızı artar.'
      }
    ],
    pearls: [
      'Kardiyovasküler Fizyolojinin Ana Diyagramı (Guyton & Costanzo): (1) Toplam Kesit Alanı Kapillerlerde zirve yapar (~4.500 cm²), (2) Kan Akım Hızı kesit alanının tam ayna tersidir (kapillerde en yavaş ~0.02 cm/sn), (3) Basınç düşüşü Arteriyollerde en diktir.',
      'Kapiller Akım Neden Pulsatil Değildir: Elastik Aort (Kompliyans C) + Yüksek Dirençli Arteriyoller (R) ikilisi bir alçak geçiren filtre gibi çalışarak 120/80 mmHg nabız dalgasını ~25 mmHg düz akıma sönümler.',
      'Vena Kava Tuzağı: Toplam kesit alanı kapillerlerden (~4.500 cm²) vena kavaya (~18 cm²) tekrar daraldığı için, venöz dönüşte kanın akım hızı TEKRAR HIZLANIR (~5–10 cm/sn)!'
    ],
    chartConfig: {
      title: 'Segmentler Boyunca Ortalama Basınç (Sol Eksen, mmHg) ve Hız (Sağ Eksen, cm/sn)',
      xLabel: 'Dolaşım Segmenti (1: Aort → 5: Kapiller → 7: Vena Kava)',
      yLabel: 'Basınç (mmHg)',
      xKey: 'x',
      yKey: 'meanPressureMmHg',
      secondaryYKey: 'velocityCmS',
      secondaryYLabel: 'Hız (cm/sn)',
      dualYAxis: true,
      color: '#f43f5e'
    }
  }
];

export const CLINICAL_QUIZZES_TR = {
  poiseuille: [
    {
      id: 'pois_q1',
      stem: '40 paket-yıl sigara öyküsü olan 62 yaşında erkek hasta, iki sokak yürüdüğünde sol baldırında ortaya çıkan klodikasyo intermitant yakınmasıyla başvuruyor. Anjiyografide femoral arterin bir segmentinde iç yarıçapı normalin %50’sine düşüren fokal aterosklerotik plak saptanıyor. Kan viskozitesi, segment uzunluğu ve basınç farkı sabit kaldığında bu daralmış segmentteki vasküler direnç normale kıyasla nasıl değişir?',
      options: ['2 katına çıkar', '4 katına çıkar', '8 katına çıkar', '16 katına çıkar'],
      correctIndex: 3,
      explanation: 'Hagen-Poiseuille direnç denklemine göre R = (8·η·L)/(π·r⁴), direnç yarıçapın 4. kuvvetiyle ters orantılıdır. Yarıçap yarıya indiğinde direnç 1/(0.5)⁴ = 16 kat artar!',
      presetId: 'atherosclerosis'
    },
    {
      id: 'pois_q2',
      stem: '58 yaşında erkek hastaya JAK2 V617F pozitifliği ile Polisitemia Vera tanısı konuluyor (Hematokrit %66). Poiseuille Yasasına göre bu hematolojik bozukluk sistemik hemodinamiyi doğrudan nasıl etkiler?',
      options: [
        'Kan viskozitesini azaltır ve venöz dönüşü artırır',
        'Kan viskozitesini (η) artırarak Toplam Periferik Direnci yükseltir ve doku kan akımını azaltır',
        'Damar uzunluğunu kısaltarak direnci düşürür',
        'Parabolik laminer akımı hiperdinamik türbülan jetlere dönüştürür'
      ],
      correctIndex: 1,
      explanation: 'Hematokrit tam kan viskozitesinin (η) ana belirleyicisidir. Hct %66’da viskozite belirgin artar; bu da direnci yükseltip (R ∝ η) kan akımını azaltarak tromboza yol açar.',
      presetId: 'polycythemia'
    },
    {
      id: 'pois_q3',
      stem: 'Akut hemorajide sempatik α₁-adrenerjik uyarı splanknik arteriyollerin iç çapını %20 azaltır (bazalin %80’ine düşürür). Perfüzyon basıncı sabitken bu arteriyollerden geçen kan akımı yaklaşık bazalin yüzde kaçına iner?',
      options: ['%80’ine', '%64’üne', '%41’ine', '%20’sine'],
      correctIndex: 2,
      explanation: 'Q ∝ r⁴ olduğundan yarıçapın 0.80 katına inmesi kan akımını (0.80)⁴ = 0.4096 ≈ %41 seviyesine düşürür (%59 akım azalması!).',
      presetId: 'vasoconstriction'
    }
  ],
  bernoulli: [
    {
      id: 'bern_q1',
      stem: 'Efor senkopu ve sert sistolik üfürümü olan 74 yaşında kadın hastada Doppler ekokardiyografi aort kapak pik jet hızını 4.0 m/sn ölçüyor. Basitleştirilmiş Bernoulli denklemine (ΔP ≈ 4v²) göre transvalvüler pik basınç gradiyenti kaç mmHg’dir?',
      options: ['8 mmHg', '16 mmHg', '32 mmHg', '64 mmHg'],
      correctIndex: 3,
      explanation: 'Klinik Doppler formülü ΔP ≈ 4 × v_jet² (m/sn) ile v = 4.0 m/sn için ΔP = 4 × 16 = 64 mmHg bulunur (ciddi aort darlığı).',
      presetId: 'stenosis'
    },
    {
      id: 'bern_q2',
      stem: 'Kan çıkan aorttan (~35 cm/sn) sistemik kapillerlere geçtiğinde hızı ~0.03 cm/sn’ye düşer. Süreklilik Denklemine (Q = A₁v₁ = A₂v₂) göre bu >1.000 katlık hız düşüşünün nedeni nedir?',
      options: [
        'Kalp debisinin kapillerlere gelmeden %99 azalması',
        'Paralel dizili tüm kapillerlerin toplam kesit alanının aort kesit alanından ~1.000 kat büyük olması',
        'Kapillerlerde kan viskozitesinin 1.000 kat artması',
        'Kapillerlerin aorttan kalın düz kaslı olması'
      ],
      correctIndex: 1,
      explanation: 'Toplam debi Q sabittir. Paralel kapillerlerin toplam kesit alanı (~4.500 cm²) aorttan (~4.5 cm²) ~1.000 kat büyük olduğundan v = Q/A hızı ~1.000 kat düşer.',
      presetId: 'normal'
    },
    {
      id: 'bern_q3',
      stem: 'Kan normal aorttan geniş bir fuziform anevrizma kesesine (A₂ > A₁) girerken kese içindeki hız (v₂) ve yanal statik basınç (P₂) nasıl değişir?',
      options: [
        'Hız artar; Yanal basınç azalır',
        'Hız azalır; Yanal basınç artar',
        'Hız artar; Yanal basınç artar',
        'Her ikisi de değişmez'
      ],
      correctIndex: 1,
      explanation: 'Süreklilik gereği genişleyen kesitte hız düşer (v₂ ↓); Bernoulli prensibince azalan kinetik enerji yanal statik basınç artışına (P₂ ↑) dönüşür.',
      presetId: 'aneurysm'
    }
  ],
  reynolds: [
    {
      id: 'reyn_q1',
      stem: 'Hemoglobini 6.2 g/dL (Hct %19) olan 24 yaşında kadında kapaklar tamamen normal olmasına rağmen 2/6 sistolik ejeksiyon üfürümü duyuluyor. Reynolds denklemindeki (Re = ρ·v·D / η) hangi iki değişim bu üfürümü açıklar?',
      options: [
        'Artmış viskozite (η ↑) ve azalmış hız (v ↓)',
        'Azalmış kan viskozitesi (η ↓) ve kompansatuvar artmış akım hızı (v ↑)',
        'Azalmış damar çapı (D ↓) ve artmış yoğunluk (ρ ↑)',
        'Türbülan akımdan laminer akıma geçiş'
      ],
      correctIndex: 1,
      explanation: 'Anemide düşük hematokrit viskoziteyi η düşürür (payda ↓) ve doku hipoksisi kalp debisini/hızı v artırır (pay ↑). İkisi birlikte Re > 2.500–3.000 yaparak fonksiyonel üfürüm oluşturur.',
      presetId: 'anemia_murmur'
    },
    {
      id: 'reyn_q2',
      stem: 'Tansiyon ölçümünde manşon indirilirken 125 mmHg ile 80 mmHg arasında duyulan Korotkoff seslerinin fiziksel mekanizması nedir?',
      options: [
        'Arter tam açıkken oluşan ideal laminer akım',
        'Kısmen sıkışmış arterden her sistolde fışkıran yüksek hızlı türbülan kan jetleri (Re > 2000)',
        'Venöz kapakçıkların kapanma sesi',
        'Plazmada gaz kabarcığı kavitasyonu'
      ],
      correctIndex: 1,
      explanation: 'Manşon basıncı DKB ile SKB arasındayken arter yalnızca sistol zirvesinde dar bir yarık halinde açılır; fışkıran yüksek hızlı türbülan jet arter duvarını titreştirerek Korotkoff seslerini üretir.',
      presetId: 'carotid_bruit'
    }
  ],
  laplace: [
    {
      id: 'lap_q1',
      stem: 'Abdominal Aort Anevrizması (AAA) çapı ≥5.5 cm olduğunda spontan rüptür riskinin üstel artmasını silindir için Laplace Yasası (σ = P·r / h) nasıl açıklar?',
      options: [
        'Yarıçap arttıkça duvar gerilimi sıfıra düşer',
        'Yarıçap (r) büyüdükçe ve duvar gerilerek inceldikçe (h ↓), kan basıncı normal kalsa bile duvar stresi (σ) dramatik biçimde artar',
        'Anevrizma içinde kan basıncı sıfırlanır',
        'Genişleyen damar duvarı kalınlaşarak rüptürü önler'
      ],
      correctIndex: 1,
      explanation: 'Dilatasyon hem yarıçapı r büyütür (pay ↑) hem duvarı h inceltir (payda ↓); sonuçta σ = P·r / h iki yönlü katlanarak rüptüre götürür.',
      presetId: 'aaa_rupture'
    },
    {
      id: 'lap_q2',
      stem: 'Ciddi aort stenozunda sol ventrikül konsantrik hipertrofi geliştirerek duvar kalınlığını (h) iki katına çıkarmıştır. Küre için Laplace Yasasına (σ = P·r / 2h) göre bunun temel fizyolojik yararı nedir?',
      options: [
        'Duvar stresini yükselterek atım hacmini artırmak',
        'Yüksek intraventriküler basınca (P) rağmen sistolik miyokard duvar stresini (ard yükü) normalize etmek',
        'Diyastolik koroner perfüzyon ihtiyacını ortadan kaldırmak',
        'Sol ventrikülü kapasitans rezervuarına çevirmek'
      ],
      correctIndex: 1,
      explanation: 'h paydada yer aldığından duvar kalınlığının artması basınç (P) artışını dengeler ve kardiyomiyosit başına düşen sistolik duvar stresini (afterload) normale yaklaştırır.',
      presetId: 'concentric_lvh'
    },
    {
      id: 'lap_q3',
      stem: 'Kapillerler tek katlı endotel hücresinden (~1 μm) oluşmalarına ve 25–35 mmHg basınca maruz kalmalarına rağmen neden yırtılmazlar?',
      options: [
        'İç yarıçapları (r ≈ 4 μm) çok küçük olduğundan çevresel duvar gerilimi (T = P · r) aorttan binlerce kat düşüktür',
        'Sert kıkırdak halkalarla çevrilidirler',
        'İçlerindeki hidrostatik basınç negatiftir',
        'Eritrositler transmural basıncı emer'
      ],
      correctIndex: 0,
      explanation: 'Kapiller Paradoksu: r = 4 μm aorttan ~2.500–3.000 kat küçük olduğu için duvarın taşıdığı gerilim T = P·r son derece küçüktür (~0.016 N/m).',
      presetId: 'capillary_paradox'
    }
  ],
  pascal: [
    {
      id: 'pasc_q1',
      stem: 'Supin yatıştan hareketsiz dik ayakta duruşa geçildiğinde kalp seviyesinin ~115 cm altındaki ayak bileği arteri ve safen veni içindeki hidrostatik basınç nasıl değişir?',
      options: [
        'Yalnızca arter basıncı ~90 mmHg artar, ven basıncı 5 mmHg kalır',
        'Yerçekimsel kan sütunu (ρgh) nedeniyle hem arter hem ven basıncı ~85–90 mmHg artar',
        'Her ikisi de ~90 mmHg azalır',
        'Yalnızca ven basıncı artar'
      ],
      correctIndex: 1,
      explanation: 'P = P_kalp + ρgh gereği 115 cm’lik sütun hem artere hem kesintisiz vene ~89 mmHg ekler. Venlerin yüksek kompliyansı nedeniyle ~500 mL kan bacaklarda göllenir.',
      presetId: 'varicose_pooling'
    },
    {
      id: 'pasc_q2',
      stem: 'Kardiyak tamponadda kapalı perikard boşluğunda biriken kanın tüm kalp odacıklarının diyastolik basınçlarını eşitlemesini (SA ≈ SV ≈ PA ≈ PKUB) doğrudan açıklayan fizik yasası hangisidir?',
      options: ['Hagen-Poiseuille Yasası', 'Pascal Prensibi', 'Fåhræus-Lindqvist Etkisi', 'Starling Onkotik Yasası'],
      correctIndex: 1,
      explanation: 'Pascal Prensibi kapalı, sıkıştırılamaz bir sıvıdaki basınç artışının kabın her noktasına ve tüm odacıklara eşit iletildiğini ifade eder.',
      presetId: 'pascal_cuff'
    }
  ],
  windkessel: [
    {
      id: 'wind_q1',
      stem: '80 yaşında bir hastanın tansiyonu 170/72 mmHg (NB = 98 mmHg) ölçülüyor. Atım hacmi değişmediği halde gelişen bu İzole Sistolik Hipertansiyonun temel biyofiziksel nedeni nedir?',
      options: [
        'Artmış aort kompliyansı (C ↑)',
        'Elastin kaybı ve arteriyoskleroza bağlı azalmış aort kompliyansı (C ↓)',
        'Sistemik vasküler direncin sıfırlanması',
        'Venöz kapasitans artışı'
      ],
      correctIndex: 1,
      explanation: 'NB ≈ SV / C gereği yaşla sertleşen aortta kompliyans (C) düşer; sistolde basınç fırlar, diyastolde depolanan elastik geri yaylanma azaldığından DKB düşer.',
      presetId: 'aging_ish'
    },
    {
      id: 'wind_q2',
      stem: 'Esnek çıkan aort tamamen sert metal bir boruyla değiştirilseydi (C → 0), ventrikül diyastolü sırasında sistemik kan akımına ne olurdu?',
      options: [
        'Diyastolik akım iki katına çıkardı',
        'Diyastolik kan akımı sıfıra düşer ve sol koroner perfüzyon ağır bozulurdu',
        'Nabız basıncı sıfırlanırdı',
        'Sistolik pik basınç azalırdı'
      ],
      correctIndex: 1,
      explanation: 'Windkessel elastik rezervuarı olmadan diyastolde damar duvarı geri yaylanamaz; diyastolik akım ve diyastolde dolan sol koroner perfüzyonu durur.',
      presetId: 'aging_ish'
    }
  ],
  parallel: [
    {
      id: 'para_q1',
      stem: 'Hemodiyaliz için ön kolda arteriyovenöz (AV) fistül açılıp klemp kaldırıldığı anda Toplam Periferik Direnç (TPR) ve Kalp Debisi (KD) nasıl değişir?',
      options: ['TPR artar; KD azalır', 'TPR azalır; KD artar', 'Her ikisi de değişmez', 'TPR artar; KD artar'],
      correctIndex: 1,
      explanation: 'Sisteme paralel düşük dirençli bir yol eklemek toplam iletkenliği (1/TPR) artırır; TPR düşer, venöz dönüş ve Kalp Debisi artar.',
      presetId: 'av_fistula'
    },
    {
      id: 'para_q2',
      stem: 'Sistemik organ yataklarının tekil dirençleri 70 PRU (GİS) ile 380 PRU (koroner) arasında değişiyorsa tüm paralel ağın Toplam Periferik Direnci (TPR) hangisi olabilir?',
      options: [
        '890 PRU (tüm dirençlerin toplamı)',
        '225 PRU (aritmetik ortalama)',
        '19.5 PRU (en düşük tekil organ direnci olan 70 PRU’dan bile küçük)',
        '70 PRU (en düşük organa eşit)'
      ],
      correctIndex: 2,
      explanation: 'Paralel bağlı dirençlerde (1/TPR = Σ 1/R_i) eşdeğer direnç her zaman devredeki en küçük tekil dirençten bile daha küçüktür.',
      presetId: 'resting'
    }
  ],
  starling: [
    {
      id: 'star_q1',
      stem: '4+ proteinüri ve serum albümini 1.6 g/dL olan 9 yaşındaki çocukta jeneralize gode bırakan ödem gelişmesinin birincil Starling mekanizması nedir?',
      options: [
        'Kapiller hidrostatik basınç artışı (↑ Pc)',
        'Plazma kolloid ozmotik / onkotik basınç azalması (↓ πc)',
        'Endotel yansıma katsayısı düşüşü (↓ σ)',
        'Lenfatik tıkanıklık'
      ],
      correctIndex: 1,
      explanation: 'Nefrotik sendromda albümin kaybı plazma onkotik basıncını (πc) düşürerek sıvının damar içinde tutulmasını engeller ve yaygın transüdatif ödeme yol açar.',
      presetId: 'nephrotic_cirrhosis'
    },
    {
      id: 'star_q2',
      stem: 'Bir kapillerde Pc = 34 mmHg, Pi = +1 mmHg, πc = 25 mmHg, πi = 5 mmHg ve σ = 0.80 ölçülüyor. Net Filtrasyon Basıncı (NFP) kaç mmHg’dir?',
      options: [
        '+17 mmHg (Net Filtrasyon dışarı)',
        '+13 mmHg (Net Filtrasyon dışarı)',
        '−17 mmHg (Net Reabsorpsiyon içeri)',
        '0 mmHg (Net geçiş yok)'
      ],
      correctIndex: 0,
      explanation: 'NFP = (34 − 1) − 0.80 × (25 − 5) = 33 − 16 = +17 mmHg (kapiller dışına net filtrasyon).',
      presetId: 'normal'
    },
    {
      id: 'star_q3',
      stem: 'Kan 500 μm arterden 10 μm kapillere geçerken görünür viskozitenin azalması (Fåhræus-Lindqvist etkisi) nasıl gerçekleşir?',
      options: [
        'Eritrosit kümelenmesi viskoziteyi artırır',
        'Eritrositler merkez eksene göç edip duvar kenarında hücresiz kayganlaştırıcı plazma kılıfı bırakır',
        'Kan ideal Newtonyen sıvıdır, viskozite değişmez',
        'Kapillerlerde plazma buharlaşır'
      ],
      correctIndex: 1,
      explanation: 'Eksenel göç duvar kenarında hücresiz plazma katmanı oluşturarak sürtünmeyi ve görünür viskoziteyi belirgin azaltır.',
      presetId: 'normal'
    }
  ],
  vascular_tree: [
    {
      id: 'tree_q1',
      stem: 'Çıkan aorttan vena kavaya kadar tüm sistemik dolaşım profilinde hem EN BÜYÜK toplam basınç düşüşünün (ΔP) hem de Toplam Periferik Direncin (TPR) en büyük payının gerçekleştiği segment hangisidir?',
      options: [
        'Çıkan Aort ve Büyük Elastik Arterler',
        'Sistemik Arteriyoller',
        'Sistemik Kapillerler',
        'Vena Kava İnferior ve Süperior'
      ],
      correctIndex: 1,
      explanation: 'Arteriyoller sistemik dolaşımın ana direnç damarlarıdır (~%60–70 TPR). Milyarlarca kapiller paralel dizildiği için toplam kapiller direnci arteriyollerden düşüktür; bu yüzden ortalama basınç en dik biçimde arteriyollerde (~85 → 35 mmHg) düşer.',
      presetId: 'normal'
    },
    {
      id: 'tree_q2',
      stem: 'Eritrositler kapiller ağdan çok yavaş (~0.02–0.03 cm/sn) geçtikten sonra venüllere, venlere ve sağ atriyuma dönen vena kavaya ulaştığında doğrusal akım hızı (v) nasıl değişir?',
      options: [
        'Vena kavada sıfıra kadar yavaşlamaya devam eder',
        'Tekrar hızlanır (~5–15 cm/sn); çünkü toplam kesit alanı kapillerlerdeki ~4.500 cm²’den vena kavada ~18 cm²’ye daralır',
        'Tüm venöz sistem boyunca 0.03 cm/sn sabit kalır',
        'Venöz basınç arterden yüksek olduğu için aort hızını aşar'
      ],
      correctIndex: 1,
      explanation: 'Süreklilik Denklemi (v = KD / A_toplam) gereği tüm kesitlerden aynı toplam debi (~5.2 L/dk) geçer. Toplam kesit alanı kapillerlerden vena kavaya 250 kat daraldığı için kan akım hızı venöz dönüşte belirgin şekilde tekrar hızlanır!',
      presetId: 'normal'
    }
  ]
};
