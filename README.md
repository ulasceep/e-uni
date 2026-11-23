# e-uni
e-uni Ulaş Çepni ,Metehan Argun

Öğrenciler için yapay zeka destekli sınav hazırlık platformu: her bölüm, her ders, her konu için testler, örnek vize/final sınavları ve AI destekli notlar.

## Teknoloji
- Next.js 15 (App Router) + Tailwind CSS
- Claude API (`@anthropic-ai/sdk`): müfredat, test ve not üretimi
- Supabase (planlanan): üyelik ve veritabanı, şema `supabase/sema.sql`

## Çalıştırma
```bash
npm install
cp .env.example .env.local   # ANTHROPIC_API_KEY ve ADMIN_SIFRE doldur
npm run dev
```
Tarayıcıda http://localhost:3000 açın. Yönetim paneli: `/admin`.

## Sayfalar
| Yol | Açıklama |
|---|---|
| `/` | Ana sayfa |
| `/dersler` | Fakülte → bölüm listesi |
| `/dersler/[bolum]` | Bölümün dersleri (sınıf/dönem) |
| `/dersler/[bolum]/[ders]` | 14 haftalık müfredat, sınav kapsamı seçimi |
| `/testler` | Ders seçimi ve sınav kurulumu (hafta, zorluk, soru sayısı, süre, soru tipi) |
| `/sinav/[id]` | Süreli sınav ekranı |
| `/sinav/[id]/sonuc` | Puan, hafta bazlı başarı, cevap anahtarı, AI geri bildirimi |
| `/admin` | Konu başlıklarından AI ile müfredat üretme, ders ekleme |

> Not: Veriler şimdilik `.veri/depo.json` dosyasında tutulur (yerel geliştirme). Kalıcı depolama için Supabase'e geçilecek.
