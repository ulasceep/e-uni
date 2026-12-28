import "server-only";
import { createHash } from "node:crypto";
import path from "node:path";
// Komut satırındaki yükleyiciyle (scripts/icerik/yukle.mjs) aynı ayrıştırıcı kullanılır.
import { dersKlasorleri, dersOku } from "../../scripts/icerik/ayristir.mjs";
import { sql } from "./db";
import { onbellekTemizle } from "./onbellek";
import { bolumGetir, tumDersler } from "./depo";

export type YuklemeSonucu = {
  yuklenen: { dersId: string; soru: number; silinen: number; pasif: number }[];
  atlanan: { klasor: string; neden: string }[];
};

type AyrisanSoru = {
  hafta: number;
  sira: number;
  zorluk: string;
  tip: string;
  metin: string;
  siklar?: string[];
  dogru: number;
  ornekCevap?: string;
  aciklama?: string;
};

const kok = () => path.join(process.cwd(), "icerik");

type Tanim = { bolum: string; kod: string; ad: string; sinif: number; donem: "Güz" | "Bahar" } | null;

/** Ders kimlikleri sistemde var mı; yoksa ders.json'daki tanımla oluşturulabilir mi? Sorun varsa açıklamasını döndürür. */
async function dersSorunu(dersler: string[], tanim: Tanim): Promise<string | null> {
  const mevcut = new Set((await tumDersler()).map((d) => d.id));
  const eksik = dersler.filter((id) => !mevcut.has(id));
  if (!eksik.length) return null;
  if (!tanim) return `ders sistemde yok (${eksik.join(", ")}); ders.json'a "tanim" ekleyin`;
  if (!(await bolumGetir(tanim.bolum))) return `bölüm bulunamadı: ${tanim.bolum}`;
  return null;
}

/** "ortak" ders: tahmin edilen bölüm kimliklerinden yalnızca sistemde var olanlar kullanılır */
function ortakSuz<T extends { ortak?: string | null; dersler: unknown[] }>(d: T, mevcut: Set<string>): T {
  return d.ortak ? { ...d, dersler: (d.dersler as string[]).filter((id) => mevcut.has(id)) } : d;
}

// Yüklenebilecek (hatasız ve 14 haftası tam) dersleri ve atlananları listeler.
// Yarım kalmış dersler atlanır, böylece taslak içerik öğrencilere görünmez.
type HazirDers = { klasor: string; dersler: string[]; icerikId: string | null; soru: number; yeni: boolean };
export async function hazirDersleriListele(): Promise<{ hazir: HazirDers[]; atlanan: { klasor: string; neden: string }[] }> {
  const hazir: HazirDers[] = [];
  const atlanan: { klasor: string; neden: string }[] = [];
  const mevcut = new Set((await tumDersler()).map((d) => d.id));
  for (const klasor of dersKlasorleri(kok())) {
    const d = ortakSuz(dersOku(klasor), mevcut);
    const ad = path.basename(klasor);
    if (d.hatalar.length) { atlanan.push({ klasor: ad, neden: `${d.hatalar.length} hata` }); continue; }
    if (d.uyarilar.length && !d.kismi) { atlanan.push({ klasor: ad, neden: "henüz tamamlanmadı" }); continue; }
    // Ortak içerik tek kopya yazılır; sistemde olmayan bölüm dersleri onu okumaz, sorun değildir
    const sorun = d.icerikId ? null : await dersSorunu(d.dersler as string[], d.tanim as Tanim);
    if (sorun) { atlanan.push({ klasor: ad, neden: sorun }); continue; }
    hazir.push({ klasor: ad, dersler: d.dersler as string[], icerikId: d.icerikId ?? null, soru: d.sorular.length, yeni: !d.icerikId && (d.dersler as string[]).some((id) => !mevcut.has(id)) });
  }
  return { hazir, atlanan };
}

// Tek bir ders klasörünü (ör. "algoritmalar") veritabanına yazar. Tekrar çalıştırmak güvenlidir.
// icerik/ortak/ altındaki dersler tek kopya ("ortak-<klasör>") yazılır, bütün bölümler onu okur.
// Birden çok derse kopyalanan diğer içerikler dilimlere bölünür: her çağrı en fazla DILIM ders yazar,
// "sonraki" doluysa istemci aynı klasörü o başlangıçla tekrar çağırır (sunucusuz zaman sınırına takılmamak için).
export const DILIM = 5;

export async function dersKlasorunuYukle(klasorAdi: string, bas = 0): Promise<{ yuklenen: YuklemeSonucu["yuklenen"]; sonraki: number | null; toplam: number }> {
  // Ders listesi, müfredat ve soru sayıları önbellekte tutulur; yükleme yarıda kalsa bile temizlenir
  try {
    return await klasoruYaz(klasorAdi, bas);
  } finally {
    onbellekTemizle();
  }
}

async function klasoruYaz(klasorAdi: string, bas: number) {
  const klasor = dersKlasorleri(kok()).find((k) => path.basename(k) === klasorAdi);
  if (!klasor) throw new Error(`İçerik klasörü bulunamadı: ${klasorAdi}`);
  const d = ortakSuz(dersOku(klasor), new Set((await tumDersler()).map((x) => x.id)));
  if (d.hatalar.length || (d.uyarilar.length && !d.kismi)) throw new Error(`${klasorAdi} yüklemeye hazır değil.`);
  const icerikId = (d.icerikId as string | null) ?? null;
  const sorun = icerikId ? null : await dersSorunu(d.dersler as string[], d.tanim as Tanim);
  if (sorun) throw new Error(`${klasorAdi}: ${sorun}`);
  const db = sql();
  const tumIdler = icerikId ? [icerikId] : (d.dersler as string[]);
  // Yeni ders: tanımdan oluşturulur (koddaki hazır dersler değişmez); konu başlıkları müfredattan alınır
  const tanim = d.tanim as Tanim;
  if (tanim && bas === 0) {
    const hazirDers = (await tumDersler()).find((x) => x.id === tumIdler[0]);
    const kodda = hazirDers && !(await db`select 1 from ek_dersler where id = ${tumIdler[0]}`).length;
    if (!kodda) {
      const basliklar = (d.mufredat as { baslik: string }[]).map((h) => h.baslik);
      await db`
        insert into ek_dersler (id, bolum_id, kod, ad, sinif, donem, konu_basliklari)
        values (${tumIdler[0]}, ${tanim.bolum}, ${tanim.kod}, ${tanim.ad}, ${tanim.sinif}, ${tanim.donem}, ${basliklar}::text[])
        on conflict (id) do update set bolum_id = excluded.bolum_id, kod = excluded.kod, ad = excluded.ad,
          sinif = excluded.sinif, donem = excluded.donem, konu_basliklari = excluded.konu_basliklari`;
    }
  }
  const dilim = tumIdler.slice(bas, bas + DILIM);
  // Soru kimliği = ders kimliği + ek ("-h01-kolay-01"); soru metinleri bir kez gönderilir, dersler SQL'de çoğaltılır
  const sorular = (d.sorular as AyrisanSoru[]).map((s) => ({
    ek: `-h${String(s.hafta).padStart(2, "0")}-${s.zorluk}-${String(s.sira).padStart(2, "0")}`,
    hafta: s.hafta,
    zorluk: s.zorluk,
    tip: s.tip,
    metin: s.metin,
    siklar: s.siklar ?? [],
    dogru: Number(s.dogru),
    ornek_cevap: s.ornekCevap ?? "",
    aciklama: s.aciklama ?? "",
  }));
  // Silme/pasifleştirme kontrolü kimliğin ders öneki atılmış ekiyle yapılır (dilimdeki tüm kimliklerden çok daha kısa liste)
  const ekler = sorular.map((s) => s.ek);
  const ozet = await db.begin(async (tx) => {
    await tx`insert into mufredatlar (ders_id, haftalar, kaynak)
             select x, ${tx.json(d.mufredat)}, 'editor' from unnest(${dilim}::text[]) as x
             on conflict (ders_id) do update set haftalar = excluded.haftalar, kaynak = 'editor', olusturulma = now()`;
    // Tek sorguda toplu yazım (sunucusuz ortamda yüzlerce ayrı sorgu yavaş olur)
    await tx`
      insert into sorular (id, ders_id, hafta, zorluk, tip, metin, siklar, dogru, ornek_cevap, aciklama, kaynak, aktif)
      select di || x.ek, di, x.hafta, x.zorluk, x.tip, x.metin, x.siklar, x.dogru, x.ornek_cevap, x.aciklama, 'editor', true
      from jsonb_to_recordset(${tx.json(sorular)}) as x(ek text, hafta smallint, zorluk text, tip text, metin text,
           siklar text[], dogru smallint, ornek_cevap text, aciklama text)
      cross join unnest(${dilim}::text[]) as di
      on conflict (id) do update set hafta = excluded.hafta, zorluk = excluded.zorluk, tip = excluded.tip, metin = excluded.metin,
        siklar = excluded.siklar, dogru = excluded.dogru, ornek_cevap = excluded.ornek_cevap, aciklama = excluded.aciklama,
        kaynak = 'editor', aktif = true`;
    const silinen = await tx<{ ders_id: string }[]>`
      delete from sorular s where s.ders_id = any(${dilim}::text[]) and s.kaynak = 'editor' and not (substr(s.id, length(s.ders_id) + 1) = any(${ekler}::text[]))
        and not exists (select 1 from sinavlar x where s.id = any(x.soru_idleri)) returning ders_id`;
    const pasif = await tx<{ ders_id: string }[]>`
      update sorular set aktif = false where ders_id = any(${dilim}::text[]) and kaynak = 'editor'
        and not (substr(id, length(ders_id) + 1) = any(${ekler}::text[])) and aktif returning ders_id`;
    // Ortak içerik tek kopyaya geçince bölümlere tek tek yazılmış eski kopyalar yayından kalkar
    if (icerikId) {
      const eskiler = d.dersler as string[];
      await tx`delete from mufredatlar where ders_id = any(${eskiler}::text[]) and kaynak = 'editor'`;
      await tx`update sorular set aktif = false where ders_id = any(${eskiler}::text[]) and kaynak = 'editor' and aktif`;
    }
    return { silinen, pasif };
  });
  const yuklenen = dilim.map((dersId) => ({
    dersId,
    soru: sorular.length,
    silinen: ozet.silinen.filter((x) => x.ders_id === dersId).length,
    pasif: ozet.pasif.filter((x) => x.ders_id === dersId).length,
  }));
  const sonraki = bas + DILIM < tumIdler.length ? bas + DILIM : null;
  return { yuklenen, sonraki, toplam: tumIdler.length };
}

/**
 * Eşitleme: icerik/ klasöründe artık bulunmayan (arşivlenen ya da silinen) derslerin editör içeriğini yayından kaldırır.
 * Müfredat silinir; sorular silinmez, pasifleşir (çözülmüş sınavların sonuç sayfaları bozulmaz).
 * Yapay zekayla üretilmiş içerik (kaynak = 'ai') etkilenmez.
 */
export async function eskiIcerigiKaldir(): Promise<{ mufredat: number; soru: number; dersler: string[] }> {
  const { hazir, atlanan } = await hazirDersleriListele();
  const korunacak = hazir.flatMap((h) => (h.icerikId ? [h.icerikId] : h.dersler));
  // Klasörü duran ama şu an yüklenemeyen (hatalı, yarım) ders kaldırılmış sayılmaz: yayındaki hâli korunur
  const klasorler = dersKlasorleri(kok());
  for (const a of atlanan) {
    const d = dersOku(klasorler.find((k) => path.basename(k) === a.klasor)!);
    const kimlikler = d.icerikId ? [d.icerikId as string] : (d.dersler as string[]);
    if (!kimlikler.length) return { mufredat: 0, soru: 0, dersler: [] }; // hangi ders olduğu okunamıyor
    korunacak.push(...kimlikler);
  }
  if (!hazir.length) return { mufredat: 0, soru: 0, dersler: [] };
  const db = sql();
  try {
    return await db.begin(async (tx) => {
      const m = await tx<{ ders_id: string }[]>`
        delete from mufredatlar where kaynak = 'editor' and not (ders_id = any(${korunacak}::text[])) returning ders_id`;
      const s = await tx`
        update sorular set aktif = false where kaynak = 'editor' and aktif and not (ders_id = any(${korunacak}::text[]))`;
      // Ders ileride geri gelirse yeniden yüklensin
      await tx`delete from icerik_eslesme where not (klasor = any(${klasorler.map((k) => path.basename(k))}::text[]))`;
      return { mufredat: m.length, soru: s.count, dersler: m.map((x) => x.ders_id) };
    });
  } finally {
    onbellekTemizle();
  }
}

/**
 * Otomatik eşitleme (Vercel Cron / yayın sonrası): yalnızca içeriği değişen dersleri yükler.
 * Her klasörün ayrıştırılmış hâlinin özeti icerik_eslesme tablosunda tutulur; süre dolarsa kalan dersler sonraki çağrıya kalır.
 */
export async function otomatikEsitle(sureMs = 45_000): Promise<{ yuklenen: string[]; kalan: number; kaldirilan: number }> {
  const baslangic = Date.now();
  const db = sql();
  const { hazir } = await hazirDersleriListele();
  const kayitli = new Map((await db<{ klasor: string; ozet: string }[]>`select klasor, ozet from icerik_eslesme`).map((r) => [r.klasor, r.ozet]));
  const ozetle = (klasorAdi: string) => {
    const klasor = dersKlasorleri(kok()).find((k) => path.basename(k) === klasorAdi)!;
    const d = dersOku(klasor);
    return createHash("sha256").update(JSON.stringify([d.dersler, d.icerikId, d.tanim, d.mufredat, d.sorular])).digest("hex");
  };
  const degisen = hazir.map((h) => ({ klasor: h.klasor, ozet: ozetle(h.klasor) })).filter((h) => kayitli.get(h.klasor) !== h.ozet);
  const yuklenen: string[] = [];
  for (const h of degisen) {
    if (Date.now() - baslangic > sureMs) break;
    let bas: number | null = 0;
    while (bas !== null) bas = (await dersKlasorunuYukle(h.klasor, bas)).sonraki;
    await db`insert into icerik_eslesme (klasor, ozet) values (${h.klasor}, ${h.ozet})
             on conflict (klasor) do update set ozet = excluded.ozet, guncelleme = now()`;
    yuklenen.push(h.klasor);
  }
  const kaldirilan = yuklenen.length === degisen.length ? (await eskiIcerigiKaldir()).mufredat : 0;
  return { yuklenen, kalan: degisen.length - yuklenen.length, kaldirilan };
}
