import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { OTURUM_CEREZI } from "@/lib/supabase/ayar";

// Giriş gerektirmeyen sayfalar
const ACIK = ["/", "/uyelik", "/giris", "/kayit", "/kvkk", "/sozlesme", "/sifremi-unuttum", "/auth", "/eposta-iptal", "/rehber"];
const ACIK_API = ["/api/kayit", "/api/giris", "/api/giris/dogrula", "/api/giris/yeniden", "/api/sifre-sifirla", "/api/odeme/bildirim", "/api/durum", "/api/eposta-iptal"];
// Tarayıcının kendiliğinden (çerez/şifre olmadan) istediği dosyalar ve zamanlanmış görevler.
// Zamanlanmış görevler kendi gizli anahtarıyla (CRON_SECRET) korunur.
const HER_ZAMAN_ACIK = ["/manifest.webmanifest", "/sw.js", "/robots.txt", "/sitemap.xml", "/api/ziyaret"];
const herZamanAcikMi = (yol: string) => HER_ZAMAN_ACIK.includes(yol) || yol.startsWith("/api/cron/");

function acikMi(yol: string) {
  if (herZamanAcikMi(yol)) return true;
  if (ACIK_API.some((a) => yol === a)) return true;
  if (yol.startsWith("/api/")) return false;
  return ACIK.some((a) => yol === a || (a !== "/" && yol.startsWith(a + "/")));
}

/**
 * Site kapalı modu: SITE_KAPALI=1 ise ya da zorunlu ayarlar eksikse her sayfa "Çok yakında" sayfasını gösterir.
 * Böylece yapılandırma tamamlanmadan yayına çıkan bir sürüm çökmez; açılış zamanını SITE_KAPALI belirler.
 */
function siteKapaliMi() {
  return (
    process.env.SITE_KAPALI === "1" ||
    !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    !process.env.DATABASE_URL || !process.env.TC_GIZLI_ANAHTAR
  );
}

/** Tarayıcı şifre penceresi (HTTP Basic). Kullanıcı adı önemsiz, sadece şifre kontrol edilir. */
function sifreDogruMu(baslik: string | null, beklenen: string) {
  if (!baslik?.startsWith("Basic ")) return false;
  let cozulen = "";
  try {
    cozulen = new TextDecoder().decode(Uint8Array.from(atob(baslik.slice(6)), (c) => c.charCodeAt(0)));
  } catch {
    return false;
  }
  return sabitZamanliEsit(cozulen.slice(cozulen.indexOf(":") + 1), beklenen);
}

function sabitZamanliEsit(gelen: string, beklenen: string) {
  if (gelen.length !== beklenen.length) return false;
  let fark = 0;
  for (let i = 0; i < gelen.length; i++) fark |= gelen.charCodeAt(i) ^ beklenen.charCodeAt(i);
  return fark === 0;
}

/** Önizleme çerezi: şifrenin kendisi değil, şifreden türetilmiş özet saklanır */
const ONIZLEME_CEREZI = "euni_onizleme";
async function onizlemeCerezi(sifre: string) {
  const ozet = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`e-uni-onizleme:${sifre}`));
  return Array.from(new Uint8Array(ozet), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Önizleme şifre formu (marka renkleriyle, dış dosya gerektirmeyen tek sayfa) */
function onizlemeFormu(hatali: boolean) {
  const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>e-üni önizleme</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f6f8ff;font-family:"Plus Jakarta Sans",system-ui,sans-serif;color:#14215a}
form{box-sizing:border-box;width:min(360px,90vw);background:#fff;border-radius:20px;padding:28px;box-shadow:0 10px 40px rgba(20,33,90,.12)}
h1{margin:0 0 6px;font-size:22px}p{margin:0 0 18px;color:#4b5683;font-size:14px}
input{width:100%;box-sizing:border-box;padding:12px 14px;border:1.5px solid #cfd6f2;border-radius:12px;font-size:16px}
button{margin-top:14px;width:100%;padding:12px;border:0;border-radius:12px;background:rgb(31,108,186);color:#fff;font-size:16px;font-weight:600}
.h{color:#c0392b;font-size:14px;margin:10px 0 0}</style></head><body>
<form method="post" action="/onizleme"><h1>e-üni ekip girişi</h1><p>Site açılmadan önce önizleme için şifreyi girin.</p>
<input type="password" name="sifre" autocomplete="current-password" placeholder="Önizleme şifresi" required autofocus>
${hatali ? '<p class="h">Şifre yanlış, tekrar deneyin.</p>' : ""}<button type="submit">Siteye gir</button></form></body></html>`;
  return new NextResponse(html, {
    status: hatali ? 401 : 200,
    headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex", "cache-control": "no-store" },
  });
}

/** "Çok yakında" sayfasını gösterir; düzen (layout) bu başlığı görünce üst menü ve alt bilgiyi çizmez */
function yakindaSayfasi(req: NextRequest) {
  const hedef = req.nextUrl.clone();
  hedef.pathname = "/yakinda";
  hedef.search = "";
  const basliklar = new Headers(req.headers);
  basliklar.set("x-euni-yakinda", "1");
  const y = NextResponse.rewrite(hedef, { request: { headers: basliklar } });
  y.headers.set("x-robots-tag", "noindex");
  return y;
}

/**
 * CSRF koruması: veri değiştiren API isteklerini yalnızca sitenin kendi sayfalarından kabul eder.
 * Tarayıcılar bu isteklerde her zaman Origin / Sec-Fetch-Site gönderir; başka bir siteden gelen istek reddedilir.
 * PayTR'nin sunucudan sunucuya ödeme bildirimi bu kontrolden muaftır (kendi imzasıyla doğrulanır).
 */
function baskaSitedenMi(req: NextRequest) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return false;
  if (!req.nextUrl.pathname.startsWith("/api/") || req.nextUrl.pathname === "/api/odeme/bildirim") return false;
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return true;
  const kaynak = req.headers.get("origin");
  if (!kaynak) return false;
  try {
    return new URL(kaynak).host !== (req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? req.nextUrl.host);
  } catch {
    return true;
  }
}

export async function middleware(req: NextRequest) {
  if (herZamanAcikMi(req.nextUrl.pathname) && req.nextUrl.pathname.startsWith("/api/cron/")) return NextResponse.next();
  if (baskaSitedenMi(req)) return NextResponse.json({ hata: "İstek reddedildi." }, { status: 403 });
  if (siteKapaliMi()) {
    if (req.nextUrl.pathname.startsWith("/api/")) return NextResponse.json({ hata: "Site henüz hizmette değil." }, { status: 503 });
    return yakindaSayfasi(req);
  }
  // Açılış öncesi mod: SITE_SIFRESI tanımlıysa ziyaretçiler "Çok yakında" sayfasını görür (şifre penceresi çıkmaz).
  // Ekip /onizleme adresinde şifreyi bir kez girer; tarayıcıya 30 günlük önizleme çerezi yazılır ve site tamamen açılır.
  const siteSifresi = process.env.SITE_SIFRESI;
  if (siteSifresi && req.nextUrl.pathname !== "/api/odeme/bildirim" && !herZamanAcikMi(req.nextUrl.pathname)) {
    const beklenenCerez = await onizlemeCerezi(siteSifresi);
    const cerezVar = req.cookies.get(ONIZLEME_CEREZI)?.value === beklenenCerez;
    const sifreVar = sifreDogruMu(req.headers.get("authorization"), siteSifresi);
    if (req.nextUrl.pathname === "/onizleme") {
      // Telefonlarda ve uygulama içi tarayıcılarda şifre penceresi çıkmayabildiği için basit bir şifre formu gösterilir.
      let formSifresiDogru = false;
      if (req.method === "POST") {
        const site = req.headers.get("sec-fetch-site");
        if (site && site !== "same-origin") return new NextResponse("İstek reddedildi.", { status: 403 });
        const gelen = String((await req.formData().catch(() => null))?.get("sifre") ?? "");
        formSifresiDogru = sabitZamanliEsit(gelen, siteSifresi);
        if (!formSifresiDogru) {
          await new Promise((r) => setTimeout(r, 800)); // tahmin denemelerini yavaşlatır
          return onizlemeFormu(true);
        }
      }
      if (!sifreVar && !cerezVar && !formSifresiDogru) return onizlemeFormu(false);
      const ana = req.nextUrl.clone(); ana.pathname = "/"; ana.search = "";
      const y = NextResponse.redirect(ana, 303);
      y.cookies.set(ONIZLEME_CEREZI, beklenenCerez, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 30 });
      return y;
    }
    if (!cerezVar && !sifreVar) {
      if (req.nextUrl.pathname.startsWith("/api/")) return NextResponse.json({ hata: "Çok yakında açılıyoruz." }, { status: 503 });
      return yakindaSayfasi(req);
    }
  }

  let yanit = NextResponse.next({ request: req });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const anahtar = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  const supabase = createServerClient(url, anahtar, {
    cookieOptions: OTURUM_CEREZI,
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll(liste, basliklar) {
        for (const { name, value } of liste) req.cookies.set(name, value);
        yanit = NextResponse.next({ request: req });
        for (const { name, value, options } of liste) yanit.cookies.set(name, value, options);
        for (const [k, v] of Object.entries(basliklar ?? {})) yanit.headers.set(k, v);
      },
    },
  });

  // Oturumu tazeler (süresi dolan token yenilenir). getClaims token imzasını yerel olarak
  // (önbelleklenen açık anahtarla) doğrular; her istekte Supabase'e ağ isteği atmaz.
  const { data } = await supabase.auth.getClaims();
  const kullaniciVar = Boolean(data?.claims?.sub);
  const yol = req.nextUrl.pathname;

  if (!kullaniciVar && !acikMi(yol)) {
    if (yol.startsWith("/api/")) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
    const hedef = req.nextUrl.clone();
    hedef.pathname = "/giris";
    hedef.search = `?sonra=${encodeURIComponent(yol + req.nextUrl.search)}`;
    return NextResponse.redirect(hedef);
  }
  return yanit;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
