import { NextResponse } from "next/server";
import { z } from "zod";
import { sinavBitir, sinavGetir } from "@/lib/depo";
import { sql } from "@/lib/db";
import { EN_FAZLA_SORU, puanla, sinavSorulari } from "@/lib/sinav";
import { defteriGuncelle } from "@/lib/yanlisDefteri";
import type { Cevap } from "@/lib/tipler";
import { erisimVarMi, oturumGetir } from "@/lib/uyelik";

export const maxDuration = 300;

const Istek = z.object({
  cevaplar: z
    .array(z.object({ soruId: z.string().min(1), secim: z.number().int().min(0).max(4).optional(), metin: z.string().max(5000).optional() }))
    .max(EN_FAZLA_SORU),
});

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const oturum = await oturumGetir();
  if (!oturum) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const { id } = await params;
  const sonuc = Istek.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "Cevaplar okunamadı." }, { status: 400 });

  const sinav = await sinavGetir(id);
  if (!sinav || sinav.kullaniciId !== oturum.kullaniciId) return NextResponse.json({ hata: "Sınav bulunamadı." }, { status: 404 });
  if (sinav.durum === "bitti") return NextResponse.json({ tamam: true });

  const gecerliIdler = new Set(sinav.soruIdleri);
  const cevaplar = sonuc.data.cevaplar.filter((c) => gecerliIdler.has(c.soruId));
  // Süre bitip geri dönen öğrencinin tarayıcısı boş gönderebilir: eksik cevaplar sınav sırasında kaydedilen taslaktan tamamlanır
  const [taslak] = await sql()<{ cevaplar: Record<string, Cevap> }[]>`select cevaplar from sinav_taslaklari where sinav_id = ${id}`.catch(() => []);
  const gelen = new Set(cevaplar.map((c) => c.soruId));
  for (const c of Object.values(taslak?.cevaplar ?? {})) if (gecerliIdler.has(c.soruId) && !gelen.has(c.soruId)) cevaplar.push(c);
  const { sonuclar, not } = await puanla(sinav, cevaplar, erisimVarMi(oturum));
  const bitirildi = await sinavBitir(id, { cevaplar, sonuclar, gecTeslimToleransMs: 2 * 60_000, ekNot: not });
  // Teslim edilen sınavın taslağı silinir (tablo yoksa önemsiz)
  await sql()`delete from sinav_taslaklari where sinav_id = ${id}`.catch(() => undefined);
  // Yanlış defteri güncellenir; bir hata sınav teslimini bozmaz
  if (bitirildi) {
    try {
      await defteriGuncelle(oturum.kullaniciId, sonuclar, await sinavSorulari(sinav));
    } catch (e) {
      console.error("Yanlış defteri güncellenemedi:", e);
    }
  }
  return NextResponse.json({ tamam: true });
}
