/**
 * HemodynIQ — Şifresiz Öğrenci Pratiği & Otomatik Raporlama Yapılandırması
 *
 * Hiçbir e-posta parolası veya gizli anahtar saklamaz!
 * Raporları doğrudan tipbiyofizik@akdeniz.edu.tr adresine göndermek için
 * aşağıdaki şifresiz yöntemlerden birini doldurmanız yeterlidir:
 *
 *  1) Google Apps Script Web App (ÖNERİLEN — Ücretsiz, Sınırsız, E-posta + Google Sheets):
 *     google_apps_script/Code.gs dosyasını bir Google E-Tablo üzerinden Web App olarak yayınlayıp
 *     üretilen 'https://script.google.com/macros/s/.../exec' URL'sini googleAppsScriptUrl alanına yapıştırın.
 *
 *  2) Formspree (1 dakika, ayda 50 gönderim ücretsiz):
 *     https://formspree.io üzerinden verilen 'https://formspree.io/f/xxxxxxxx' adresini formspreeEndpoint alanına yapıştırın.
 *
 *  3) Microsoft Power Automate (Premium HTTP Webhook lisansı varsa):
 *     HTTP POST URL'sini powerAutomateWebhookUrl alanına yapıştırın.
 *
 * URL parametresi ile anlık özelleştirme de desteklenir:
 *   ?instructor=tipbiyofizik@akdeniz.edu.tr
 *   ?gas=https://script.google.com/macros/s/.../exec
 *   ?formspree=https://formspree.io/f/xxxxxxxx
 *   ?webhook=https://...logic.azure.com/...
 */

export const PRACTICAL_CONFIG_DEFAULTS = {
  // Eğitmen varsayılan e-posta adresi
  instructorEmail: 'tipbiyofizik@akdeniz.edu.tr',

  // Ders / Pratik başlığı
  courseNameTr: 'Akdeniz Üniversitesi Tıp Fakültesi Dönem 2 — Kardiyovasküler Biyofizik Pratiği',
  courseNameEn: 'Akdeniz University Faculty of Medicine Year 2 — Cardiovascular Biophysics Lab',

  // Gönderim önceliği:
  // 'auto'               -> Google Apps Script -> Power Automate -> Formspree sırasıyla dener
  // 'google_apps_script' -> Yalnızca Google Apps Script Web App
  // 'formspree'          -> Yalnızca Formspree
  // 'power_automate'     -> Yalnızca Microsoft Power Automate
  deliveryMode: 'auto',

  // SEÇENEK 1 (ÖNERİLEN): Google Apps Script Web App URL'si
  googleAppsScriptUrl: 'https://script.google.com/macros/s/AKfycby7wjCnGVbRl96rgkmOcWn1QIqQr2lXWqH95Yqko9mEIt8vnhZgitXDWUnkOFaEaK4xNg/exec',

  // SEÇENEK 2: Formspree Form URL'si (Örn: 'https://formspree.io/f/mbjvxxxx')
  formspreeEndpoint: '',

  // SEÇENEK 3: Microsoft Power Automate "When an HTTP request is received" POST URL'si
  powerAutomateWebhookUrl: '',

  // Bir modülün "Tamamlandı" sayılması için pratik kriterleri
  completionCriteria: {
    minPresetsOrSliders: 1,
    requireAllModuleQuizzes: true
  }
};

/**
 * URL sorgu parametrelerini (?instructor=..., ?gas=..., ?formspree=..., ?webhook=..., ?course=...)
 * varsayılan yapılandırma ile birleştirir.
 */
export function getPracticalConfig() {
  const cfg = {
    ...PRACTICAL_CONFIG_DEFAULTS,
    completionCriteria: { ...PRACTICAL_CONFIG_DEFAULTS.completionCriteria }
  };

  if (typeof window !== 'undefined' && window.location && window.location.search) {
    try {
      const params = new URLSearchParams(window.location.search);
      const instructor = params.get('instructor');
      const gas = params.get('gas');
      const formspree = params.get('formspree');
      const webhook = params.get('webhook');
      const course = params.get('course');
      const mode = params.get('delivery');

      if (instructor && instructor.includes('@')) {
        cfg.instructorEmail = instructor.trim();
      }
      if (gas && gas.startsWith('https://script.google.com/')) {
        cfg.googleAppsScriptUrl = gas.trim();
      }
      if (formspree && formspree.startsWith('https://')) {
        cfg.formspreeEndpoint = formspree.trim();
      }
      if (webhook && webhook.startsWith('https://')) {
        cfg.powerAutomateWebhookUrl = webhook.trim();
      }
      if (course && course.trim()) {
        cfg.courseNameTr = course.trim();
        cfg.courseNameEn = course.trim();
      }
      if (mode && ['auto', 'google_apps_script', 'power_automate', 'formspree'].includes(mode)) {
        cfg.deliveryMode = mode;
      }
    } catch (_) {
      // ignore malformed query string
    }
  }

  return cfg;
}
