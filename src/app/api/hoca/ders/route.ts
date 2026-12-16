import { NextResponse } from "next/server";
import { z } from "zod";
import { oturumGetir } from "@/lib/uyelik";
import { dersGetir } from "@/lib/depo";
import { canliDersGuncelle, canliDersOlustur, hocaGetir } from "@/lib/canliDers";

const Baglanti = z.string().trim().max(500).regex(/^https:\/\/\S+$/, "baglanti");
const Yeni = z.object({
  dersId: z.string().min(1).max(120),
  baslik: z.string().trim().min(3).max(120),
  aciklama: z.string().trim().max(1000).default(""),
  baslangic: z.string().datetime({ offset: true }),
  sureDk: z.number().int().min(30).max(240),
  kapasite: z.number().int().min(1).max(500),
  baglanti: Baglanti,
});
const Degisiklik = z.union([
  z.object({ id: z.string().uuid(), baglanti: Baglanti }),
  z.object({ id: z.string().uuid(), iptal: z.literal(true) }),
]);

async function onayliHoca() {
  const oturum = await oturumGetir();
  if (!oturum?.profil) return null;
  const hoca = await hocaGetir(oturum.kullaniciId);
  return hoca?.durum === "onayli" ? hoca : null;
}

const hataMesaji = (alan: unknown) =>
  alan === "baglanti" ? "Ders bağlantısı https:// ile başlamalı (Zoom, Google Meet, Teams)." : alan === "baslik" ? "Başlık 3-120 karakter olmalı." : "Formu kontrol et.";

/** Onaylı hoca yeni canlı ders açar */
export async function POST(req: Request) {
  const hoca = await onayliHoca();
  if (!hoca) return NextResponse.json({ hata: "Ders açmak için onaylı hoca olmalısın." }, { status: 403 });
  const s = Yeni.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: hataMesaji(s.error.issues[0]?.path[0]) }, { status: 400 });
  const ders = await dersGetir(s.data.dersId);
  if (!ders || ders.bolumId !== hoca.bolumId) return NextResponse.json({ hata: "Bu ders senin bölümünün listesinde yok." }, { status: 400 });
  const baslangic = new Date(s.data.baslangic);
  const fark = baslangic.getTime() - Date.now();
  if (fark < 60 * 60_000) return NextResponse.json({ hata: "Ders en az 1 saat sonrasına planlanmalı (öğrenciler kaydolabilsin)." }, { status: 400 });
  if (fark > 90 * 86_400_000) return NextResponse.json({ hata: "En fazla 90 gün sonrasına ders açabilirsin." }, { status: 400 });
  const id = await canliDersOlustur(hoca.kullaniciId, { ...s.data, bolumId: hoca.bolumId, baslangic });
  return NextResponse.json({ id });
}

/** Hoca kendi dersinin bağlantısını değiştirir ya da dersi iptal eder */
export async function PATCH(req: Request) {
  const hoca = await onayliHoca();
  if (!hoca) return NextResponse.json({ hata: "Yetkisiz." }, { status: 403 });
  const s = Degisiklik.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: hataMesaji(s.error.issues[0]?.path[0]) }, { status: 400 });
  const tamam = await canliDersGuncelle(hoca.kullaniciId, s.data.id, "iptal" in s.data ? { iptal: true } : { baglanti: s.data.baglanti });
  if (!tamam) return NextResponse.json({ hata: "Ders bulunamadı ya da artık değiştirilemez (başlamış veya bitmiş)." }, { status: 400 });
  return NextResponse.json({ tamam: true });
}
