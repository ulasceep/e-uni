import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Giriş gerektirmeyen sayfalar
const ACIK = ["/", "/uyelik", "/giris", "/kayit", "/kvkk", "/sozlesme", "/sifremi-unuttum", "/auth"];
const ACIK_API = ["/api/kayit", "/api/giris", "/api/sifre-sifirla", "/api/odeme/bildirim"];

function acikMi(yol: string) {
  if (ACIK_API.some((a) => yol === a)) return true;
  if (yol.startsWith("/api/")) return false;
  return ACIK.some((a) => yol === a || (a !== "/" && yol.startsWith(a + "/")));
}

export async function middleware(req: NextRequest) {
  let yanit = NextResponse.next({ request: req });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anahtar = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anahtar) {
    return acikMi(req.nextUrl.pathname) ? yanit : new NextResponse("Sunucu yapılandırması eksik (Supabase).", { status: 503 });
  }

  const supabase = createServerClient(url, anahtar, {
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

  // Oturumu tazeler (süresi dolan token yenilenir)
  const { data } = await supabase.auth.getUser();
  const yol = req.nextUrl.pathname;

  if (!data.user && !acikMi(yol)) {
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
