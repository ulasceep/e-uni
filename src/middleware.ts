import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { OTURUM_CEREZI } from "@/lib/supabase/ayar";

// Giriş gerektirmeyen sayfalar
const ACIK = ["/", "/uyelik", "/giris", "/kayit", "/kvkk", "/sozlesme", "/sifremi-unuttum", "/auth", "/eposta-iptal", "/rehber"];
const ACIK_API = ["/api/kayit", "/api/giris", "/api/giris/dogrula", "/api/giris/yeniden", "/api/sifre-sifirla", "/api/odeme/bildirim", "/api/durum", "/api/eposta-iptal"];
// Tarayıcının kendiliğinden (çerez/şifre olmadan) istediği dosyalar ve zamanlanmış görevler.
// Zamanlanmış görevler kendi gizli anahtarıyla (CRON_SECRET) korunur.
const HER_ZAMAN_ACIK = ["/manifest.webmanifest", "/sw.js", "/robots.txt", "/sitemap.xml"];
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
  const gelen = cozulen.slice(cozulen.indexOf(":") + 1);
  if (gelen.length !== beklenen.length) return false;
  let fark = 0;
  for (let i = 0; i < gelen.length; i++) fark |= gelen.charCodeAt(i) ^ beklenen.charCodeAt(i);
  return fark === 0;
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
    const hedef = req.nextUrl.clone();
    hedef.pathname = "/yakinda";
    hedef.search = "";
    return NextResponse.rewrite(hedef, { headers: { "x-robots-tag": "noindex" } });
  }
  // Özel test modu: SITE_SIFRESI tanımlıysa site tarayıcı şifresiyle korunur (PayTR bildirimi hariç)
  const siteSifresi = process.env.SITE_SIFRESI;
  if (siteSifresi && req.nextUrl.pathname !== "/api/odeme/bildirim" && !herZamanAcikMi(req.nextUrl.pathname) && !sifreDogruMu(req.headers.get("authorization"), siteSifresi)) {
    return new NextResponse("Bu site şu an özel test aşamasında.", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="e-uni test", charset="UTF-8"', "x-robots-tag": "noindex" },
    });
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
