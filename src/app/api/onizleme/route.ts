import { NextResponse, type NextRequest } from "next/server";
import { hizSiniri, istemciIp } from "@/lib/hizSiniri";
import { ONIZLEME_CEREZI, onizlemeCerezi, onizlemeSifresi, sabitZamanliEsit } from "@/lib/onizleme";

export const dynamic = "force-dynamic";

// /onizleme sayfasındaki şifre formu buraya gönderilir; doğruysa 30 günlük önizleme çerezi yazılır.
export async function POST(req: NextRequest) {
  const sifre = onizlemeSifresi();
  const hedef = (yol: string) => new URL(yol, req.url);
  if (!sifre) return NextResponse.redirect(hedef("/"), 303);
  const form = await req.formData().catch(() => null);
  const gelen = String(form?.get("sifre") ?? "").trim();
  if (!(await hizSiniri("onizleme", istemciIp(req), 10, 900))) return NextResponse.redirect(hedef("/onizleme?hata=1"), 303);
  if (!sabitZamanliEsit(gelen, sifre)) {
    await new Promise((r) => setTimeout(r, 800)); // tahmin denemelerini yavaşlatır
    return NextResponse.redirect(hedef("/onizleme?hata=1"), 303);
  }
  const y = NextResponse.redirect(hedef("/"), 303);
  y.cookies.set(ONIZLEME_CEREZI, await onizlemeCerezi(sifre), {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 30,
  });
  return y;
}
