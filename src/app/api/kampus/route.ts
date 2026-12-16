import { NextResponse } from "next/server";
import { z } from "zod";
import { COK_DENEME, hizSiniri } from "@/lib/hizSiniri";
import { CEVAP_GORSEL_SINIRI, GONDERI_GORSEL_SINIRI, gorselleriBagla, cevapEkle, enIyiSec, gonderiOlustur, icerikSil, kanallar, puanVer, sikayetEt, uygunsuzMu, SINAV_ADLARI, SORU_TIPLERI } from "@/lib/kampus";
import { adminMi, erisimVarMi, oturumGetir } from "@/lib/uyelik";
import { tumDersler } from "@/lib/depo";

const kimlik = z.string().uuid();
const temiz = (en: number, az = 1) => z.string().trim().min(az).max(en).transform((s) => s.replace(/\r\n/g, "\n").replace(/\n{4,}/g, "\n\n\n"));

const Istek = z.discriminatedUnion("islem", [
  z.object({
    islem: z.literal("gonderi"),
    tur: z.enum(["soru", "sinav", "not"]),
    dersId: z.string().regex(/^[a-z0-9-]+$/),
    baslik: temiz(140, 3),
    metin: temiz(5000, 10),
    ek: z.object({
      sinav: z.enum(Object.keys(SINAV_ADLARI) as [string, ...string[]]).optional(),
      donem: z.string().trim().max(40).optional(),
      hoca: z.string().trim().max(80).optional(),
      tipler: z.array(z.enum(Object.keys(SORU_TIPLERI) as [string, ...string[]])).max(5).optional(),
      konular: z.string().trim().max(500).optional(),
    }).default({}),
    gorseller: z.array(kimlik).max(GONDERI_GORSEL_SINIRI).default([]),
  }),
  z.object({ islem: z.literal("cevap"), gonderiId: kimlik, metin: temiz(3000, 2), gorseller: z.array(kimlik).max(CEVAP_GORSEL_SINIRI).default([]) }),
  z.object({ islem: z.literal("puan"), hedefId: kimlik, puan: z.number().int().min(1).max(5) }),
  z.object({ islem: z.literal("sikayet"), hedefId: kimlik, neden: z.enum(["hakaret", "spam", "kopya", "telif", "kisisel", "diger"]) }),
  z.object({ islem: z.literal("enIyi"), cevapId: kimlik }),
  z.object({ islem: z.literal("sil"), hedefId: kimlik }),
]);

const hata = (mesaj: string, status = 400) => NextResponse.json({ hata: mesaj }, { status });
const UYGUNSUZ = "Paylaşımında uygunsuz bir ifade var. Lütfen saygılı bir dil kullan.";

// Kampüs işlemleri: gönderi, cevap, oy, şikayet, en iyi cevap, silme
export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return hata("Giriş yapmalısın.", 401);
  // Sayfa gibi API de aktif paket ister (yönetici her zaman girer)
  if (!erisimVarMi(o)) return hata("Kampüs paketi olan öğrencilere açık.", 403);
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) {
    const alan = s.error.issues[0]?.path[0];
    return hata(alan === "baslik" ? "Başlık 3-140 karakter olmalı." : alan === "metin" ? "Yazdığın metin çok kısa ya da çok uzun." : "İstek okunamadı.");
  }
  const d = s.data;
  const admin = adminMi(o);
  const id = o.kullaniciId;
  // Spam ve kötüye kullanıma karşı kişi başı sınırlar (yönetici hariç)
  const SINIR: Partial<Record<typeof d.islem, [number, number, string]>> = {
    gonderi: [10, 3600, "Bir saatte en fazla 10 paylaşım yapabilirsin."],
    cevap: [40, 3600, "Bir saatte en fazla 40 cevap yazabilirsin."],
    puan: [200, 3600, "Çok hızlı puan veriyorsun, biraz sonra tekrar dene."],
    sikayet: [20, 3600, "Bir saatte en fazla 20 şikayet gönderebilirsin."],
  };
  const sinir = SINIR[d.islem];
  if (sinir && !admin && !(await hizSiniri(`kampus-${d.islem}`, id, sinir[0], sinir[1]))) return hata(sinir[2], 429);

  switch (d.islem) {
    case "gonderi": {
      if (!(await hizSiniri("kampus-gonderi-gun", id, admin ? 1000 : 10, 86400))) return hata("Bugün en fazla 10 paylaşım yapabilirsin.", 429);
      if (uygunsuzMu(`${d.baslik} ${d.metin} ${d.ek.hoca ?? ""} ${d.ek.konular ?? ""}`)) return hata(UYGUNSUZ);
      const izinli = admin ? ["genel", ...(await tumDersler()).map((x) => x.id)] : (await kanallar(o.profil)).map((k) => k.id);
      if (!izinli.includes(d.dersId)) return hata("Bu derse paylaşım yapamazsın.");
      const ek = d.tur === "sinav" ? d.ek : {};
      if (d.tur === "sinav" && !ek.sinav) return hata("Sınav türünü seç.");
      const gonderiId = await gonderiOlustur(id, o.profil, { tur: d.tur, dersId: d.dersId, baslik: d.baslik, metin: d.metin, ek });
      await gorselleriBagla(id, d.gorseller, { gonderiId });
      return NextResponse.json({ id: gonderiId });
    }
    case "cevap": {
      if (!(await hizSiniri("kampus-cevap-gun", id, admin ? 1000 : 60, 86400))) return hata("Bugünlük cevap sınırına ulaştın.", 429);
      if (uygunsuzMu(d.metin)) return hata(UYGUNSUZ);
      const cevapId = await cevapEkle(id, d.gonderiId, d.metin, o.profil);
      if (!cevapId) return hata("Gönderi bulunamadı.", 404);
      await gorselleriBagla(id, d.gorseller, { cevapId });
      return NextResponse.json({ id: cevapId });
    }
    case "puan": {
      if (!(await hizSiniri("kampus-puan-gun", id, 300, 86400))) return hata(COK_DENEME, 429);
      const r = await puanVer(id, o.profil, d.hedefId, d.puan);
      return typeof r === "string" ? hata(r) : NextResponse.json(r);
    }
    case "sikayet": {
      if (!(await hizSiniri("kampus-sikayet-gun", id, 30, 86400))) return hata(COK_DENEME, 429);
      const r = await sikayetEt(id, o.profil, d.hedefId, d.neden);
      return r ? hata(r) : NextResponse.json({ tamam: true });
    }
    case "enIyi": {
      const r = await enIyiSec(id, d.cevapId);
      return r ? hata(r) : NextResponse.json({ tamam: true });
    }
    case "sil": {
      const r = await icerikSil(id, d.hedefId, admin);
      return r ? hata(r, 403) : NextResponse.json({ tamam: true });
    }
  }
}
