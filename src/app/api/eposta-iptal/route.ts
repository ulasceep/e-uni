import { NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { sql } from "@/lib/db";
import { iptalImzasi } from "@/lib/eposta";

/** Tek tıkla abonelikten çıkma: e-postadaki bağlantı (form) ya da e-posta istemcisinin "List-Unsubscribe-Post" isteği */
export async function POST(req: Request) {
  const url = new URL(req.url);
  let u = url.searchParams.get("u") ?? "", t = url.searchParams.get("t") ?? "";
  if (!u || !t) {
    const f = await req.formData().catch(() => null);
    u = String(f?.get("u") ?? ""); t = String(f?.get("t") ?? "");
  }
  const beklenen = /^[0-9a-f-]{36}$/.test(u) ? iptalImzasi(u) : "";
  const gecerli = beklenen.length === t.length && t.length > 0 && timingSafeEqual(Buffer.from(beklenen), Buffer.from(t));
  if (!gecerli) return NextResponse.json({ hata: "Bağlantı geçersiz." }, { status: 400 });
  await sql()`update profiller set eposta_izni = null where id = ${u}`;
  // Formdan geldiyse sonuç sayfasına dön
  if (req.headers.get("content-type")?.includes("form")) return NextResponse.redirect(new URL(`/eposta-iptal?tamam=1`, url.origin), 303);
  return NextResponse.json({ tamam: true });
}
