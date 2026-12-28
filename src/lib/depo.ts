import "server-only";
import { cache } from "react";
import { sql } from "./db";
import { onbellekli, onbellekTemizle } from "./onbellek";
import { olcumleriUygula } from "./soruKalitesi";
import type { Bolum, Ders, Fakulte, Mufredat, MufredatHaftasi, Sinav, Soru } from "./tipler";
import { bolumler, dersler, fakulteler } from "./tohum";
import ortakHarita from "./ortakIcerik.json";

/**
 * Veri katmanı: koddaki hazır içerik (tohum) + Supabase Postgres'teki eklemeler.
 * Şema: supabase/migrations/
 */

// ---- Fakülte / bölüm (koddan) ----
export async function tumFakulteler(): Promise<Fakulte[]> {
  return fakulteler;
}
export async function fakulteBolumleri(fakulteId: string): Promise<Bolum[]> {
  return bolumler.filter((b) => b.fakulteId === fakulteId);
}
export async function tumBolumler(): Promise<Bolum[]> {
  return bolumler;
}
export async function bolumGetir(id: string): Promise<Bolum | undefined> {
  return bolumler.find((b) => b.id === id);
}

// ---- Dersler ----
type DersSatiri = { id: string; bolum_id: string; kod: string; ad: string; sinif: number; donem: "Güz" | "Bahar"; konu_basliklari: string[] };

// İstek başına bir kez okunur (dersGetir, bolumDersleri vb. hepsi bunu kullanır)
export const tumDersler = cache(async function tumDersler(): Promise<Ders[]> {
  const [ekler, basliklar] = await onbellekli("dersler", () => {
    const db = sql();
    return Promise.all([
      db<DersSatiri[]>`select id, bolum_id, kod, ad, sinif, donem, konu_basliklari from ek_dersler`,
      db<{ ders_id: string; konu_basliklari: string[] }[]>`select ders_id, konu_basliklari from ders_basliklari`,
    ]);
  });
  const harita = new Map(basliklar.map((b) => [b.ders_id, b.konu_basliklari]));
  const ek: Ders[] = ekler.map((d) => ({ id: d.id, bolumId: d.bolum_id, kod: d.kod, ad: d.ad, sinif: d.sinif, donem: d.donem, konuBasliklari: d.konu_basliklari }));
  // Koddaki hazır bir dersle aynı kimlikte ek ders varsa koddaki geçerlidir (çift kayıt oluşmaz)
  const koddaki = new Set(dersler.map((d) => d.id));
  return [...dersler.map((d) => (harita.has(d.id) ? { ...d, konuBasliklari: harita.get(d.id)! } : d)), ...ek.filter((e) => !koddaki.has(e.id))];
});

export async function bolumDersleri(bolumId: string): Promise<Ders[]> {
  return (await tumDersler())
    .filter((d) => d.bolumId === bolumId)
    .sort((a, b) => a.sinif - b.sinif || (a.donem === b.donem ? 0 : a.donem === "Güz" ? -1 : 1) || a.kod.localeCompare(b.kod));
}

export async function dersGetir(id: string): Promise<Ders | undefined> {
  return (await tumDersler()).find((d) => d.id === id);
}

export async function dersEkle(ders: Ders): Promise<void> {
  if (dersler.some((d) => d.id === ders.id)) throw new Error("Bu kimlikle bir ders zaten var.");
  const r = await sql()`
    insert into ek_dersler (id, bolum_id, kod, ad, sinif, donem, konu_basliklari)
    values (${ders.id}, ${ders.bolumId}, ${ders.kod}, ${ders.ad}, ${ders.sinif}, ${ders.donem}, ${ders.konuBasliklari}::text[])
    on conflict (id) do nothing`;
  onbellekTemizle("dersler");
  if (r.count === 0) throw new Error("Bu kimlikle bir ders zaten var.");
}

export async function konuBasliklariniGuncelle(dersId: string, basliklar: string[]): Promise<void> {
  const db = sql();
  const r = await db`update ek_dersler set konu_basliklari = ${basliklar}::text[] where id = ${dersId}`;
  if (r.count === 0) {
    await db`insert into ders_basliklari (ders_id, konu_basliklari) values (${dersId}, ${basliklar}::text[])
             on conflict (ders_id) do update set konu_basliklari = excluded.konu_basliklari`;
  }
  onbellekTemizle("dersler");
}

// ---- Ortak içerik ----
// Matematik I gibi ortak derslerin müfredatı ve soruları veritabanında tek kopyadır ("ortak-matematik-1");
// her bölümdeki ders (ör. "makine-matematik-1") içeriğini bu kopyadan okur. Harita: scripts/icerik/ortak-harita.mjs
const ORTAK = ortakHarita as Record<string, string>;
const PAYLASANLAR = new Map<string, string[]>();
for (const [dersId, icerikId] of Object.entries(ORTAK)) PAYLASANLAR.set(icerikId, [...(PAYLASANLAR.get(icerikId) ?? []), dersId]);

/** Dersin içeriğinin veritabanındaki kimliği (ortak derslerde tek kopya, diğerlerinde dersin kendisi) */
export function icerikKimligi(dersId: string): string {
  return ORTAK[dersId] ?? dersId;
}

/** İçerik kimliklerini ders kimliklerine açar (ortak kopya → onu kullanan bütün bölüm dersleri) */
function derslereAc(icerikIdleri: Iterable<string>): Set<string> {
  const sonuc = new Set<string>();
  for (const id of icerikIdleri) {
    const paylasan = PAYLASANLAR.get(id);
    if (paylasan) for (const d of paylasan) sonuc.add(d);
    else if (!ORTAK[id]) sonuc.add(id); // ortak derse bağlı bölüm dersinin eski kendi kopyası sayılmaz
  }
  return sonuc;
}

// ---- Müfredat ----
export const mufredatGetir = cache(async function mufredatGetir(dersId: string): Promise<Mufredat | undefined> {
  const icerikId = icerikKimligi(dersId);
  const [m] = await onbellekli(`mufredat:${icerikId}`, () => sql()<{ haftalar: MufredatHaftasi[]; kaynak: "ai" | "ornek"; olusturulma: Date }[]>`
    select haftalar, kaynak, olusturulma from mufredatlar where ders_id = ${icerikId}`);
  // Önbellekteki nesne istekler arasında paylaşıldığı için kopyası verilir
  return m ? { dersId, haftalar: structuredClone(m.haftalar), kaynak: m.kaynak, olusturulma: m.olusturulma.toISOString() } : undefined;
});

/** Dersin hangi haftasında kaç aktif soru var (kısmi yayınlanan derslerde "sorular yakında" göstermek için) */
export const haftaSoruSayilari = cache(async function haftaSoruSayilari(dersId: string): Promise<Map<number, number>> {
  const icerikId = icerikKimligi(dersId);
  const satirlar = await onbellekli(`soruSayisi:${icerikId}`, () => sql()<{ hafta: number; n: number }[]>`
    select hafta, count(*)::int as n from sorular where ders_id = ${icerikId} and aktif group by hafta`);
  return new Map(satirlar.map((r) => [r.hafta, r.n]));
});

export async function mufredatKaynaklari(): Promise<Map<string, string>> {
  const satirlar = await sql()<{ ders_id: string; kaynak: string }[]>`select ders_id, kaynak from mufredatlar`;
  const harita = new Map<string, string>();
  for (const s of satirlar) for (const d of derslereAc([s.ders_id])) harita.set(d, s.kaynak);
  return harita;
}

const SATIS_ICIN_DERS = 8;

/** En az bir dersinin müfredatı yayında olan bölümler ("içerik hazır") */
export async function hazirBolumIdleri(): Promise<Set<string>> {
  const [dersler, hazir] = await Promise.all([tumDersler(), mufredatliDersIdleri()]);
  return new Set(dersler.filter((d) => hazir.has(d.id)).map((d) => d.bolumId));
}

/** Müfredatı yayında olan derslerin kaç haftası hazır (haftada en az bir aktif soru varsa hazır sayılır) */
export async function hazirHaftalar(): Promise<Map<string, { hazir: number; toplam: number }>> {
  const satirlar = await onbellekli("hazirHaftalar", () => sql()<{ ders_id: string; hazir: number; toplam: number }[]>`
    select m.ders_id, jsonb_array_length(m.haftalar)::int as toplam,
      (select count(distinct s.hafta) from sorular s where s.ders_id = m.ders_id and s.aktif)::int as hazir
    from mufredatlar m where jsonb_array_length(m.haftalar) > 0`);
  return new Map(satirlar.flatMap((s) => [...derslereAc([s.ders_id])].map((d) => [d, { hazir: s.hazir, toplam: s.toplam }] as const)));
}

/** Bölümlerde baştan sona hazır ders sayısı; aynı içeriği açan iki ders bir sayılır */
export async function hazirDersSayilari(): Promise<Map<string, number>> {
  const [dersler, haftalar] = await Promise.all([tumDersler(), hazirHaftalar()]);
  const icerikler = new Map<string, Set<string>>();
  for (const d of dersler) {
    const h = haftalar.get(d.id);
    if (h && h.hazir >= h.toplam) icerikler.set(d.bolumId, (icerikler.get(d.bolumId) ?? new Set()).add(icerikKimligi(d.id)));
  }
  return new Map([...icerikler].map(([b, s]) => [b, s.size]));
}

/** Satışa hazır bölümler: dönemlik paketi (8 ders) dolduracak kadar hazır dersi olanlar */
export async function satisaHazirBolumIdleri(): Promise<Set<string>> {
  return new Set([...(await hazirDersSayilari())].filter(([, n]) => n >= SATIS_ICIN_DERS).map(([b]) => b));
}

export async function mufredatliDersIdleri(): Promise<Set<string>> {
  const satirlar = await onbellekli("mufredatli", () => sql()<{ ders_id: string }[]>`select ders_id from mufredatlar`);
  return derslereAc(satirlar.map((s) => s.ders_id));
}

export async function mufredatKaydet(m: Mufredat): Promise<void> {
  const db = sql();
  await db`
    insert into mufredatlar (ders_id, haftalar, kaynak, olusturulma)
    values (${m.dersId}, ${db.json(m.haftalar)}, ${m.kaynak}, ${m.olusturulma}::timestamptz)
    on conflict (ders_id) do update set haftalar = excluded.haftalar, kaynak = excluded.kaynak, olusturulma = excluded.olusturulma`;
  onbellekTemizle(`mufredat:${m.dersId}`, "mufredatli", "hazirHaftalar");
}

// ---- Soru havuzu ----
type SoruSatiri = {
  id: string; ders_id: string; hafta: number; zorluk: Soru["zorluk"]; tip: Soru["tip"]; metin: string;
  siklar: string[]; dogru: number; ornek_cevap: string; aciklama: string; kaynak: Soru["kaynak"];
};
const soruCevir = (s: SoruSatiri): Soru => ({
  id: s.id, dersId: s.ders_id, hafta: s.hafta, zorluk: s.zorluk, tip: s.tip, metin: s.metin,
  siklar: s.siklar, dogru: s.dogru, ornekCevap: s.ornek_cevap, aciklama: s.aciklama, kaynak: s.kaynak,
});

/** Dersin aktif soruları; ortak derslerde tek kopyadan gelir, dersId yine istenen bölüm dersi olarak döner */
export async function dersSorulari(dersId: string, haftalar?: number[]): Promise<Soru[]> {
  const db = sql();
  const icerikId = icerikKimligi(dersId);
  const satirlar = haftalar
    ? await db<SoruSatiri[]>`select * from sorular where aktif and ders_id = ${icerikId} and hafta = any(${haftalar}::smallint[])`
    : await db<SoruSatiri[]>`select * from sorular where aktif and ders_id = ${icerikId}`;
  // Ölçümde şüpheli çıkan sorular yeni sınavlara girmez, zorluk gerçek cevaplardan gelir
  return olcumleriUygula(satirlar.map((s) => ({ ...soruCevir(s), dersId })));
}

export async function sorulariGetir(idler: string[]): Promise<Soru[]> {
  if (!idler.length) return [];
  const satirlar = await sql()<SoruSatiri[]>`select * from sorular where id = any(${idler}::text[])`;
  const harita = new Map<string, Soru>(satirlar.map((s) => [s.id, soruCevir(s)] as const));
  return idler.map((id) => harita.get(id)).filter((s): s is Soru => Boolean(s));
}

export async function sorulariEkle(yeni: Soru[]): Promise<void> {
  if (!yeni.length) return;
  const db = sql();
  await db.begin(async (tx) => {
    for (const s of yeni) {
      await tx`
        insert into sorular (id, ders_id, hafta, zorluk, tip, metin, siklar, dogru, ornek_cevap, aciklama, kaynak)
        values (${s.id}, ${s.dersId}, ${s.hafta}, ${s.zorluk}, ${s.tip}, ${s.metin}, ${s.siklar}::text[], ${s.dogru}, ${s.ornekCevap}, ${s.aciklama}, ${s.kaynak})`;
    }
  });
  onbellekTemizle(...new Set(yeni.map((s) => `soruSayisi:${s.dersId}`)), "hazirHaftalar");
}

// ---- Sınavlar ----
type SinavSatiri = {
  id: string; kullanici_id: string; ders_id: string; haftalar: number[]; zorluk: Sinav["zorluk"]; sure_dk: number;
  soru_idleri: string[]; baslangic: Date; bitis: Date; durum: Sinav["durum"]; cevaplar: Sinav["cevaplar"] | null;
  sonuclar: Sinav["sonuclar"] | null; teslim: Date | null; gec_teslim: boolean | null; notlar: string | null; tur?: string | null;
};
const sinavCevir = (s: SinavSatiri): Sinav => ({
  id: s.id, kullaniciId: s.kullanici_id, dersId: s.ders_id, haftalar: s.haftalar, zorluk: s.zorluk, sureDk: s.sure_dk,
  soruIdleri: s.soru_idleri, baslangic: s.baslangic.toISOString(), bitis: s.bitis.toISOString(), durum: s.durum,
  cevaplar: s.cevaplar ?? undefined, sonuclar: s.sonuclar ?? undefined, teslim: s.teslim?.toISOString(),
  gecTeslim: s.gec_teslim ?? undefined, not: s.notlar ?? undefined, tur: s.tur === "tekrar" ? "tekrar" : "normal",
});

export async function sinavGetir(id: string): Promise<Sinav | undefined> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return undefined;
  const [s] = await sql()<SinavSatiri[]>`select * from sinavlar where id = ${id}`;
  return s ? sinavCevir(s) : undefined;
}

// Panel, asistan analizi ve çalışma planı aynı istekte bu listeyi ayrı ayrı ister; tek sorguda en fazla
// SINAV_ONBELLEK_SINIRI kayıt okunur ve istek boyunca paylaşılır (daha büyük sınır isteyen olursa ayrıca sorulur).
const SINAV_ONBELLEK_SINIRI = 200;
const sonSinavlar = cache(async function sonSinavlar(kullaniciId: string, limit: number): Promise<Sinav[]> {
  const satirlar = await sql()<SinavSatiri[]>`
    select * from sinavlar where kullanici_id = ${kullaniciId} order by baslangic desc limit ${limit}`;
  return satirlar.map(sinavCevir);
});

export async function kullaniciSinavlari(kullaniciId: string, limit = 50): Promise<Sinav[]> {
  if (limit > SINAV_ONBELLEK_SINIRI) return sonSinavlar(kullaniciId, limit);
  return (await sonSinavlar(kullaniciId, SINAV_ONBELLEK_SINIRI)).slice(0, limit);
}

export async function sinavKaydet(s: Sinav): Promise<void> {
  try {
    await sinavKaydetSql(s);
  } catch (e) {
    // Güncelleme SQL'i henüz çalıştırılmadıysa (tur sütunu yok) eski biçimde kaydet; site çalışmaya devam eder
    if ((e as { code?: string }).code !== "42703" || s.tur === "tekrar") throw e;
    await sql()`
      insert into sinavlar (id, kullanici_id, ders_id, haftalar, zorluk, sure_dk, soru_idleri, baslangic, bitis, durum, notlar)
      values (${s.id}, ${s.kullaniciId}, ${s.dersId}, ${s.haftalar}::smallint[], ${s.zorluk}, ${s.sureDk}, ${s.soruIdleri}::text[],
              ${s.baslangic}::timestamptz, ${s.bitis}::timestamptz, ${s.durum}, ${s.not ?? null})`;
  }
}

async function sinavKaydetSql(s: Sinav): Promise<void> {
  await sql()`
    insert into sinavlar (id, kullanici_id, ders_id, haftalar, zorluk, sure_dk, soru_idleri, baslangic, bitis, durum, notlar, tur)
    values (${s.id}, ${s.kullaniciId}, ${s.dersId}, ${s.haftalar}::smallint[], ${s.zorluk}, ${s.sureDk}, ${s.soruIdleri}::text[],
            ${s.baslangic}::timestamptz, ${s.bitis}::timestamptz, ${s.durum}, ${s.not ?? null}, ${s.tur ?? "normal"})`;
}

/** Devam eden sınavı atomik olarak bitirir; zaten bitmişse false döner */
export async function sinavBitir(
  id: string,
  veri: { cevaplar: NonNullable<Sinav["cevaplar"]>; sonuclar: NonNullable<Sinav["sonuclar"]>; gecTeslimToleransMs: number; ekNot?: string },
): Promise<boolean> {
  const db = sql();
  const r = await db`
    update sinavlar set
      durum = 'bitti',
      cevaplar = ${db.json(veri.cevaplar)},
      sonuclar = ${db.json(veri.sonuclar)},
      teslim = now(),
      gec_teslim = now() > bitis + make_interval(secs => ${veri.gecTeslimToleransMs / 1000}),
      notlar = nullif(concat_ws(' ', notlar, ${veri.ekNot ?? null}::text), '')
    where id = ${id} and durum = 'devam'`;
  return r.count > 0;
}

/** Son N dakikada oluşturulan sınav sayısı (hız sınırı için) */
export async function sonSinavSayisi(kullaniciId: string, dakika: number): Promise<number> {
  const [r] = await sql()<{ n: number }[]>`
    select count(*)::int as n from sinavlar where kullanici_id = ${kullaniciId} and baslangic > now() - make_interval(mins => ${dakika})`;
  return r.n;
}
