import "server-only";
import { PDFDocument } from "pdf-lib";
import { AiHatasi, NOT_MODEL, NotUygunDegil, notuIsle, type NotGirdisi, type NotVizeSorusu } from "./ai";
import { sql } from "./db";
import { dersGetir } from "./depo";
import { hizSiniri } from "./hizSiniri";

/** Ayda yüklenebilecek not sayısı (başarısız olanlar sayılmaz) */
export const AYLIK_NOT_SINIRI = 30;
/** 30 günde en çok deneme; not silmekle azalmaz (yapay zekâ gideri sınırlı kalır) */
const AYLIK_ISLEM_SINIRI = 40;
export const SINIRLAR = {
  pdfMb: 15,
  pdfSayfa: 30,
  resimAdet: 10,
  resimMb: 4,
  metinKarakter: 60_000,
  parcaBayt: 3_500_000, // Vercel istek gövdesi sınırı 4,5 MB
};
/** İşlemesi bu kadar süreden uzun süren not "takıldı" sayılır (sunucusuz fonksiyon zaman aşımı) */
const TAKILMA_DK = 6;

export type NotDosyasi = { ad: string; tur: "pdf" | "resim" | "metin"; mime: string; boyut: number; parca: number };
export type NotDurumu = "yukleniyor" | "isleniyor" | "hazir" | "hata";
export type KisiselNot = {
  id: string;
  dersId: string | null;
  baslik: string;
  dosyalar: NotDosyasi[];
  durum: NotDurumu;
  hata: string | null;
  ozet: string | null;
  kavramlar: { terim: string; tanim: string }[];
  kartlar: { on: string; arka: string }[];
  vize: NotVizeSorusu[];
  bilinenKartlar: number[];
  olusturulma: Date;
};

type Satir = {
  id: string; ders_id: string | null; baslik: string; dosyalar: NotDosyasi[]; durum: NotDurumu; hata: string | null;
  ozet: string | null; kavramlar: KisiselNot["kavramlar"] | null; kartlar: KisiselNot["kartlar"] | null; vize: NotVizeSorusu[] | null;
  bilinen_kartlar: number[]; olusturulma: Date; isleme_baslangic: Date | null;
};

const TAKILDI = "İşlem zaman aşımına uğradı. Tekrar deneyebilirsin.";

function cevir(r: Satir): KisiselNot {
  const takildi = r.durum === "isleniyor" && r.isleme_baslangic && Date.now() - r.isleme_baslangic.getTime() > TAKILMA_DK * 60_000;
  return {
    id: r.id, dersId: r.ders_id, baslik: r.baslik, dosyalar: r.dosyalar,
    durum: takildi ? "hata" : r.durum, hata: takildi ? TAKILDI : r.hata,
    ozet: r.ozet, kavramlar: r.kavramlar ?? [], kartlar: r.kartlar ?? [], vize: r.vize ?? [],
    bilinenKartlar: r.bilinen_kartlar ?? [], olusturulma: r.olusturulma,
  };
}

/** Türkiye saatine göre bu ayın başı */
function ayBasi(): Date {
  const [y, a] = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit" }).format(new Date()).split("-");
  return new Date(`${y}-${a}-01T00:00:00+03:00`);
}

/** Bu ay kullanılan hak: hazır, işlenen ve son 1 saatte başlatılmış yüklemeler (yarım kalan eski yüklemeler sayılmaz) */
export async function aylikKullanim(kullaniciId: string): Promise<{ kullanilan: number; kalan: number; sinir: number }> {
  const [r] = await sql()<{ n: number }[]>`
    select count(*)::int as n from kisisel_notlar
    where kullanici_id = ${kullaniciId} and olusturulma >= ${ayBasi()}
      and (durum in ('hazir', 'isleniyor') or (durum = 'yukleniyor' and olusturulma > now() - interval '1 hour'))`;
  return { kullanilan: r.n, kalan: Math.max(0, AYLIK_NOT_SINIRI - r.n), sinir: AYLIK_NOT_SINIRI };
}

export async function notlariListele(kullaniciId: string): Promise<KisiselNot[]> {
  const satirlar = await sql()<Satir[]>`
    select id, ders_id, baslik, dosyalar, durum, hata, null as ozet, null as kavramlar, null as vize,
      case when kartlar is null then null else '[]'::jsonb end as kartlar,
      jsonb_array_length(coalesce(kartlar, '[]')) as kart_sayisi, jsonb_array_length(coalesce(vize, '[]')) as soru_sayisi,
      bilinen_kartlar, olusturulma, isleme_baslangic
    from kisisel_notlar where kullanici_id = ${kullaniciId} and durum <> 'yukleniyor'
    order by olusturulma desc limit 100`;
  return satirlar.map((r) => {
    const n = cevir(r);
    const ek = r as unknown as { kart_sayisi: number; soru_sayisi: number };
    return { ...n, kartlar: Array(ek.kart_sayisi).fill(null), vize: Array(ek.soru_sayisi).fill(null) };
  });
}

export async function notGetir(kullaniciId: string, id: string): Promise<KisiselNot | null> {
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  const [r] = await sql()<Satir[]>`
    select id, ders_id, baslik, dosyalar, durum, hata, ozet, kavramlar, kartlar, vize, bilinen_kartlar, olusturulma, isleme_baslangic
    from kisisel_notlar where id = ${id} and kullanici_id = ${kullaniciId}`;
  return r ? cevir(r) : null;
}

export async function notOlustur(kullaniciId: string, baslik: string, otomatik: boolean, dersId: string | null, dosyalar: NotDosyasi[]): Promise<{ id: string } | { hata: string }> {
  return sql().begin(async (tx) => {
    // Aynı kullanıcının eşzamanlı istekleri kotayı aşamasın
    await tx`select pg_advisory_xact_lock(hashtext(${"not:" + kullaniciId}))`;
    const [r] = await tx<{ n: number }[]>`
      select count(*)::int as n from kisisel_notlar
      where kullanici_id = ${kullaniciId} and olusturulma >= ${ayBasi()}
        and (durum in ('hazir', 'isleniyor') or (durum = 'yukleniyor' and olusturulma > now() - interval '1 hour'))`;
    if (r.n >= AYLIK_NOT_SINIRI) return { hata: `Bu ayki ${AYLIK_NOT_SINIRI} not hakkını kullandın. Yeni ayın ilk günü hakkın yenilenir.` };
    const [n] = await tx<{ id: string }[]>`
      insert into kisisel_notlar (kullanici_id, ders_id, baslik, baslik_otomatik, dosyalar) values (${kullaniciId}, ${dersId}, ${baslik}, ${otomatik}, ${tx.json(dosyalar)})
      returning id`;
    return { id: n.id };
  });
}

export async function parcaKaydet(kullaniciId: string, notId: string, dosya: number, sira: number, veri: Buffer): Promise<string | null> {
  const [n] = await sql()<{ dosyalar: NotDosyasi[]; durum: NotDurumu }[]>`
    select dosyalar, durum from kisisel_notlar where id = ${notId} and kullanici_id = ${kullaniciId}`;
  if (!n) return "Not bulunamadı.";
  if (n.durum !== "yukleniyor") return "Bu notun yüklemesi tamamlanmış.";
  const d = n.dosyalar[dosya];
  if (!d || sira < 0 || sira >= d.parca) return "Geçersiz parça.";
  await sql()`insert into not_parcalari (not_id, dosya, sira, veri) values (${notId}, ${dosya}, ${sira}, ${veri})
              on conflict (not_id, dosya, sira) do update set veri = excluded.veri`;
  return null;
}

/** Yükleme tamam mı kontrol eder ve notu "işleniyor"a alır. Hata varsa mesajını döndürür. */
export async function islemeBaslat(kullaniciId: string, notId: string): Promise<string | null> {
  const db = sql();
  const [n] = await db<{ dosyalar: NotDosyasi[]; durum: NotDurumu; isleme_baslangic: Date | null }[]>`
    select dosyalar, durum, isleme_baslangic from kisisel_notlar where id = ${notId} and kullanici_id = ${kullaniciId}`;
  if (!n) return "Not bulunamadı.";
  const takildi = n.durum === "isleniyor" && n.isleme_baslangic && Date.now() - n.isleme_baslangic.getTime() > TAKILMA_DK * 60_000;
  if (n.durum === "hazir") return "Bu not zaten hazır.";
  if (n.durum === "isleniyor" && !takildi) return "Bu not şu an işleniyor.";
  const parcalar = await db<{ dosya: number; sira: number; boyut: number }[]>`
    select dosya, sira, octet_length(veri) as boyut from not_parcalari where not_id = ${notId}`;
  for (const [i, d] of n.dosyalar.entries()) {
    const p = parcalar.filter((x) => x.dosya === i);
    if (p.length !== d.parca || p.reduce((t, x) => t + x.boyut, 0) !== d.boyut) {
      return n.durum === "yukleniyor" ? `"${d.ad}" tam yüklenemedi, tekrar dene.` : "Dosyalar artık saklanmıyor; notu silip yeniden yükle.";
    }
  }
  // Hatalı bir not tekrar denenirken kota yeniden kontrol edilir
  if (n.durum === "hata") {
    const k = await aylikKullanim(kullaniciId);
    if (k.kalan <= 0) return `Bu ayki ${AYLIK_NOT_SINIRI} not hakkını kullandın.`;
  }
  if (!(await hizSiniri("not-isle", kullaniciId, AYLIK_ISLEM_SINIRI, 30 * 86400))) return `Bu ayki ${AYLIK_NOT_SINIRI} not hakkını kullandın.`;
  const g = await db`update kisisel_notlar set durum = 'isleniyor', hata = null, isleme_baslangic = now()
                     where id = ${notId} and durum = ${n.durum} returning id`;
  return g.length ? null : "Bu not şu an işleniyor.";
}

async function girdileriOku(notId: string, dosyalar: NotDosyasi[]): Promise<NotGirdisi[]> {
  const parcalar = await sql()<{ dosya: number; sira: number; veri: Buffer }[]>`
    select dosya, sira, veri from not_parcalari where not_id = ${notId} order by dosya, sira`;
  return dosyalar.map((d, i): NotGirdisi => {
    const veri = Buffer.concat(parcalar.filter((p) => p.dosya === i).map((p) => p.veri));
    if (d.tur === "pdf") return { tur: "pdf", veri };
    if (d.tur === "resim") return { tur: "resim", veri, mime: d.mime as "image/jpeg" | "image/png" | "image/webp" };
    return { tur: "metin", metin: veri.toString("utf8").slice(0, SINIRLAR.metinKarakter) };
  });
}

async function pdfKontrol(veri: Buffer): Promise<string | null> {
  try {
    const pdf = await PDFDocument.load(veri, { ignoreEncryption: true, updateMetadata: false });
    const n = pdf.getPageCount();
    if (n > SINIRLAR.pdfSayfa) return `PDF ${n} sayfa; en fazla ${SINIRLAR.pdfSayfa} sayfa yükleyebilirsin. Notu bölerek yükle.`;
    if (n === 0) return "PDF boş görünüyor.";
    return null;
  } catch {
    return "PDF dosyası açılamadı. Bozuk ya da şifreli olabilir.";
  }
}

/** Notu yapay zekayla işler (arka planda çalışır). Sonucu veritabanına yazar; hata fırlatmaz. */
export async function notuArkaPlandaIsle(notId: string): Promise<void> {
  const db = sql();
  const hataYaz = (mesaj: string) => db`update kisisel_notlar set durum = 'hata', hata = ${mesaj}, tamamlanma = now() where id = ${notId}`;
  try {
    const [n] = await db<{ baslik: string; ders_id: string | null; dosyalar: NotDosyasi[] }[]>`
      select baslik, ders_id, dosyalar from kisisel_notlar where id = ${notId} and durum = 'isleniyor'`;
    if (!n) return;
    const girdiler = await girdileriOku(notId, n.dosyalar);
    for (const g of girdiler) {
      if (g.tur !== "pdf") continue;
      const sorun = await pdfKontrol(g.veri);
      if (sorun) { await hataYaz(sorun); return; }
    }
    const ders = n.ders_id ? await dersGetir(n.ders_id) : undefined;
    const s = await notuIsle(girdiler, { baslik: n.baslik, ders: ders ? { ad: `${ders.kod} ${ders.ad}`, konular: ders.konuBasliklari } : undefined });
    await db.begin(async (tx) => {
      await tx`update kisisel_notlar set durum = 'hazir', hata = null, ozet = ${s.ozet}, kavramlar = ${tx.json(s.kavramlar)},
                 kartlar = ${tx.json(s.kartlar)}, vize = ${tx.json(s.vize)}, model = ${NOT_MODEL},
                 girdi_token = coalesce(girdi_token, 0) + ${s.girdiToken}, cikti_token = coalesce(cikti_token, 0) + ${s.ciktiToken},
                 baslik = case when baslik_otomatik and ${s.baslik} <> '' then ${s.baslik} else baslik end, baslik_otomatik = false,
                 tamamlanma = now()
               where id = ${notId}`;
      // Ham dosyalar artık gereksiz: veritabanında yer kaplamasın
      await tx`delete from not_parcalari where not_id = ${notId}`;
    });
  } catch (e) {
    console.error("not işleme hatası", notId, e);
    const mesaj = e instanceof NotUygunDegil || e instanceof AiHatasi ? e.message : "Not işlenirken bir sorun oluştu. Tekrar deneyebilirsin.";
    await hataYaz(mesaj).catch(() => {});
  }
}

export async function notSil(kullaniciId: string, id: string): Promise<boolean> {
  if (!/^[0-9a-f-]{36}$/.test(id)) return false;
  return (await sql()`delete from kisisel_notlar where id = ${id} and kullanici_id = ${kullaniciId} returning id`).length > 0;
}

export async function kartIsaretle(kullaniciId: string, id: string, kart: number, bildim: boolean): Promise<boolean> {
  if (!/^[0-9a-f-]{36}$/.test(id)) return false;
  const r = bildim
    ? await sql()`update kisisel_notlar set bilinen_kartlar = array(select distinct unnest(bilinen_kartlar || ${kart}::smallint) order by 1)
                  where id = ${id} and kullanici_id = ${kullaniciId} and ${kart} < jsonb_array_length(coalesce(kartlar, '[]')) returning id`
    : await sql()`update kisisel_notlar set bilinen_kartlar = array_remove(bilinen_kartlar, ${kart}::smallint)
                  where id = ${id} and kullanici_id = ${kullaniciId} returning id`;
  return r.length > 0;
}

/** Zamanlanmış temizlik: yarım kalmış yüklemeler ve hatalı notların eski dosya parçaları */
export async function notTemizligi(): Promise<{ yarim: number; parca: number }> {
  const db = sql();
  const yarim = await db`delete from kisisel_notlar where durum = 'yukleniyor' and olusturulma < now() - interval '1 day' returning id`;
  const parca = await db`delete from not_parcalari p using kisisel_notlar n
                         where p.not_id = n.id and n.durum <> 'isleniyor' and n.olusturulma < now() - interval '2 days' returning p.not_id`;
  return { yarim: yarim.length, parca: parca.length };
}

/** Yönetim paneli: bu ayki not asistanı kullanımı ve tahmini maliyet (USD) */
export async function notMaliyeti(): Promise<{ not: number; girdi: number; cikti: number; usd: number }> {
  const [r] = await sql()<{ n: number; g: number; c: number }[]>`
    select count(*)::int as n, coalesce(sum(girdi_token), 0)::bigint::float8 as g, coalesce(sum(cikti_token), 0)::bigint::float8 as c
    from kisisel_notlar where olusturulma >= ${ayBasi()} and girdi_token is not null`;
  // Sonnet fiyatı: 1M girdi tokeni 2 $, 1M çıktı tokeni 10 $
  return { not: r.n, girdi: r.g, cikti: r.c, usd: (r.g * 2 + r.c * 10) / 1_000_000 };
}
