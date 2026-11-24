# e-üni Kurulum Rehberi

> **Site kapalı modu:** `SITE_KAPALI=1` tanımlıysa **veya** zorunlu ayarlardan biri (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `DATABASE_URL`, `TC_GIZLI_ANAHTAR`) eksikse tüm sayfalar "Çok yakında" sayfasını gösterir. Her şey hazır olduğunda Vercel'de `SITE_KAPALI` değişkenini silip yeniden deploy edin.

## 0. Özel test (yayına çıkmadan ekip olarak denemek)
Site herkese açılmadan sadece sizin kullanabileceğiniz bir şekilde canlıda denemek için:

1. Aşağıdaki **1. ve 2. adımları** yap (Supabase SQL + Vercel değişkenleri). Ödeme için PayTR gerekmez; üyeliği admin panelinden manuel verirsiniz.
2. Vercel'e ekle:
   - `SITE_SIFRESI` = ekibe vereceğiniz bir şifre. Siteye girerken tarayıcı şifre sorar; kullanıcı adı alanına herhangi bir şey yazılabilir.
   - `NVI_DOGRULAMA` = `kapali` (isteğe bağlı). NVİ servisi Vercel'in yurt dışı sunucularından yanıt vermezse kayıt yapılamaz; test sürecinde bununla kontrol atlanır. **Sadece site şifreliyken geçerlidir**, şifre kaldırılınca NVİ kontrolü otomatik devreye girer.
   - `SITE_KAPALI` varsa **sil**.
3. Supabase > **Authentication > Sign In / Providers > Email** bölümünde **"Confirm email" kapat**. Supabase'in ücretsiz e-posta servisi yalnızca proje ekibinin adreslerine e-posta gönderir; açık kalırsa diğer test hesapları onay e-postası alamaz. Yayından önce kendi SMTP'nizi bağlayıp tekrar açın.
4. Redeploy → siteye girip üye ol → 3. adımla kendini admin yap → Yönetim > Öğrenciler'den test hesaplarına manuel üyelik ver.

**Yayına alırken:** `SITE_SIFRESI` ve `NVI_DOGRULAMA` değişkenlerini silin, "Confirm email"i SMTP ile birlikte açın.

## 1. Supabase veritabanı
1. Supabase panelinde **SQL Editor** sayfasını aç.
2. **Yeni kurulum:** `supabase/kurulum/1-tablolar.sql` dosyasının tamamını yapıştırıp **Run** de (tüm tablolar tek dosyada).
   **Mevcut kurulumu güncelleme:** yalnızca `supabase/kurulum/2-guncelleme-calisma-araclari.sql` dosyasını çalıştır
   (yanlış defteri, sınav takvimi, çalışma planı, telefon bildirimleri). İki kez çalıştırmak sorun çıkarmaz.
   Kontrol: `https://SENIN-SITEN/api/durum` sayfası (test modunda veya admin girişliyken) eksik adımı söyler.
3. **Authentication > Sign In / Providers > Email**: "Confirm email" açık kalsın (önerilen).
4. **Authentication > URL Configuration**:
   - Site URL: `https://SENIN-SITEN.vercel.app`
   - Redirect URLs: `https://SENIN-SITEN.vercel.app/auth/callback`
5. Supabase'in ücretsiz e-posta servisi saatte birkaç e-postayla sınırlıdır. Canlıda **Authentication > Emails > SMTP Settings** bölümünden kendi SMTP'ni (ör. Resend, Brevo) bağla.

## 2. Vercel ortam değişkenleri
`.env.example` dosyasındaki tüm değişkenleri **Vercel > Settings > Environment Variables** bölümüne ekle (Production and Preview). Sonra **Deployments > Redeploy**.

- `DATABASE_URL`: Supabase > **Connect** > **Transaction pooler** adresi (6543 portu).
- `TC_GIZLI_ANAHTAR`: Bir kez üret, sonra **asla değiştirme**. Değişirse aynı TC ile ikinci hesap açılabilir.

### Telefon bildirimleri (isteğe bağlı)
Öğrencilere her sabah 09:00'da "sınavına 3 gün kaldı · bugün 2 görevin var" bildirimi gider.
1. Siteye admin olarak gir → **Yönetim → Genel bakış → 🔔 Telefon bildirimleri → Anahtarları üret**.
2. Çıkan üç değeri Vercel'e ekle: `NEXT_PUBLIC_VAPID_PUBLIC_KEY` (Config), `VAPID_PRIVATE_KEY` ve `CRON_SECRET` (Secret).
3. Redeploy. Zamanlayıcı `vercel.json` içinde tanımlıdır; Vercel kendisi çağırır.
4. iPhone'da bildirim için öğrencinin siteyi Safari'den **Ana Ekrana Ekle** ile kurması gerekir (iOS 16.4+). Android ve masaüstünde doğrudan çalışır.

## 3. Kendini admin yap
Siteye normal şekilde üye ol, sonra Supabase SQL Editor'de şunu çalıştır:
```sql
update profiller set rol = 'admin'
where id = (select id from auth.users where email = 'SENIN@EPOSTAN.com');
```
Admin üyelik almadan tüm bölümlere erişir. Menüde **Yönetim** bağlantısı görünür:
- **Genel bakış:** öğrenci, aktif üye, gelir, sınav sayıları ve son 30 gün grafikleri
- **Öğrenciler:** arama, filtre, öğrenci detayı, manuel üyelik verme/sonlandırma, yönetici yapma
- **Ödemeler:** tüm ödemeler ve durumları
- **Paketler:** paket ekleme, fiyat/süre değiştirme, satıştan kaldırma, öne çıkarma
- **İçerik:** hazır içeriği yükleme (`icerik/` klasörü, bkz. `icerik/README.md`), konu başlıklarından müfredat üretme, ders ekleme

## 4. PayTR
1. PayTR Mağaza Paneli > **Bilgi**: Merchant ID, Key ve Salt değerlerini Vercel'e ekle.
2. **Ayarlar > Bildirim URL**: `https://SENIN-SITEN.vercel.app/api/odeme/bildirim`
3. Önce `PAYTR_TEST_MODE=1` ile test kartlarıyla dene. Sorun yoksa `0` yap.
4. PayTR değişkenleri yoksa ödeme sayfası "yakında / havale" mesajı gösterir.

## 5. Yasal metinler
`/kvkk` ve `/sozlesme` sayfaları **taslaktır**. Köşeli parantezli alanları doldur ve bir hukukçuya kontrol ettir.

## Yerel demo (Supabase hesabı olmadan)
```bash
# 1) Yerel Postgres'e şemayı uygula
psql "$DATABASE_URL" -f scripts/yerel-supabase-taklit.sql
for f in supabase/migrations/*.sql; do psql "$DATABASE_URL" -f "$f"; done
# 2) Sahte Auth / NVİ / PayTR servisleri
node scripts/test/sahte-servisler.mjs &
# 3) Uygulama
npm run build && npx next start -p 3100 &
# 4) Örnek veri: admin@demo.co, mehmet@demo.co, zeynep@demo.co (şifre: demo1234)
node scripts/test/demo-veri.mjs
```

## Yerel geliştirme
```bash
npm install
cp .env.example .env.local   # değerleri doldur
npm run dev
```
Supabase hesabı olmadan test etmek için: `scripts/yerel-supabase-taklit.sql` + migration'ı yerel Postgres'e uygula, `node scripts/test/sahte-servisler.mjs` ile sahte Auth/NVİ/PayTR servislerini başlat (ayrıntılar dosyaların başında).
