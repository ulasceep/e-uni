import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { sinavGetir } from "@/lib/depo";
import { hizSiniri } from "@/lib/hizSiniri";
import { EN_FAZLA_SORU } from "@/lib/sinav";
import { oturumGetir } from "@/lib/uyelik";

// Sınav sırasında cevaplar sunucuda da saklanır: sayfa kapanır ya da başka cihazdan açılırsa kaldığı yerden devam edilir.
// Tablo kurulmamışsa (Güncelleme 24) sessizce boş döner; cevaplar yine cihazda saklanır.

const Cevaplar = z.record(
  z.string().min(1).max(200),
  z.object({ soruId: z.string().min(1).max(200), secim: z.number().int().min(0).max(4).optional(), metin: z.string().max(5000).optional() }),
).refine((x) => Object.keys(x).length <= EN_FAZLA_SORU, "cok");
const Istek = z.object({ cevaplar: Cevaplar });

async function sinavim(id: string) {
  const oturum = await oturumGetir();
  if (!oturum) return { hata: NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 }) };
  const sinav = await sinavGetir(id);
  if (!sinav || sinav.kullaniciId !== oturum.kullaniciId) return { hata: NextResponse.json({ hata: "Sınav bulunamadı." }, { status: 404 }) };
  return { oturum, sinav };
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = await sinavim(id);
  if ("hata" in s) return s.hata;
  const [t] = await sql()<{ cevaplar: Record<string, unknown>; guncelleme: Date }[]>`
    select cevaplar, guncelleme from sinav_taslaklari where sinav_id = ${id}`.catch(() => []);
  return NextResponse.json({ cevaplar: t?.cevaplar ?? null, guncelleme: t?.guncelleme.toISOString() ?? null }, { headers: { "cache-control": "no-store" } });
}

/** POST da kabul edilir: sayfa kapanırken navigator.sendBeacon yalnızca POST gönderir */
async function kaydet(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = await sinavim(id);
  if ("hata" in s) return s.hata;
  if (s.sinav.durum === "bitti") return NextResponse.json({ hata: "Sınav bitti." }, { status: 409 });
  // Süre bittikten sonra (teslim toleransı dahil) kayıt alınmaz
  if (Date.now() > new Date(s.sinav.bitis).getTime() + 2 * 60_000) return NextResponse.json({ hata: "Süre doldu." }, { status: 409 });
  if (!(await hizSiniri("sinav-taslak", s.oturum.kullaniciId, 240, 600))) return NextResponse.json({ hata: "Çok sık kayıt." }, { status: 429 });
  const g = Istek.safeParse(await req.json().catch(() => null));
  if (!g.success) return NextResponse.json({ hata: "Cevaplar okunamadı." }, { status: 400 });
  const gecerli = new Set(s.sinav.soruIdleri);
  const cevaplar = Object.fromEntries(Object.entries(g.data.cevaplar).filter(([k, v]) => gecerli.has(k) && v.soruId === k));
  const db = sql();
  try {
    const [r] = await db<{ guncelleme: Date }[]>`
      insert into sinav_taslaklari (sinav_id, kullanici_id, cevaplar) values (${id}, ${s.oturum.kullaniciId}, ${db.json(cevaplar)})
      on conflict (sinav_id) do update set cevaplar = excluded.cevaplar, guncelleme = now()
      returning guncelleme`;
    return NextResponse.json({ tamam: true, guncelleme: r.guncelleme.toISOString() });
  } catch {
    return NextResponse.json({ hata: "Sunucuya kaydedilemedi." }, { status: 503 });
  }
}

export const PUT = kaydet;
export const POST = kaydet;
