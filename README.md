# HemodynIQ v4.0 — Kardiyovasküler Akışkanlar Dinamiği Simülatörü (Tıp Dönem 2)

**HemodynIQ**, Tıp Fakültesi Dönem 2 öğrencileri için kardiyovasküler ve mikrodolaşım sisteminin 9 temel biyofizik yasasını **Türkçe ve İngilizce (TR / EN)** etkileşimli görseller, gerçek diferansiyel denklem çözücüleri, Web Audio stetoskop sesleri ve TUS/USMLE klinik vakalarıyla öğreten web tabanlı sanal laboratuvardır.

---

## 9 Biyofiziksel Modül

1. **Hagen-Poiseuille Yasası** ($Q = \frac{\pi \Delta P r^4}{8\eta L}$) — Fizyolojik kalibre arter modeli, parabolik hız profili, $r^4$ ölçeklenmesi ve canlı $\text{Re} > 2000$ türbülans geçerlilik uyarısı.
2. **Süreklilik & Bernoulli Prensibi** ($A_1 v_1 = A_2 v_2$, $P + \frac{1}{2}\rho v^2$) — 3 manometreli stenoz/anevrizma modeli, darlık sonrası kalıcı viskoz enerji kaybı (*İdeal Bernoulli* vs. *Gerçek Distal Basınç*) ve çift Y-eksenli grafik.
3. **Reynolds Sayısı** ($\text{Re} = \frac{\rho v D}{\eta}$) — Laminer vs. türbülan girdaplar, canlı fonokardiyogram ve **Web Audio Stetoskop üfürüm/bruit ses sentezi**.
4. **Laplace Yasası** ($\sigma_{\text{sil}} = \frac{P \cdot r}{h}$, $\sigma_{\text{SV}} = \frac{P \cdot r}{2h}$) — Büyük damar/ventrikül (`mm`) ve gerçek **Kapiller Paradoksu mikro ölçeği (`μm`, $r = 4\,\mu\text{m}$)** seçicisi.
5. **Pascal Prensibi & Hidrostatik** ($P = P_{\text{kalp}} + \rho g h \sin\theta$) — Eğim masası (tilt-table), venöz göllenme ve canlı **brakiyal arter manşon sıkışma animasyonu + Korotkoff sesleri**.
6. **Windkessel Etkisi & Kompliyans** ($C\frac{dP}{dt} + \frac{P}{R} = Q_{\text{LV}}(t)$) — 3-elemanlı gerçek **RK4 sayısal ODE çözücüsü**, yaşlanma, septik şok ve **Aort Yetmezliği diyastolik geri kaçış animasyonu & diyastolik üfürümü**.
7. **Seri & Paralel Vasküler Devreler** ($\frac{1}{\text{TPR}} = \sum \frac{1}{R_i}$) — Organ akımı dağılımı, egzersiz, diyaliz AV fistülü ve renal arter klempajı.
8. **Starling Yasası & Fåhræus-Lindqvist Reolojisi** ($J_v = K_f[(P_c - P_i) - \sigma(\pi_c - \pi_i)]$) — $K_f$ filtrasyon katsayısı, kantitatif $J_v$ debisi, 4 ödem mekanizması ve mikrodamar viskozitesi.
9. **Bütünleşik Sistemik Dolaşım Profili (Aort → Kapiller → Vena Kava)** — Poiseuille arteriyol basınç düşüşü, Süreklilik kapiller hız azalması ve Windkessel pulsatilite sönümlenmesinin tek ekranda birleşimi.

---

## Çalıştırma & Otomatik Testler

### 1. Önbelleksiz Yerel Sunucuyu Başlatma
```powershell
cd d:\BioFluid_Dynamics
python -u server.py 8080
```
Tarayıcıda **[http://localhost:8080](http://localhost:8080)** adresini açın.

### 2. Fizik & Müfredat Birim Testlerini Çalıştırma
```powershell
node tests/physics.test.mjs
```

### Klavye Kısayolları
- **`1`–`9`**: Modüller arası hızlı geçiş
- **`Space`**: Animasyonu duraklat / devam ettir (amfi anlatımı için)
- **`R`**: Aktif modül parametrelerini bazale sıfırla
- **`Esc`**: Formül özet çekmecesini ve açık pencereleri kapat

---

## Öğrenci Pratiği İzleme ve Şifresiz E-posta Raporlama

HemodynIQ, öğrenci pratiği boyunca modül ziyaretlerini, aktif çalışma süresini, denenen klinik senaryoları, parametre/grafik/stetoskop etkileşimlerini, 22 vaka sorusundaki **ilk deneme başarısını** ve pratik sonu öğrenci notunu otomatik izler; her rapor için SHA-256 bütünlük doğrulama kodu (`HIQ-XXXX-XXXX-XXXX`) üretir. **Hiçbir e-posta şifresi saklanmaz.**

Varsayılan eğitmen adresi `src/config/practicalConfig.js` içinde `tipbiyofizik@akdeniz.edu.tr` olarak tanımlıdır. Doğrudan e-posta gönderimi için aşağıdaki şifresiz yöntemlerden birini seçmeniz yeterlidir:

### Yöntem 1: Google Apps Script Web App (Önerilen — Ücretsiz, Sınırsız, E-posta + Google E-Tablo)
1. Google hesabınızla https://sheets.new adresinden yeni bir Google E-Tablo açın (örn. *HemodynIQ Pratik Raporları*).
2. Menüden **Uzantılar (Extensions) → Apps Komut Dosyası (Apps Script)** açın.
3. Editördeki kodu silip projedeki `google_apps_script/Code.gs` dosyasının tamamını yapıştırın ve kaydedin (`Ctrl+S`).
4. Üstten `testKurulum` fonksiyonunu seçip **Çalıştır (Run)** deyin; çıkan Google izin ekranında **Gelişmiş (Advanced) → ... uygulamasına git → İzin Ver (Allow)** adımıyla onaylayın. (`tipbiyofizik@akdeniz.edu.tr` adresine test maili düşer ve tabloda başlık satırı oluşur.)
5. Sağ üstten **Dağıt (Deploy) → Yeni dağıtım (New deployment) → Tür: Web uygulaması (Web app)**:
   - *Şu şekilde yürüt (Execute as):* **Ben (Me)**
   - *Erişimi olanlar (Who has access):* **Herkes (Anyone)**
   - **Dağıt (Deploy)** → Üretilen `https://script.google.com/macros/s/.../exec` URL'sini kopyalayın.
6. Bu URL'yi `src/config/practicalConfig.js` içindeki `googleAppsScriptUrl` alanına yapıştırın:
   ```js
   googleAppsScriptUrl: 'https://script.google.com/macros/s/.../exec',
   ```

### Yöntem 2: Formspree (1 Dakika — Ayda 50 Gönderim Ücretsiz)
1. https://formspree.io adresine `tipbiyofizik@akdeniz.edu.tr` (veya kişisel bir hesap + alıcı olarak `tipbiyofizik@akdeniz.edu.tr`) ile kaydolun ve **New Form** oluşturun.
2. Verilen `https://formspree.io/f/xxxxxxxx` bağlantısını kopyalayın.
3. `src/config/practicalConfig.js` içindeki `formspreeEndpoint` alanına yapıştırın:
   ```js
   formspreeEndpoint: 'https://formspree.io/f/xxxxxxxx',
   ```
   *(Not: Formspree ücretsiz planda ayda 50 gönderim sunar; sınıf mevcudu 50'den fazlaysa aşağıdaki Microsoft Power Automate yöntemini öneririz.)*

### Yöntem 2: Microsoft Power Automate (Akdeniz Üniversitesi Microsoft 365 — Sınırsız Sınıf İçin)
1. `tipbiyofizik@akdeniz.edu.tr` hesabınızla https://make.powerautomate.com adresine girin.
2. **Create → Instant cloud flow → Skip** adımıyla yeni akış oluşturun.
3. **Tetikleyici (Trigger):** `When an HTTP request is received` ekleyin:
   - *Who can trigger the flow:* **Anyone**
   - *Use sample payload to generate schema* butonuna tıklayıp şu şemayı yapıştırın:
     ```json
     {
       "subject": "[HemodynIQ] Öğrenci (202401045)",
       "instructorEmail": "tipbiyofizik@akdeniz.edu.tr",
       "courseName": "Kardiyovasküler Biyofizik Pratiği",
       "studentName": "Örnek Öğrenci",
       "studentId": "202401045",
       "studentGroup": "Grup A",
       "studentEmail": "ogrenci@ogr.akdeniz.edu.tr",
       "overallProgressPct": 100,
       "completedModules": "9/9",
       "visitedModules": "9/9",
       "totalActiveSeconds": 600,
       "totalActiveTime": "10 dk 0 sn",
       "firstAttemptCorrect": 20,
       "latestCorrect": 22,
       "totalQuestions": 22,
       "firstAttemptScore": "20/22 (%91)",
       "latestScore": "22/22 (%100)",
       "totalQuizAttempts": 24,
       "presetsExplored": "15/41",
       "sliderInteractions": 20,
       "verificationCode": "HIQ-ABCD-1234-5678",
       "reflectionNote": "Öğrenci gözlem notu",
       "submittedAt": "2026-12-13T18:00:00Z",
       "plainText": "Düz metin rapor",
       "htmlReport": "<p>HTML rapor</p>"
     }
     ```
4. **Eylem (Action):** `Office 365 Outlook → Send an email (V2)` ekleyin:
   - **To:** `tipbiyofizik@akdeniz.edu.tr`
   - **Subject:** Dinamik içerikten `subject`
   - **Body:** Code View (`</>`) açıp dinamik içerikten `htmlReport` (veya düz metin için `plainText`) seçin.
   - *(İsteğe bağlı bonus: Aynı akışa **Excel Online → Add a row into a table** ekleyerek tüm öğrencilerin skorlarını tek Excel tablosunda otomatik toplayabilirsiniz!)*
5. Akışı kaydedin, üretilen **HTTP POST URL** adresini `src/config/practicalConfig.js` içindeki `powerAutomateWebhookUrl` alanına yapıştırın.

### İlerleme & Raporlama Testlerini Çalıştırma
```powershell
node tests/progress.test.mjs
```
