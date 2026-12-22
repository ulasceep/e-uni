import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { AiHatasi, CozumOkunamadi, aiHazirMi, cozumKontrolEt } from "@/lib/ai";
import { sql } from "@/lib/db";
import { dersGetir, sorulariGetir } from "@/lib/depo";
import { GorselHatasi, gorselIsle } from "@/lib/gorsel";
import { hizSiniri } from "@/lib/hizSiniri";
import { erisimVarMi, oturumGetir } from "@/lib/uyelik";

export const maxDuration = 120;
const EN_FAZLA_BAYT = 4 * 1024 * 1024;
const GUNLUK_SINIR = 10;

/** Öğrencinin bitirdiği bir sınavdaki sorunun kâğıt çözümünü kontrol eder. Fotoğraf saklanmaz. */
export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  if (!erisimVarMi(o)) return NextResponse.json({ hata: "Çözüm kontrolü üyelikle açılır." }, { status: 402 });
  if (!aiHazirMi()) return NextResponse.json({ hata: "Çözüm kontrolü şu an kapalı." }, { status: 503 });
  const form = await req.formData().catch(() => null);
  const dosya = form?.get("dosya");
  const soruId = form?.get("soruId");
  if (!(dosya instanceof Blob) || typeof soruId !== "string") return NextResponse.json({ hata: "Fotoğraf bulunamadı." }, { status: 400 });
  if (dosya.size > EN_FAZLA_BAYT) return NextResponse.json({ hata: "Fotoğraf en fazla 4 MB olabilir." }, { status: 413 });

  const [sinav] = await sql()<{ ders_id: string }[]>`
    select ders_id from sinavlar where kullanici_id = ${o.kullaniciId} and durum = 'bitti' and ${soruId} = any(soru_idleri) limit 1`;
  const [ders, [soru]] = sinav ? await Promise.all([dersGetir(sinav.ders_id), sorulariGetir([soruId])]) : [undefined, []];
  if (!ders || !soru || soru.tip === "dy") return NextResponse.json({ hata: "Soru bulunamadı." }, { status: 404 });

  try {
    const { veri } = await gorselIsle(Buffer.from(await dosya.arrayBuffer()));
    if (!(await hizSiniri("cozum", o.kullaniciId, GUNLUK_SINIR, 86400))) {
      return NextResponse.json({ hata: `Günde en fazla ${GUNLUK_SINIR} çözüm kontrol ettirebilirsin.` }, { status: 429 });
    }
    const sonuc = await cozumKontrolEt(ders, soru, veri);
    const [kayit] = await sql()<{ id: string }[]>`
      insert into cozum_kontrolleri (kullanici_id, soru_id, sonuc) values (${o.kullaniciId}, ${soruId}, ${sql().json(sonuc)}) returning id`
      .catch((e) => { console.error("Çözüm kontrolü kaydedilemedi:", e); return []; });
    return NextResponse.json({ ...sonuc, id: kayit?.id ?? null });
  } catch (e) {
    if (e instanceof GorselHatasi) return NextResponse.json({ hata: e.message }, { status: 400 });
    if (e instanceof CozumOkunamadi) return NextResponse.json({ hata: e.message }, { status: 422 });
    if (e instanceof AiHatasi) return NextResponse.json({ hata: e.message }, { status: 502 });
    if (e instanceof Anthropic.APIError) return NextResponse.json({ hata: "Çözüm kontrolü şu an yanıt veremiyor, biraz sonra tekrar dene." }, { status: 502 });
    throw e;
  }
}

const Geri = z.object({ id: z.string().uuid(), dogru: z.boolean() });

/** Öğrencinin "yazımı doğru okudu mu?" cevabı */
export async function PATCH(req: Request) {
  const o = await oturumGetir();
  if (!o) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Geri.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  const r = await sql()`update cozum_kontrolleri set dogru_okundu = ${s.data.dogru} where id = ${s.data.id} and kullanici_id = ${o.kullaniciId}`;
  return r.count ? NextResponse.json({ tamam: true }) : NextResponse.json({ hata: "Kayıt bulunamadı." }, { status: 404 });
}
