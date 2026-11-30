import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { adminDogrula } from "@/lib/admin";
import { eksikAyarlar } from "@/lib/siteAyarlari";
import { nviDogrula } from "@/lib/tc";

export const dynamic = "force-dynamic";

// Kurulum teşhis sayfası: ayarların ve bağlantıların durumunu düz yazıyla gösterir.
// Hiçbir gizli değeri göstermez. Yalnızca özel test modunda (site şifreliyken) veya adminlere açıktır.
export async function GET() {
  const testModu = Boolean(process.env.SITE_SIFRESI);
  if (!testModu && !(await adminDogrula().catch(() => false))) return new NextResponse("Bulunamadı", { status: 404 });

  const satir: string[] = ["e-üni kurulum durumu", ""];
  const ok = (m: string) => satir.push(`✓ ${m}`);
  const no = (m: string) => satir.push(`✗ ${m}`);

  // 1) Ortam değişkenleri
  satir.push("— Vercel değişkenleri —");
  const ad = ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY", "DATABASE_URL", "TC_GIZLI_ANAHTAR", "SITE_SIFRESI", "RESEND_API_KEY", "EPOSTA_GONDEREN"];
  for (const a of ad) (process.env[a] ? ok : no)(`${a} ${process.env[a] ? "tanımlı" : "TANIMLI DEĞİL"}`);
  const tc = process.env.TC_GIZLI_ANAHTAR ?? "";
  if (tc && tc.length < 32) no(`TC_GIZLI_ANAHTAR ${tc.length} karakter; en az 32 olmalı`);
  else if (tc) ok(`TC_GIZLI_ANAHTAR uzunluğu yeterli (${tc.length})`);
  if (process.env.NVI_DOGRULAMA) no("NVI_DOGRULAMA artık kullanılmıyor (kimlik doğrulaması her zaman açık); Vercel'den silebilirsiniz");
  if (!(process.env.RESEND_API_KEY && process.env.EPOSTA_GONDEREN)) no("E-posta gönderimi kurulmadı: e-posta kodu gönderilemediği için GİRİŞ VE KAYIT KAPALI (RESEND_API_KEY ve EPOSTA_GONDEREN gerekli)");
  else ok("E-posta kodlu kayıt/giriş açık");

  // NVİ kimlik servisi erişimi (geçerli biçimde ama gerçek olmayan bir kimlikle sorgu: "false" dönmesi erişimin çalıştığını gösterir)
  try {
    await nviDogrula({ tc: "10000000146", ad: "DENEME", soyad: "DENEME", dogumYili: 1990 });
    ok(`NVİ kimlik doğrulama servisine erişiliyor${process.env.NVI_ARACI_ANAHTAR ? " (Türkiye'deki aracı sunucu üzerinden)" : ""}`);
  } catch (e) {
    const ayrinti = (e as { ayrinti?: string }).ayrinti;
    no(`NVİ kimlik doğrulama servisine erişilemiyor: ${(e as Error).message}${ayrinti ? ` (${ayrinti})` : ""}`);
    satir.push("  → Kayıtlar engellenmez; kimliği doğrulanamayanlar yönetim panelinde 'elle kontrol' listesine düşer.");
    if (!process.env.NVI_ARACI_ANAHTAR) satir.push("  → NVİ yurt dışı bağlantılarını kabul etmiyor. Türkiye'deki aracı sunucuyu kurun: scripts/nvi-araci/KURULUM.md (NVI_SERVIS_URL, NVI_YABANCI_SERVIS_URL, NVI_ARACI_ANAHTAR).");
    else satir.push("  → Aracı sunucu tanımlı ama yanıt vermiyor: sunucunun açık olduğunu ve https://.../saglik adresinin \"ok\" döndüğünü kontrol edin.");
  }

  const supaUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").trim();
  if (supaUrl && !/^https:\/\/[a-z0-9]+\.supabase\.co\/?$/.test(supaUrl)) no("NEXT_PUBLIC_SUPABASE_URL biçimi beklenenden farklı (https://xxxx.supabase.co olmalı)");

  const dbUrl = process.env.DATABASE_URL ?? "";
  if (dbUrl) {
    if (!/^postgres(ql)?:\/\//.test(dbUrl)) no("DATABASE_URL postgresql:// ile başlamalı");
    if (/\[|\]/.test(dbUrl)) no("DATABASE_URL içinde köşeli parantez var: [YOUR-PASSWORD] kısmı şifreyle değiştirilmemiş");
    if (/\s/.test(dbUrl)) no("DATABASE_URL içinde boşluk var");
    if (!dbUrl.includes(":6543/")) no("DATABASE_URL Transaction pooler adresi değil gibi (6543 portu bekleniyordu)");
    try {
      const u = new URL(dbUrl);
      const sifre = decodeURIComponent(u.password);
      if (!sifre) no("DATABASE_URL içinde şifre yok");
      else if (/[@#/?%:\s]/.test(sifre)) no("Veritabanı şifresinde @ # / ? % : gibi işaretler var; yalnızca harf ve rakamdan oluşan yeni bir şifre üretin");
    } catch {
      no("DATABASE_URL okunamadı (adres bozuk; büyük ihtimalle şifredeki bir işaret yüzünden)");
    }
  }

  // 2) Veritabanı
  satir.push("", "— Veritabanı —");
  try {
    const db = sql();
    await Promise.race([db`select 1`, new Promise((_, r) => setTimeout(() => r(Object.assign(new Error("zaman aşımı"), { code: "ZAMAN" })), 12000))]);
    ok("Bağlantı başarılı");
    const [t] = await db`select to_regclass('public.profiller') is not null as profiller, to_regclass('public.paketler') is not null as paketler,
      exists (select 1 from information_schema.columns where table_name = 'sorular' and column_name = 'aktif') as icerik`;
    if (t.profiller && t.paketler && t.icerik) ok("Tablolar kurulmuş");
    else no("Tablolar eksik: supabase/kurulum/1-tablolar.sql SQL Editor'da çalıştırılmamış veya yarım kalmış");
    const [g] = await db`select to_regclass('public.yanlis_defteri') is not null and to_regclass('public.sinav_takvimi') is not null
      and to_regclass('public.push_abonelikleri') is not null as tamam`;
    if (g.tamam) ok("Güncelleme tabloları kurulmuş (yanlış defteri, takvim, bildirimler)");
    else no("Güncelleme eksik: supabase/kurulum/2-guncelleme-calisma-araclari.sql dosyasını SQL Editor'da çalıştırın");
    const [n] = await db`select to_regclass('public.kisisel_notlar') is not null and to_regclass('public.not_parcalari') is not null as tamam`;
    if (n.tamam) ok("Not asistanı tabloları kurulmuş");
    else no("Güncelleme eksik: supabase/kurulum/3-guncelleme-not-asistani.sql dosyasını SQL Editor'da çalıştırın");
    const [gv] = await db`select to_regclass('public.hiz_sayaclari') is not null as tamam`;
    if (gv.tamam) ok("Güvenlik güncellemesi kurulmuş (deneme sınırları)");
    else no("Güncelleme eksik: supabase/kurulum/4-guncelleme-guvenlik.sql dosyasını SQL Editor'da çalıştırın");
    const [kp] = await db`select to_regclass('public.kampus_gonderiler') is not null and to_regclass('public.kampus_sikayetler') is not null as tamam`;
    if (kp.tamam) ok("Kampüs tabloları kurulmuş");
    else no("Güncelleme eksik: supabase/kurulum/5-guncelleme-kampus.sql dosyasını SQL Editor'da çalıştırın");
    const [kpp] = await db`select to_regclass('public.kampus_puanlar') is not null as tamam`;
    if (kpp.tamam) ok("Kampüs yıldız puanlama kurulmuş");
    else no("Güncelleme eksik: supabase/kurulum/6-guncelleme-kampus-puan.sql dosyasını SQL Editor'da çalıştırın");
    const [ki] = await db`select to_regclass('public.katalog_istekleri') is not null as tamam`;
    if (ki.tamam) ok("“Listede yok” bildirimleri kurulmuş");
    else no("Güncelleme eksik: supabase/kurulum/7-guncelleme-katalog-istekleri.sql dosyasını SQL Editor'da çalıştırın");
    const [la] = await db`select to_regclass('public.site_ayarlari') is not null and to_regclass('public.kampus_gorselleri') is not null as tamam`;
    if (la.tamam) {
      ok("Açılış güncellemesi kurulmuş (satış ayarı, duyurular, fotoğraflar, okul e-postası)");
      const eksik = await eksikAyarlar();
      if (eksik.length) no(`Şirket bilgileri eksik (Yönetim > Ayarlar): ${eksik.join(", ")}`);
      else ok("Şirket bilgileri dolu");
    } else no("Güncelleme eksik: supabase/kurulum/8-guncelleme-acilis.sql dosyasını SQL Editor'da çalıştırın");
    const [ok9] = await db`select exists (select 1 from pg_proc where proname = 'profil_sabit_alanlar' and prosrc like '%Üniversite değiştirilemez%') as tamam`;
    if (ok9.tamam) ok("Okul bilgisi kilidi kurulmuş");
    else no("Güncelleme eksik: supabase/kurulum/9-guncelleme-okul-kilidi.sql dosyasını SQL Editor'da çalıştırın");
    try {
      await db`select count(*) from auth.sessions where false`;
      ok("Oturum tablosuna erişim var (aynı anda en fazla 2 cihaz kuralı çalışır)");
    } catch {
      no("auth.sessions tablosuna erişilemiyor: 2 cihaz sınırı devre dışı (site çalışmaya devam eder)");
    }
    if (t.profiller) {
      const [s] = await db`select (select count(*) from profiller)::int as uye, (select count(*) from profiller where rol = 'admin')::int as admin,
        (select count(*) from sorular where aktif)::int as soru`;
      satir.push(`  Üye: ${s.uye} · Admin: ${s.admin} · Soru: ${s.soru}`);
    }
  } catch (e) {
    const err = e as { code?: string; message?: string };
    const m = err.message ?? "";
    if (err.code === "28P01" || /password authentication failed/i.test(m)) no("Bağlantı reddedildi: veritabanı şifresi yanlış");
    else if (/tenant or user not found/i.test(m)) no("Bağlantı reddedildi: kullanıcı adı/proje bulunamadı (DATABASE_URL'i Connect > Transaction pooler'dan yeniden kopyalayın)");
    else if (err.code === "ENOTFOUND" || /getaddrinfo/i.test(m)) no("Sunucu adresi bulunamadı: DATABASE_URL'deki adres yanlış");
    else if (err.code === "ZAMAN" || /timeout|ETIMEDOUT|CONNECT_TIMEOUT/i.test(m)) no("Bağlantı zaman aşımına uğradı: adres/port yanlış olabilir (6543 portlu pooler adresi kullanın)");
    else no(`Bağlantı hatası: ${err.code ?? ""} ${m.slice(0, 160)}`);
  }

  // 3) Supabase Auth
  satir.push("", "— Supabase Auth —");
  if (supaUrl && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const r = await fetch(`${supaUrl.replace(/\/$/, "")}/auth/v1/settings`, { headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY }, cache: "no-store" });
      if (r.ok) {
        const j = (await r.json()) as { mailer_autoconfirm?: boolean; external?: { email?: boolean } };
        ok("Auth servisine erişildi, anahtar geçerli");
        if (j.external?.email === false) no("E-posta ile giriş kapalı (Authentication > Sign In / Providers > Email açık olmalı)");
        if (j.mailer_autoconfirm) ok("Confirm email kapalı (test için doğru)");
        else no("Confirm email AÇIK: Authentication > Sign In / Providers > Email > Confirm email kapatılmalı");
      } else if (r.status === 401 || r.status === 403) no("Auth anahtarı reddedildi: NEXT_PUBLIC_SUPABASE_ANON_KEY yanlış ya da başka projeye ait");
      else no(`Auth servisi ${r.status} döndü`);
    } catch {
      no("Auth servisine ulaşılamadı: NEXT_PUBLIC_SUPABASE_URL yanlış olabilir");
    }
  }

  // 4) Telefon bildirimleri (isteğe bağlı)
  satir.push("", "— Telefon bildirimleri (isteğe bağlı) —");
  const vapid = Boolean(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY);
  (vapid ? ok : no)(vapid ? "Bildirim anahtarları tanımlı" : "Bildirim anahtarları yok (Yönetim > Genel bakış > Telefon bildirimleri kartından üretilir)");
  (process.env.CRON_SECRET ? ok : no)(process.env.CRON_SECRET ? "Sabah hatırlatma zamanlayıcısı (CRON_SECRET) tanımlı" : "CRON_SECRET yok: sabah hatırlatmaları gönderilmez");

  // 5) Yapay zeka (isteğe bağlı)
  satir.push("", "— Yapay zeka: not asistanı ve sohbet (isteğe bağlı) —");
  const anahtar = process.env.ANTHROPIC_API_KEY ?? "";
  if (!anahtar) no("ANTHROPIC_API_KEY yok: not asistanı ve asistan sohbeti kapalı");
  else if (!anahtar.startsWith("sk-ant-")) no("ANTHROPIC_API_KEY biçimi beklenenden farklı (sk-ant- ile başlamalı)");
  else ok("ANTHROPIC_API_KEY tanımlı");

  // 6) E-posta servisi (isteğe bağlı)
  satir.push("", "— E-posta: duyurular ve okul e-postası doğrulaması (isteğe bağlı) —");
  if (process.env.RESEND_API_KEY && process.env.EPOSTA_GONDEREN) ok("RESEND_API_KEY ve EPOSTA_GONDEREN tanımlı");
  else no("RESEND_API_KEY / EPOSTA_GONDEREN yok: duyuru e-postası ve okul e-postası doğrulaması kapalı");

  satir.push("", "Değişiklik yaptıktan sonra Vercel'de Redeploy yapmayı unutmayın.");
  return new NextResponse(satir.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
}
