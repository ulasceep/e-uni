import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { bolumGetir, dersEkle, konuBasliklariniGuncelle, dersGetir } from "@/lib/depo";

const slug = (s: string) =>
  s.toLocaleLowerCase("tr").replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const YeniDers = z.object({
  bolumId: z.string().min(1),
  kod: z.string().trim().min(2).max(12),
  ad: z.string().trim().min(2).max(120),
  sinif: z.number().int().min(1).max(4),
  donem: z.enum(["Güz", "Bahar"]),
  konuBasliklari: z.array(z.string().trim().min(1)).min(1).max(60),
});

const Guncelle = z.object({ dersId: z.string().min(1), konuBasliklari: z.array(z.string().trim().min(1)).min(1).max(60) });

export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const sonuc = YeniDers.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "Eksik veya hatalı alan var." }, { status: 400 });
  const v = sonuc.data;
  if (!(await bolumGetir(v.bolumId))) return NextResponse.json({ hata: "Bölüm bulunamadı." }, { status: 400 });
  const id = `${v.bolumId}-${slug(v.kod)}-${slug(v.ad)}`;
  try {
    await dersEkle({ id, ...v });
  } catch (e) {
    return NextResponse.json({ hata: (e as Error).message }, { status: 409 });
  }
  await yonetimKaydi(yonetici, "ders-ekle", id, { ad: v.ad, bolumId: v.bolumId });
  return NextResponse.json({ tamam: true, id });
}

export async function PUT(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const sonuc = Guncelle.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "En az bir konu başlığı girin." }, { status: 400 });
  if (!(await dersGetir(sonuc.data.dersId))) return NextResponse.json({ hata: "Ders bulunamadı." }, { status: 404 });
  await konuBasliklariniGuncelle(sonuc.data.dersId, sonuc.data.konuBasliklari);
  await yonetimKaydi(yonetici, "konu-basliklari", sonuc.data.dersId, { adet: sonuc.data.konuBasliklari.length });
  return NextResponse.json({ tamam: true });
}
