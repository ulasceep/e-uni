import "server-only";
import { sql } from "./db";
import { kullaniciyaGonder } from "./push";
import { epostaGonder, epostaHazirMi, sablon } from "./eposta";
import ortakHarita from "./ortakIcerik.json";

/**
 * Öğrencilerin ders ve video istekleri.
 *
 * - "ders": içeriği (müfredatı) olmayan bir ders; bölümün ders listesi yoksa öğrencinin yazdığı ders adı.
 * - "video": konu anlatımı olan ama videosu olmayan bir hafta.
 * Aynı istek tek satırdır, her öğrencinin desteği ayrı tutulur. Öğrenci düğmeye basmadıkça hiçbir şey olmaz.
 * Yeni istek gelince yöneticilere telefon bildirimi (ve kuruluysa e-posta) gider; zilde bekleyen istek sayısı görünür.
 * İçerik yayınlanınca istek "yayında" olur ve isteyen öğrencilere haber verilir.
 */
export type IstekTuru = "ders" | "video";
export type IstekDurumu = "bekliyor" | "hazirlaniyor" | "yayinda" | "reddedildi";
export const DURUM_ADI: Record<IstekDurumu, string> = { bekliyor: "Bekliyor", hazirlaniyor: "Hazırlanıyor", yayinda: "Yayında", reddedildi: "Reddedildi" };

export type IstekGirdisi = { tur: IstekTuru; bolumId: string; dersId?: string | null; dersAdi: string; hafta?: number | null };

/** Aynı dersin farklı yazımları tek istek sayılır: büyük/küçük harf, I/ı/İ/i, noktalama ve fazla boşluk yok sayılır */
const sade = (s: string) =>
  s.trim().toLocaleLowerCase("tr-TR").replace(/ı/g, "i").normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[.,'’()&/-]/g, " ").replace(/\s+/g, " ").trim();
export function istekAnahtari(i: IstekGirdisi): string {
  const ders = i.dersId ? `ders:${i.dersId}` : `ad:${sade(i.dersAdi)}`;
  return [i.tur, i.bolumId, ders, i.tur === "video" ? `hafta:${i.hafta}` : ""].join("|");
}

/** Öğrenci isteği destekler (ilk isteyen satırı oluşturur). Aynı öğrencinin ikinci basışı bir şey değiştirmez. */
export async function istekBirak(kullaniciId: string, i: IstekGirdisi): Promise<{ yeniIstek: boolean; destek: number; durum: IstekDurumu }> {
  const db = sql();
  const anahtar = istekAnahtari(i);
  const sonuc = await db.begin(async (tx) => {
    const [r] = await tx<{ id: string; durum: IstekDurumu; yeni: boolean }[]>`
      insert into icerik_istekleri (tur, bolum_id, ders_id, ders_adi, hafta, anahtar)
      values (${i.tur}, ${i.bolumId}, ${i.dersId ?? null}, ${i.dersAdi.trim()}, ${i.tur === "video" ? i.hafta ?? null : null}, ${anahtar})
      on conflict (anahtar) do update set
        -- reddedilmiş bir istek yeniden istenirse tekrar değerlendirmeye alınır
        durum = case when icerik_istekleri.durum = 'reddedildi' then 'bekliyor' else icerik_istekleri.durum end,
        guncelleme = case when icerik_istekleri.durum = 'reddedildi' then now() else icerik_istekleri.guncelleme end
      returning id, durum, (xmax = 0) as yeni`;
    const eklendi = await tx`insert into icerik_istek_destekleri (istek_id, kullanici_id) values (${r.id}, ${kullaniciId}) on conflict do nothing returning 1`;
    const [s] = await tx<{ n: number }[]>`select count(*)::int as n from icerik_istek_destekleri where istek_id = ${r.id}`;
    return { yeniIstek: r.yeni, yeniDestek: eklendi.length > 0, destek: s.n, durum: r.durum };
  });
  if (sonuc.yeniDestek) await yoneticileriUyar(i, sonuc.yeniIstek, sonuc.destek).catch((e) => console.error("istek bildirimi:", e));
  return { yeniIstek: sonuc.yeniIstek, destek: sonuc.destek, durum: sonuc.durum };
}

/** Yeni istek: yöneticilerin telefonuna bildirim + (kuruluysa) e-posta. Mevcut isteğe destek: yalnızca telefon bildirimi. */
async function yoneticileriUyar(i: IstekGirdisi, yeni: boolean, destek: number) {
  const yoneticiler = await sql()<{ id: string; email: string }[]>`
    select p.id, u.email from profiller p join auth.users u on u.id = p.id where p.rol = 'admin'`;
  const ne = i.tur === "ders" ? `“${i.dersAdi}” dersi` : `“${i.dersAdi}” ${i.hafta}. hafta videosu`;
  const baslik = yeni ? `Yeni ${i.tur === "ders" ? "ders" : "video"} isteği` : `İsteğe destek (${destek} öğrenci)`;
  const govde = `${ne} istendi.${destek > 1 ? ` Toplam ${destek} öğrenci istiyor.` : ""}`;
  await Promise.all(yoneticiler.map((y) => kullaniciyaGonder(y.id, { baslik, govde, href: "/admin/istekler", etiket: "istek" }).catch(() => 0)));
  if (yeni && epostaHazirMi()) {
    const icerik = sablon({ baslik, metin: `${govde}\n\nİstekleri yönetim panelinden görebilirsin.`, dugme: { ad: "İstekleri aç", href: `${siteAdresi()}/admin/istekler` } });
    await Promise.all(yoneticiler.map((y) => epostaGonder({ kime: y.email, konu: `e-üni: ${baslik} · ${i.dersAdi}`, ...icerik }).catch((e) => console.error("istek e-postası:", e))));
  }
}

const siteAdresi = () => (process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "")).replace(/\/$/, "");

export type BolumIstegi = { anahtar: string; tur: IstekTuru; dersId: string | null; dersAdi: string; hafta: number | null; durum: IstekDurumu; destek: number; benim: boolean };

/** Bir bölümün istekleri (öğrencinin kendi desteği işaretli) — ders sayfalarında "N öğrenci istedi" için */
export async function bolumIstekleri(bolumId: string, kullaniciId: string): Promise<BolumIstegi[]> {
  return sql()<BolumIstegi[]>`
    select i.anahtar, i.tur, i.ders_id as "dersId", i.ders_adi as "dersAdi", i.hafta, i.durum,
      (select count(*)::int from icerik_istek_destekleri d where d.istek_id = i.id) as destek,
      exists (select 1 from icerik_istek_destekleri d where d.istek_id = i.id and d.kullanici_id = ${kullaniciId}) as benim
    from icerik_istekleri i where i.bolum_id = ${bolumId} and i.durum <> 'reddedildi'
    order by i.olusturulma`.catch(() => []);
}

export type YonetimIstegi = {
  id: string; tur: IstekTuru; bolumId: string; dersId: string | null; dersAdi: string; hafta: number | null;
  durum: IstekDurumu; destek: number; olusturulma: Date; guncelleme: Date; universiteler: string[];
};

/** Yönetim: tüm istekler, açık olanlar önce ve en çok istenen üstte */
export async function tumIstekler(): Promise<YonetimIstegi[]> {
  return sql()<YonetimIstegi[]>`
    select i.id, i.tur, i.bolum_id as "bolumId", i.ders_id as "dersId", i.ders_adi as "dersAdi", i.hafta, i.durum,
      count(d.kullanici_id)::int as destek, i.olusturulma, i.guncelleme,
      coalesce(array_remove(array_agg(distinct p.universite), null), '{}') as universiteler
    from icerik_istekleri i
    left join icerik_istek_destekleri d on d.istek_id = i.id
    left join profiller p on p.id = d.kullanici_id
    group by i.id
    order by (i.durum in ('bekliyor', 'hazirlaniyor')) desc, count(d.kullanici_id) desc, i.olusturulma desc
    limit 300`.catch(() => []);
}

export async function bekleyenIstekSayisi(): Promise<{ n: number; son: Date | null }> {
  const [r] = await sql()<{ n: number; son: Date | null }[]>`
    select count(*)::int as n, max(guncelleme) as son from icerik_istekleri where durum = 'bekliyor'`.catch(() => [{ n: 0, son: null }]);
  return r;
}

/** Yönetici durumu değiştirir; "yayında" olunca isteyen öğrencilere telefon bildirimi gider (zilde de görünür) */
export async function durumDegistir(id: string, durum: IstekDurumu): Promise<boolean> {
  const [r] = await sql()<{ id: string; tur: IstekTuru; ders_adi: string; hafta: number | null; bolum_id: string; ders_id: string | null; onceki: IstekDurumu }[]>`
    update icerik_istekleri i set durum = ${durum}, guncelleme = now()
    from (select id, durum as onceki from icerik_istekleri where id = ${id}) o
    where i.id = o.id returning i.id, i.tur, i.ders_adi, i.hafta, i.bolum_id, i.ders_id, o.onceki`;
  if (!r) return false;
  if (durum === "yayinda" && r.onceki !== "yayinda") await isteyenlereHaberVer([r]).catch((e) => console.error("yayın bildirimi:", e));
  return true;
}

function istekAdresi(r: { bolum_id: string; ders_id: string | null; hafta: number | null; tur: IstekTuru }) {
  if (!r.ders_id) return `/dersler/${r.bolum_id}`;
  return r.tur === "video" && r.hafta ? `/dersler/${r.bolum_id}/${r.ders_id}/hafta/${r.hafta}` : `/dersler/${r.bolum_id}/${r.ders_id}`;
}

async function isteyenlereHaberVer(liste: { id: string; tur: IstekTuru; ders_adi: string; hafta: number | null; bolum_id: string; ders_id: string | null }[]) {
  for (const r of liste) {
    const ogrenciler = await sql()<{ kullanici_id: string }[]>`select kullanici_id from icerik_istek_destekleri where istek_id = ${r.id}`;
    const m = {
      baslik: r.tur === "ders" ? "İstediğin ders yayında" : "İstediğin video yayında",
      govde: r.tur === "ders" ? `${r.ders_adi} dersinin içerikleri eklendi.` : `${r.ders_adi} · ${r.hafta}. hafta konu anlatım videosu eklendi.`,
      href: istekAdresi(r), etiket: `istek-${r.id}`,
    };
    await Promise.all(ogrenciler.map((o) => kullaniciyaGonder(o.kullanici_id, m).catch(() => 0)));
  }
}

/**
 * İçerik eşitlemesinden sonra çağrılır: müfredatı yayına giren derslerin ve videosu eklenen haftaların
 * istekleri kendiliğinden "yayında" olur ve isteyenlere haber verilir.
 */
export async function yayinlananIstekleriKapat(): Promise<number> {
  const db = sql();
  // Ortak derslerin müfredatı tek kopyadır ("ortak-matematik-1"); bölüm dersinin isteği o kopyayla eşleşir
  const ortak = Object.entries(ortakHarita as Record<string, string>);
  const kapanan = await db<{ id: string; tur: IstekTuru; ders_adi: string; hafta: number | null; bolum_id: string; ders_id: string | null }[]>`
    update icerik_istekleri i set durum = 'yayinda', guncelleme = now()
    from mufredatlar m
    where m.ders_id = coalesce((select x.icerik from unnest(${ortak.map((e) => e[0])}::text[], ${ortak.map((e) => e[1])}::text[]) as x(ders, icerik)
                                where x.ders = i.ders_id), i.ders_id)
      and i.durum in ('bekliyor', 'hazirlaniyor')
      and (
        i.tur = 'ders'
        or (i.tur = 'video' and exists (
          select 1 from jsonb_array_elements(m.haftalar) h
          where (h->>'hafta')::int = i.hafta and jsonb_array_length(coalesce(h->'videolar', '[]'::jsonb)) > 0))
      )
    returning i.id, i.tur, i.ders_adi, i.hafta, i.bolum_id, i.ders_id`.catch((e) => { console.error("istek kapatma:", e); return []; });
  if (kapanan.length) await isteyenlereHaberVer(kapanan).catch((e) => console.error("yayın bildirimi:", e));
  return kapanan.length;
}

/** Öğrencinin zilinde: son 30 günde yayına giren istekleri */
export async function yayinlananIsteklerim(kullaniciId: string): Promise<{ id: string; tur: IstekTuru; dersAdi: string; hafta: number | null; href: string }[]> {
  const r = await sql()<{ id: string; tur: IstekTuru; ders_adi: string; hafta: number | null; bolum_id: string; ders_id: string | null }[]>`
    select i.id, i.tur, i.ders_adi, i.hafta, i.bolum_id, i.ders_id
    from icerik_istekleri i join icerik_istek_destekleri d on d.istek_id = i.id
    where d.kullanici_id = ${kullaniciId} and i.durum = 'yayinda' and i.guncelleme > now() - interval '30 days'
    order by i.guncelleme desc limit 5`.catch(() => []);
  return r.map((x) => ({ id: x.id, tur: x.tur, dersAdi: x.ders_adi, hafta: x.hafta, href: istekAdresi(x) }));
}
