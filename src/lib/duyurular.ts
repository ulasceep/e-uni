import "server-only";
import { sql } from "./db";
import { epostaHazirMi, iptalImzasi, sablon, topluGonder } from "./eposta";
import { gonder, pushHazirMi, type AboneSatiri } from "./push";
import { siteAyarlari } from "./siteAyarlari";

export type DuyuruHedefi = { universite?: string; bolumId?: string; uyelik?: "uye" | "uyesiz" };
export type DuyuruKanali = "site" | "push" | "eposta";
export type DuyuruSonucu = {
  push?: { gonderilen: number; son?: string; bitti: boolean };
  eposta?: { gonderilen: number; son?: string; bitti: boolean; hata?: string };
};
export type Duyuru = { id: string; baslik: string; metin: string; href: string | null; hedef: DuyuruHedefi; kanallar: DuyuruKanali[]; sonuc: DuyuruSonucu; olusturulma: Date };

/** Hedef kitleye uyan öğrenciler (SQL koşulu; "p" profiller tablosu) */
function hedefKosulu(db: ReturnType<typeof sql>, h: DuyuruHedefi) {
  const k = [db`true`];
  if (h.universite) k.push(db`p.universite = ${h.universite}`);
  if (h.bolumId) k.push(db`p.bolum_id = ${h.bolumId}`);
  if (h.uyelik) {
    const uye = db`exists (select 1 from uyelikler u where u.kullanici_id = p.id and u.baslangic <= now() and u.bitis > now())`;
    k.push(h.uyelik === "uye" ? uye : db`not ${uye}`);
  }
  return k.reduce((a, b) => db`${a} and ${b}`);
}

/** Gönderim öncesi: kaç kişiye, kaç telefona, kaç e-postaya gidecek */
export async function hedefSayilari(h: DuyuruHedefi): Promise<{ kisi: number; push: number; eposta: number }> {
  const db = sql();
  const k = hedefKosulu(db, h);
  const [r] = await db<{ kisi: number; push: number; eposta: number }[]>`
    select count(*)::int as kisi,
      (select count(*) from push_abonelikleri a join profiller p on p.id = a.kullanici_id where ${k})::int as push,
      count(*) filter (where p.eposta_izni is not null)::int as eposta
    from profiller p where ${k}`;
  return r;
}

export async function duyuruOlustur(gonderen: string, d: { baslik: string; metin: string; href: string | null; hedef: DuyuruHedefi; kanallar: DuyuruKanali[] }): Promise<string> {
  const sonuc: DuyuruSonucu = {};
  if (d.kanallar.includes("push")) sonuc.push = { gonderilen: 0, bitti: false };
  if (d.kanallar.includes("eposta")) sonuc.eposta = { gonderilen: 0, bitti: false };
  const [r] = await sql()<{ id: string }[]>`
    insert into duyurular (baslik, metin, href, hedef, kanallar, sonuc, gonderen)
    values (${d.baslik}, ${d.metin}, ${d.href}, ${sql().json(d.hedef)}, ${d.kanallar}, ${sql().json(sonuc)}, ${gonderen}) returning id`;
  return r.id;
}

/**
 * Telefon ve e-posta gönderimini süre sınırı içinde ilerletir; kaldığı yeri kaydeder.
 * Bitmezse yönetici "Kalanları gönder" ile devam ettirir (sunucusuz fonksiyon süresi sınırlı).
 */
export async function duyuruGonder(id: string, sureMs = 45_000, siteAdresi = ""): Promise<DuyuruSonucu> {
  const bas = Date.now();
  const db = sql();
  const [d] = await db<{ baslik: string; metin: string; href: string | null; hedef: DuyuruHedefi; sonuc: DuyuruSonucu }[]>`select baslik, metin, href, hedef, sonuc from duyurular where id = ${id}`;
  if (!d) throw new Error("Duyuru bulunamadı.");
  const s = d.sonuc;
  const k = hedefKosulu(db, d.hedef);
  const kaydet = () => db`update duyurular set sonuc = ${db.json(s)} where id = ${id}`;

  // Telefon bildirimleri
  if (s.push && !s.push.bitti) {
    if (!pushHazirMi()) s.push.bitti = true;
    while (!s.push.bitti && Date.now() - bas < sureMs) {
      const parti = await db<AboneSatiri[]>`
        select a.endpoint, a.kullanici_id, a.p256dh, a.auth from push_abonelikleri a join profiller p on p.id = a.kullanici_id
        where ${k} and a.endpoint > ${s.push.son ?? ""} order by a.endpoint limit 100`;
      if (!parti.length) { s.push.bitti = true; break; }
      for (const a of parti) {
        if (await gonder(a, { baslik: d.baslik, govde: d.metin.slice(0, 180), href: d.href ?? "/panel", etiket: `duyuru-${id}` })) s.push.gonderilen++;
        s.push.son = a.endpoint;
        if (Date.now() - bas > sureMs) break;
      }
      await kaydet();
    }
  }

  // E-posta (yalnızca ticari ileti izni verenlere; her e-postada abonelikten çıkma bağlantısı)
  if (s.eposta && !s.eposta.bitti) {
    if (!epostaHazirMi()) { s.eposta.bitti = true; s.eposta.hata = "E-posta servisi tanımlı değil (RESEND_API_KEY)."; }
    const ayar = await siteAyarlari();
    const kunye = [ayar.unvan, ayar.adres].filter(Boolean).join(" · ");
    while (!s.eposta.bitti && Date.now() - bas < sureMs) {
      const parti = await db<{ id: string; email: string }[]>`
        select p.id, u.email from profiller p join auth.users u on u.id = p.id
        where ${k} and p.eposta_izni is not null and p.id::text > ${s.eposta.son ?? ""} order by p.id::text limit 100`;
      if (!parti.length) { s.eposta.bitti = true; break; }
      const liste = parti.map((x) => {
        const iptal = `${siteAdresi}/eposta-iptal?u=${x.id}&t=${iptalImzasi(x.id)}`;
        const icerik = sablon({ baslik: d.baslik, metin: d.metin, dugme: d.href ? { ad: "Hemen bak", href: d.href.startsWith("/") ? siteAdresi + d.href : d.href } : undefined, kunye, iptalHref: iptal });
        // E-posta uygulamalarının "abonelikten çık" düğmesi doğrudan API'ye POST eder (RFC 8058)
        const tekTik = `${siteAdresi}/api/eposta-iptal?u=${x.id}&t=${iptalImzasi(x.id)}`;
        return { kime: x.email, konu: d.baslik, ...icerik, basliklar: { "List-Unsubscribe": `<${tekTik}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } };
      });
      try {
        s.eposta.gonderilen += await topluGonder(liste);
        s.eposta.son = parti[parti.length - 1].id;
      } catch (e) {
        s.eposta.hata = (e as Error).message.slice(0, 200);
        break;
      }
      await kaydet();
    }
  }
  await kaydet();
  return s;
}

export async function duyurulariListele(limit = 30): Promise<Duyuru[]> {
  return sql()<Duyuru[]>`select id, baslik, metin, href, hedef, kanallar, sonuc, olusturulma from duyurular order by olusturulma desc limit ${limit}`;
}

/** Zil menüsü: son 14 günün, öğrenciyi kapsayan site içi duyuruları */
export async function ogrenciDuyurulari(kullaniciId: string): Promise<{ id: string; baslik: string; metin: string; href: string | null }[]> {
  return sql()<{ id: string; baslik: string; metin: string; href: string | null }[]>`
    select d.id, d.baslik, d.metin, d.href from duyurular d, profiller p
    where p.id = ${kullaniciId} and 'site' = any(d.kanallar) and d.olusturulma > now() - interval '14 days'
      and (d.hedef->>'universite' is null or d.hedef->>'universite' = p.universite)
      and (d.hedef->>'bolumId' is null or d.hedef->>'bolumId' = p.bolum_id)
      and (d.hedef->>'uyelik' is null or (d.hedef->>'uyelik' = 'uye') =
           exists (select 1 from uyelikler u where u.kullanici_id = p.id and u.baslangic <= now() and u.bitis > now()))
    order by d.olusturulma desc limit 5`;
}
