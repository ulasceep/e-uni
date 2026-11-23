# e-üni Kurulum Rehberi

## 1. Supabase veritabanı
1. Supabase panelinde **SQL Editor** sayfasını aç.
2. `supabase/migrations/20261123000000_baslangic.sql` dosyasının tamamını yapıştırıp **Run** de.
3. **Authentication > Sign In / Providers > Email**: "Confirm email" açık kalsın (önerilen).
4. **Authentication > URL Configuration**:
   - Site URL: `https://SENIN-SITEN.vercel.app`
   - Redirect URLs: `https://SENIN-SITEN.vercel.app/auth/callback`
5. Supabase'in ücretsiz e-posta servisi saatte birkaç e-postayla sınırlıdır. Canlıda **Authentication > Emails > SMTP Settings** bölümünden kendi SMTP'ni (ör. Resend, Brevo) bağla.

## 2. Vercel ortam değişkenleri
`.env.example` dosyasındaki tüm değişkenleri **Vercel > Settings > Environment Variables** bölümüne ekle (Production and Preview). Sonra **Deployments > Redeploy**.

- `DATABASE_URL`: Supabase > **Connect** > **Transaction pooler** adresi (6543 portu).
- `TC_GIZLI_ANAHTAR`: Bir kez üret, sonra **asla değiştirme**. Değişirse aynı TC ile ikinci hesap açılabilir.

## 3. Kendini admin yap
Siteye normal şekilde üye ol, sonra Supabase SQL Editor'de şunu çalıştır:
```sql
update profiller set rol = 'admin'
where id = (select id from auth.users where email = 'SENIN@EPOSTAN.com');
```
Admin üyelik almadan tüm bölümlere erişir. Menüde **Yönetim** bağlantısı görünür. Buradan müfredat üretebilir, ders ekleyebilir ve havale/EFT ödemeleri için manuel üyelik verebilirsin.

## 4. PayTR
1. PayTR Mağaza Paneli > **Bilgi**: Merchant ID, Key ve Salt değerlerini Vercel'e ekle.
2. **Ayarlar > Bildirim URL**: `https://SENIN-SITEN.vercel.app/api/odeme/bildirim`
3. Önce `PAYTR_TEST_MODE=1` ile test kartlarıyla dene. Sorun yoksa `0` yap.
4. PayTR değişkenleri yoksa ödeme sayfası "yakında / havale" mesajı gösterir.

## 5. Yasal metinler
`/kvkk` ve `/sozlesme` sayfaları **taslaktır**. Köşeli parantezli alanları doldur ve bir hukukçuya kontrol ettir.

## Yerel geliştirme
```bash
npm install
cp .env.example .env.local   # değerleri doldur
npm run dev
```
Supabase hesabı olmadan test etmek için: `scripts/yerel-supabase-taklit.sql` + migration'ı yerel Postgres'e uygula, `node scripts/test/sahte-servisler.mjs` ile sahte Auth/NVİ/PayTR servislerini başlat (ayrıntılar dosyaların başında).
