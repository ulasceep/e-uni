# e-uni
e-uni Ulaş Çepni ,Metehan Argun

Öğrenciler için yapay zeka destekli sınav hazırlık platformu: her bölüm, her ders, her konu için testler, örnek vize/final sınavları ve AI destekli notlar.

## Teknoloji
- Next.js 15 (App Router) + Tailwind CSS
- Claude API (`@anthropic-ai/sdk`): müfredat, test ve not üretimi
- Supabase: Auth (e-posta + şifre) ve Postgres, şema `supabase/migrations/`
- NVİ KPSPublic: T.C. kimlik doğrulama (kişi başı tek hesap)
- PayTR iFrame API: dönemlik (1.000 ₺) ve yıllık (1.600 ₺) üyelik ödemeleri

## Çalıştırma
```bash
npm install
cp .env.example .env.local   # değerleri doldur (bkz. KURULUM.md)
npm run dev
```
Tarayıcıda http://localhost:3000 açın. Kurulum adımları için **[KURULUM.md](KURULUM.md)**.

## Sayfalar
| Yol | Açıklama |
|---|---|
| `/` | Tanıtım sayfası (herkese açık) |
| `/uyelik` | Planlar ve fiyatlar (herkese açık) |
| `/kayit`, `/giris` | TC doğrulamalı kayıt, giriş, şifre sıfırlama |
| `/odeme` | PayTR ile ödeme |
| `/panel` | İlerlemem: üyelik durumu, asistan önerileri, sınav geçmişi, ders bazında başarı |
| `/asistan` | Kişisel asistan: hafta hafta güçlü/zayıf konular, zorluk ve soru tipi analizi, hedefli test önerileri, AI sohbet |
| `/profil` | Profil, şifre değiştirme, hesap silme |
| `/dersler` | Öğrencinin kendi bölümü (üyelik gerekli) |
| `/dersler/[bolum]` | Bölümün dersleri (sınıf/dönem) |
| `/dersler/[bolum]/[ders]` | 14 haftalık müfredat, sınav kapsamı seçimi |
| `/testler` | Ders seçimi ve sınav kurulumu (hafta, zorluk, soru sayısı, süre, soru tipi) |
| `/sinav/[id]` | Süreli sınav ekranı |
| `/sinav/[id]/sonuc` | Puan, hafta bazlı başarı, cevap anahtarı, AI geri bildirimi |
| `/admin` | Yönetim: genel bakış, öğrenciler, ödemeler, paketler, içerik |

