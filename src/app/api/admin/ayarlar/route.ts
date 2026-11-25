import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { AYAR_ALANLARI, ayarlariKaydet } from "@/lib/siteAyarlari";

const Istek = z.object(Object.fromEntries(AYAR_ALANLARI.map((a) => [a.anahtar, z.string().max("cok" in a && a.cok ? 4000 : 200).optional()])));

export async function PATCH(req: Request) {
  if (!(await adminDogrula())) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Bir alan çok uzun." }, { status: 400 });
  await ayarlariKaydet(s.data);
  return NextResponse.json({ tamam: true });
}
