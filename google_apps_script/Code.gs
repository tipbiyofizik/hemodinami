/**
 * HemodynIQ v4.0 — Google Apps Script Web App (Şifresiz Rapor Alıcısı)
 *
 * Ne yapar?
 *  1. Öğrenci simülasyonda "Raporu Eğitmene Gönder" dediğinde raporu alır.
 *  2. Her öğrencinin skorunu, süresini, ilk deneme başarısını ve SHA-256 doğrulama
 *     kodunu bağlı Google E-Tablosundaki "Pratik_Raporlari" sayfasına otomatik satır olarak yazar.
 *  3. Renkli HTML + düz metin raporu doğrudan tipbiyofizik@akdeniz.edu.tr adresine e-posta gönderir.
 *
 * Kurulum (2 Dakika):
 *  1. Yeni bir Google E-Tablo (sheets.new) açın, adına "HemodynIQ Pratik Raporları" yazın.
 *  2. Menüden: Uzantılar (Extensions) -> Apps Komut Dosyası (Apps Script).
 *  3. Editördeki mevcut kodu silip bu dosyanın TAMAMINI yapıştırıp kaydedin (Ctrl+S).
 *  4. Üstten fonksiyon olarak "testKurulum" seçip "Çalıştır (Run)"a basın ve izinleri onaylayın.
 *  5. Sağ üstten: Dağıt (Deploy) -> Yeni dağıtım (New deployment) -> Tür: Web uygulaması (Web app)
 *     - Şu şekilde yürüt (Execute as): Ben (Me)
 *     - Erişimi olanlar (Who has access): Herkes (Anyone)
 *     -> Dağıt (Deploy) -> Çıkan "https://script.google.com/macros/s/.../exec" URL'sini kopyalayın.
 */

var INSTRUCTOR_EMAIL = 'tipbiyofizik@akdeniz.edu.tr';
var SHEET_NAME = 'Pratik_Raporlari';

/**
 * Bağlı Google E-Tablosunda "Pratik_Raporlari" sekmesini hazırlar (yoksa oluşturur).
 */
function getOrCreateReportSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    throw new Error('Bu Apps Script bir Google E-Tabloya (Sheets) bağlı olmalıdır. Lütfen sheets.new üzerinden açın.');
  }
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Gönderim Tarihi',
      'Öğrenci No',
      'Ad Soyad',
      'Grup / Şube',
      'Öğrenci E-posta',
      'Genel İlerleme (%)',
      'Tamamlanan Modül',
      'Aktif Süre',
      'İlk Deneme Doğru',
      'Son Skor Doğru',
      'Toplam Soru',
      'Toplam Deneme',
      'Senaryo Keşfi',
      'Slider Etkileşimi',
      'Doğrulama Kodu (SHA-256)',
      'Öğrenci Gözlem Notu',
      'E-posta Gönderildi mi?'
    ]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, 17).setFontWeight('bold').setBackground('#e0f2fe');
  }
  return sheet;
}

/**
 * Kurulumu ve izinleri tek tıkla test etmek için Apps Script editöründen çalıştırın.
 */
function testKurulum() {
  var sheet = getOrCreateReportSheet_();
  var nowStr = Utilities.formatDate(new Date(), 'Europe/Istanbul', 'dd.MM.yyyy HH:mm:ss');
  MailApp.sendEmail({
    to: INSTRUCTOR_EMAIL,
    subject: '[HemodynIQ Test] Google Apps Script Kurulumu Başarılı (' + nowStr + ')',
    body: 'Tebrikler! HemodynIQ öğrenci pratik raporları artık doğrudan ' + INSTRUCTOR_EMAIL + ' adresine ve Google E-Tablonuza akacak.',
    htmlBody: '<h2>HemodynIQ Google Apps Script Testi Başarılı ✓</h2>' +
      '<p><strong>Tarih:</strong> ' + nowStr + '</p>' +
      '<p>Öğrenci pratik raporları hem <strong>' + INSTRUCTOR_EMAIL + '</strong> adresine HTML e-posta olarak gelecek, hem de <strong>' + sheet.getName() + '</strong> tablosuna otomatik kaydedilecektir.</p>'
  });
  Logger.log('Test e-postası gönderildi ve tablo doğrulandı: ' + sheet.getName());
}

/**
 * Web App sağlık kontrolü (tarayıcıdan URL açıldığında durum gösterir).
 */
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({
      ok: true,
      service: 'HemodynIQ Google Apps Script Receiver',
      instructorEmail: INSTRUCTOR_EMAIL,
      remainingDailyEmailQuota: MailApp.getRemainingDailyQuota()
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Simülasyondan gelen POST JSON raporunu işler (CORS preflight gerektirmeyen text/plain JSON).
 */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, error: 'Boş istek gövdesi.' });
    }

    var data = JSON.parse(e.postData.contents);
    if (!data.studentName || !data.studentId) {
      return jsonResponse_({ ok: false, error: 'Öğrenci adı ve numarası zorunludur.' });
    }

    var recipient = (data.instructorEmail && String(data.instructorEmail).indexOf('@') > 0)
      ? String(data.instructorEmail).trim()
      : INSTRUCTOR_EMAIL;

    var nowStr = Utilities.formatDate(new Date(), 'Europe/Istanbul', 'dd.MM.yyyy HH:mm:ss');
    var emailSent = false;
    var emailError = '';

    // 1. Önce e-posta göndermeyi dene (günlük ücretsiz Gmail kotası 100/gün aşılırsa bile tablo kaydı devam eder)
    try {
      var mailOpts = {
        to: recipient,
        subject: data.subject || ('[HemodynIQ Pratik Raporu] ' + data.studentName + ' (' + data.studentId + ')'),
        body: data.plainText || 'HemodynIQ Pratik Raporu',
        htmlBody: data.htmlReport || ('<pre>' + (data.plainText || '') + '</pre>')
      };
      if (data.studentEmail && String(data.studentEmail).indexOf('@') > 0) {
        mailOpts.replyTo = String(data.studentEmail).trim();
      }
      MailApp.sendEmail(mailOpts);
      emailSent = true;
    } catch (mailErr) {
      emailError = String(mailErr && mailErr.message ? mailErr.message : mailErr);
    }

    // 2. Her durumda Google E-Tabloya kalıcı satır ekle (sınırsız öğrenci kaydı)
    var sheetSaved = false;
    var sheetRow = null;
    try {
      var sheet = getOrCreateReportSheet_();
      sheet.appendRow([
        nowStr,
        String(data.studentId || ''),
        String(data.studentName || ''),
        String(data.studentGroup || '-'),
        String(data.studentEmail || '-'),
        Number(data.overallProgressPct || 0),
        String(data.completedModules || ''),
        String(data.totalActiveTime || ''),
        Number(data.firstAttemptCorrect || 0),
        Number(data.latestCorrect || 0),
        Number(data.totalQuestions || 22),
        Number(data.totalQuizAttempts || 0),
        String(data.presetsExplored || ''),
        Number(data.sliderInteractions || 0),
        String(data.verificationCode || ''),
        String(data.reflectionNote || ''),
        emailSent ? 'EVET' : ('HAYIR: ' + emailError)
      ]);
      sheetSaved = true;
      sheetRow = sheet.getLastRow();
    } catch (sheetErr) {
      // E-posta gittiyse yine başarılı say; ikisi de başarısızsa hata dön
      if (!emailSent) {
        return jsonResponse_({ ok: false, error: 'Kayıt ve e-posta hatası: ' + sheetErr.message });
      }
    }

    return jsonResponse_({
      ok: true,
      emailSent: emailSent,
      emailError: emailError,
      sheetSaved: sheetSaved,
      sheetRow: sheetRow,
      recipient: recipient,
      verificationCode: data.verificationCode || ''
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: String(err && err.message ? err.message : err)
    });
  }
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
