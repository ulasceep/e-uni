import { NextResponse } from "next/server";
import { z } from "zod";
import { dersGetir, mufredatGetir } from "@/lib/depo";
import { SINAV_TURLERI, takvimGetir, takvimdenSil, takvimeEkle } from "@/lib/calismaPlani";
import { bolumErisimi, erisimVarMi, oturumGetir } from "@/lib/uyelik";
import { gercekNotKaydet } from "@/lib/sinavTahmini";
import { gunFarki, trGun, trTarihSaat } from "@/lib/zaman";

const Ekle = z.object({
  dersId: z.string().min(1).max(120),
  tur: z.enum(Object.keys(SINAV_TURLERI) as [keyof typeof SINAV_TURLERI, ...(keyof typeof SINAV_TURLERI)[]]),
  gun: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  saat: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
  haftalar: z.array(z.number().int().min(1).max(14)).min(1).max(14),
});

async function yetkili() {
  const oturum = await oturumGetir();
  if (!oturum?.profil) return { hata: NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 }) } as const;
  if (!erisimVarMi(oturum)) return { hata: NextResponse.json({ hata: "Bu özellik için aktif üyelik gerekiyor." }, { status: 402 }) } as const;
  return { oturum: { ...oturum, profil: oturum.profil } } as const;
}

// Sınav takvimine yeni sınav ekler
export async function POST(req: Request) {
  const y = await yetkili();
  if ("hata" in y) return y.hata;
  const istek = Ekle.safeParse(await req.json().catch(() => null));
  if (!istek.success) return NextResponse.json({ hata: "Ders, tarih, saat ve en az bir hafta seçmelisin." }, { status: 400 });
  const v = istek.data;
  const ders = await dersGetir(v.dersId);
  if (!ders || !bolumErisimi(y.oturum, ders.bolumId)) return NextResponse.json({ hata: "Bu derse erişimin yok." }, { status: 403 });
  const mufredat = await mufredatGetir(ders.id);
  const gecerli = [...new Set(v.haftalar)].filter((h) => !mufredat || mufredat.haftalar.some((m) => m.hafta === h));
  if (!gecerli.length) return NextResponse.json({ hata: "Seçilen haftalar bu derste yok." }, { status: 400 });
  const fark = gunFarki(trGun(), v.gun);
  if (Number.isNaN(fark) || fark < 0) return NextResponse.json({ hata: "Geçmiş bir tarih seçilemez." }, { status: 400 });
  if (fark > 365) return NextResponse.json({ hata: "En fazla bir yıl sonrası için sınav eklenebilir." }, { status: 400 });
  const mevcut = await takvimGetir(y.oturum.kullaniciId);
  if (mevcut.some((s) => s.dersId === ders.id && s.tur === v.tur && trGun(s.tarih) === v.gun)) {
    return NextResponse.json({ hata: "Bu sınav zaten takviminde." }, { status: 409 });
  }
  if (mevcut.length >= 40) return NextResponse.json({ hata: "Takviminde çok fazla sınav var; geçmiş olanları sil." }, { status: 429 });
  const id = await takvimeEkle(y.oturum.kullaniciId, { dersId: ders.id, tur: v.tur, tarih: trTarihSaat(v.gun, v.saat), haftalar: gecerli.sort((a, b) => a - b) });
  return NextResponse.json({ id });
}

const Not = z.object({ id: z.string().uuid(), not: z.number().int().min(0).max(100) });

// Geçmiş bir sınavın gerçek notunu kaydeder; o sınav için yapılmış tahminle birlikte döner
export async function PATCH(req: Request) {
  const y = await yetkili();
  if ("hata" in y) return y.hata;
  const s = Not.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Notunu 0 ile 100 arasında yaz." }, { status: 400 });
  const r = await gercekNotKaydet(y.oturum.kullaniciId, s.data.id, s.data.not);
  return r ? NextResponse.json(r) : NextResponse.json({ hata: "Sınav bulunamadı ya da henüz yapılmadı." }, { status: 404 });
}

// Takvimden sınav siler: /api/takvim?id=...
export async function DELETE(req: Request) {
  const y = await yetkili();
  if ("hata" in y) return y.hata;
  const id = new URL(req.url).searchParams.get("id") ?? "";
  return (await takvimdenSil(y.oturum.kullaniciId, id)) ? NextResponse.json({ tamam: true }) : NextResponse.json({ hata: "Sınav bulunamadı." }, { status: 404 });
}
