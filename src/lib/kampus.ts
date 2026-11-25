import "server-only";
import { sql } from "./db";
import { bolumDersleri, tumDersler } from "./depo";
import type { Profil } from "./uyelik";

export type KampusTuru = "soru" | "sinav" | "not" | "grup";
export const KAMPUS_TURLERI: Record<KampusTuru, { ad: string; cogul: string; ikon: string; renk: string; aciklama: string }> = {
  soru: { ad: "Soru", cogul: "Sorular", ikon: "❓", renk: "bg-mavi-100 text-mavi-800", aciklama: "Takıldığın bir konuyu ya da soruyu sor" },
  sinav: { ad: "Sınav deneyimi", cogul: "Sınav deneyimleri", ikon: "🎯", renk: "bg-seftali text-seftali-koyu", aciklama: "Sınavda neler çıktı, hoca nasıl sordu?" },
  not: { ad: "Not / ipucu", cogul: "Notlar", ikon: "📝", renk: "bg-nane text-nane-koyu", aciklama: "Kendi notunu, özetini ya da ipucunu paylaş" },
  grup: { ad: "Çalışma grubu", cogul: "Çalışma grupları", ikon: "👥", renk: "bg-lila text-lila-koyu", aciklama: "Birlikte çalışacak arkadaş bul" },
};
export const SINAV_ADLARI: Record<string, string> = { vize: "Vize", final: "Final", butunleme: "Bütünleme", quiz: "Quiz", odev: "Ödev / proje" };
export const SORU_TIPLERI: Record<string, string> = { klasik: "Klasik", coktan: "Çoktan seçmeli", dy: "Doğru / Yanlış", bosluk: "Boşluk doldurma", uygulama: "Uygulama / kod" };
/** Bu sayıda farklı kişi şikayet edince içerik yönetici bakana kadar gizlenir */
export const GIZLEME_ESIGI = 3;
const SAYFA = 20;

export type SinavEki = { sinav?: string; donem?: string; hoca?: string; tipler?: string[]; konular?: string };

export type Yazar = { ad: string; sinif: number; universite: string; bolumAd?: string };
export type KampusGonderi = {
  id: string; kullaniciId: string; tur: KampusTuru; dersId: string; dersAd: string; baslik: string; metin: string; ek: SinavEki;
  oy: number; cevapSayisi: number; cozuldu: boolean; gizli: boolean; sikayet: number; olusturulma: Date;
  yazar: Yazar; benimMi: boolean; oyVerdim: boolean;
};
export type KampusCevap = {
  id: string; kullaniciId: string; metin: string; oy: number; gizli: boolean; sikayet: number; olusturulma: Date;
  yazar: Yazar; benimMi: boolean; oyVerdim: boolean; enIyi: boolean;
};

/** Gizlilik: tam ad yerine "Mehmet D." gösterilir */
export const gorunenAd = (ad: string, soyad: string) => `${ad.trim().split(/\s+/)[0]} ${soyad.trim().slice(0, 1).toLocaleUpperCase("tr-TR")}.`;

// ---------------- Kötü söz filtresi ----------------
// Kısa kelimeler tam eşleşir (ör. "göt" ama "götürmek" değil); uzun kökler kelime başında eşleşir.
const TAM = ["aq", "amk", "amq", "göt", "got", "piç", "pic", "ibne", "gavat", "oç", "oc", "mk"];
const KOK = ["orospu", "siktir", "sikerim", "sikeyim", "sikik", "sikim", "yarrak", "yarak", "amına", "amina", "ananı", "anani", "pezevenk", "kahpe", "şerefsiz", "serefsiz", "puşt", "pust", "gerizekalı", "salak", "aptal"];
const kufurDeseni = new RegExp(`(?<![\\p{L}\\p{N}])(?:(?:${TAM.join("|")})(?![\\p{L}\\p{N}])|(?:${KOK.join("|")}))`, "iu");
export const uygunsuzMu = (metin: string) => kufurDeseni.test(metin.toLocaleLowerCase("tr-TR"));

// ---------------- Okuma ----------------
type Satir = {
  id: string; kullanici_id: string; tur: KampusTuru; ders_id: string; baslik: string; metin: string; ek: SinavEki;
  oy: number; cevap_sayisi: number; en_iyi_cevap: string | null; gizli: boolean; sikayet: number; olusturulma: Date;
  ad: string | null; soyad: string | null; sinif: number | null; universite: string; oy_verdim: boolean;
};

async function dersAdlari(): Promise<Map<string, string>> {
  return new Map((await tumDersler()).map((d) => [d.id, d.ad]));
}

function cevir(r: Satir, izleyen: string, adlar: Map<string, string>, kisaltilmis = false): KampusGonderi {
  return {
    id: r.id, kullaniciId: r.kullanici_id, tur: r.tur, dersId: r.ders_id, dersAd: r.ders_id === "genel" ? "Bölüm geneli" : adlar.get(r.ders_id) ?? r.ders_id,
    baslik: r.baslik, metin: kisaltilmis && r.metin.length > 280 ? r.metin.slice(0, 280).trimEnd() + "…" : r.metin, ek: r.ek ?? {},
    oy: r.oy, cevapSayisi: r.cevap_sayisi, cozuldu: Boolean(r.en_iyi_cevap), gizli: r.gizli, sikayet: r.sikayet, olusturulma: r.olusturulma,
    yazar: { ad: r.ad ? gorunenAd(r.ad, r.soyad ?? "") : "Silinmiş hesap", sinif: r.sinif ?? 0, universite: r.universite },
    benimMi: r.kullanici_id === izleyen, oyVerdim: r.oy_verdim,
  };
}

export type AkisFiltresi = {
  dersId: string | null; // null = bölümün tüm kanalları
  tur: KampusTuru | null;
  kapsam: "okul" | "tum";
  sirala: "yeni" | "populer";
  sayfa: number;
};

/** Kampüs akışı. Gizlenen içerik yalnızca sahibine ve yöneticiye görünür. */
export async function akisGetir(profil: Profil, izleyen: string, f: AkisFiltresi): Promise<{ gonderiler: KampusGonderi[]; dahaVar: boolean }> {
  const db = sql();
  const admin = profil.rol === "admin";
  const kosullar = [
    f.kapsam === "okul" ? db`g.universite = ${profil.universite}` : db`true`,
    f.dersId === null ? db`g.bolum_id = ${profil.bolumId}`
      : f.dersId === "genel" ? db`g.ders_id = 'genel' and g.bolum_id = ${profil.bolumId}`
      : db`g.ders_id = ${f.dersId}`,
    f.tur ? db`g.tur = ${f.tur}` : db`true`,
    admin ? db`true` : db`(not g.gizli or g.kullanici_id = ${izleyen})`,
  ];
  const nerede = kosullar.reduce((a, k) => db`${a} and ${k}`);
  const sira = f.sirala === "populer" ? db`(g.oy * 2 + g.cevap_sayisi) desc, g.olusturulma desc` : db`g.olusturulma desc`;
  const satirlar = await db<Satir[]>`
    select g.*, p.ad, p.soyad, p.sinif,
      exists (select 1 from kampus_oylar o where o.kullanici_id = ${izleyen} and o.hedef_id = g.id) as oy_verdim
    from kampus_gonderiler g left join profiller p on p.id = g.kullanici_id
    where ${nerede}
    order by ${sira}
    limit ${SAYFA + 1} offset ${(f.sayfa - 1) * SAYFA}`;
  const adlar = await dersAdlari();
  return { gonderiler: satirlar.slice(0, SAYFA).map((r) => cevir(r, izleyen, adlar, true)), dahaVar: satirlar.length > SAYFA };
}

export async function gonderiGetir(id: string, izleyen: string, admin: boolean): Promise<{ gonderi: KampusGonderi; cevaplar: KampusCevap[] } | null> {
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  const db = sql();
  const [r] = await db<Satir[]>`
    select g.*, p.ad, p.soyad, p.sinif,
      exists (select 1 from kampus_oylar o where o.kullanici_id = ${izleyen} and o.hedef_id = g.id) as oy_verdim
    from kampus_gonderiler g left join profiller p on p.id = g.kullanici_id where g.id = ${id}`;
  if (!r || (r.gizli && !admin && r.kullanici_id !== izleyen)) return null;
  const cs = await db<{ id: string; kullanici_id: string; metin: string; oy: number; gizli: boolean; sikayet: number; olusturulma: Date; ad: string | null; soyad: string | null; sinif: number | null; universite: string | null; oy_verdim: boolean }[]>`
    select c.*, p.ad, p.soyad, p.sinif, p.universite,
      exists (select 1 from kampus_oylar o where o.kullanici_id = ${izleyen} and o.hedef_id = c.id) as oy_verdim
    from kampus_cevaplar c left join profiller p on p.id = c.kullanici_id
    where c.gonderi_id = ${id} ${admin ? db`` : db`and (not c.gizli or c.kullanici_id = ${izleyen})`}
    order by (c.id = ${r.en_iyi_cevap ?? "00000000-0000-0000-0000-000000000000"}) desc, c.oy desc, c.olusturulma`;
  return {
    gonderi: cevir(r, izleyen, await dersAdlari()),
    cevaplar: cs.map((c) => ({
      id: c.id, kullaniciId: c.kullanici_id, metin: c.metin, oy: c.oy, gizli: c.gizli, sikayet: c.sikayet, olusturulma: c.olusturulma,
      yazar: { ad: c.ad ? gorunenAd(c.ad, c.soyad ?? "") : "Silinmiş hesap", sinif: c.sinif ?? 0, universite: c.universite ?? "" },
      benimMi: c.kullanici_id === izleyen, oyVerdim: c.oy_verdim, enIyi: c.id === r.en_iyi_cevap,
    })),
  };
}

/** Öğrencinin paylaşım yapabileceği kanallar: bölüm geneli + bölümünün dersleri */
export async function kanallar(profil: Profil): Promise<{ id: string; ad: string; kod?: string; sinif?: number }[]> {
  const dersler = await bolumDersleri(profil.bolumId);
  return [{ id: "genel", ad: "Bölüm geneli" }, ...dersler.map((d) => ({ id: d.id, ad: d.ad, kod: d.kod, sinif: d.sinif }))];
}

// ---------------- Yazma ----------------
export async function gonderiOlustur(kullaniciId: string, profil: Profil, g: { tur: KampusTuru; dersId: string; baslik: string; metin: string; ek: SinavEki }): Promise<string> {
  const [r] = await sql()<{ id: string }[]>`
    insert into kampus_gonderiler (kullanici_id, universite, bolum_id, ders_id, tur, baslik, metin, ek)
    values (${kullaniciId}, ${profil.universite}, ${profil.bolumId}, ${g.dersId}, ${g.tur}, ${g.baslik}, ${g.metin}, ${sql().json(g.ek)})
    returning id`;
  return r.id;
}

export async function cevapEkle(kullaniciId: string, gonderiId: string, metin: string, admin: boolean): Promise<string | null> {
  return sql().begin(async (tx) => {
    const [g] = await tx<{ gizli: boolean; kullanici_id: string }[]>`select gizli, kullanici_id from kampus_gonderiler where id = ${gonderiId} for update`;
    if (!g || (g.gizli && !admin && g.kullanici_id !== kullaniciId)) return null;
    const [c] = await tx<{ id: string }[]>`insert into kampus_cevaplar (gonderi_id, kullanici_id, metin) values (${gonderiId}, ${kullaniciId}, ${metin}) returning id`;
    await tx`update kampus_gonderiler set cevap_sayisi = cevap_sayisi + 1 where id = ${gonderiId}`;
    return c.id;
  });
}

type Hedef = { tur: "gonderi" | "cevap"; kullaniciId: string; gonderiId: string };
async function hedefBul(id: string): Promise<Hedef | null> {
  const db = sql();
  const [g] = await db<{ kullanici_id: string }[]>`select kullanici_id from kampus_gonderiler where id = ${id}`;
  if (g) return { tur: "gonderi", kullaniciId: g.kullanici_id, gonderiId: id };
  const [c] = await db<{ kullanici_id: string; gonderi_id: string }[]>`select kullanici_id, gonderi_id from kampus_cevaplar where id = ${id}`;
  return c ? { tur: "cevap", kullaniciId: c.kullanici_id, gonderiId: c.gonderi_id } : null;
}

/** "Faydalı" oyu verir ya da geri alır. Yeni durumu döndürür. */
export async function oyDegistir(kullaniciId: string, hedefId: string): Promise<{ oyVerdim: boolean; oy: number } | string> {
  const h = await hedefBul(hedefId);
  if (!h) return "İçerik bulunamadı.";
  if (h.kullaniciId === kullaniciId) return "Kendi paylaşımına oy veremezsin.";
  return sql().begin(async (tx) => {
    const eklenen = await tx`insert into kampus_oylar (kullanici_id, hedef_id) values (${kullaniciId}, ${hedefId}) on conflict do nothing returning hedef_id`;
    const fark = eklenen.length ? 1 : -1;
    if (!eklenen.length) await tx`delete from kampus_oylar where kullanici_id = ${kullaniciId} and hedef_id = ${hedefId}`;
    const [r] = h.tur === "gonderi"
      ? await tx<{ oy: number }[]>`update kampus_gonderiler set oy = greatest(0, oy + ${fark}) where id = ${hedefId} returning oy`
      : await tx<{ oy: number }[]>`update kampus_cevaplar set oy = greatest(0, oy + ${fark}) where id = ${hedefId} returning oy`;
    return { oyVerdim: fark === 1, oy: r.oy };
  });
}

export async function sikayetEt(kullaniciId: string, hedefId: string, neden: string): Promise<string | null> {
  const h = await hedefBul(hedefId);
  if (!h) return "İçerik bulunamadı.";
  if (h.kullaniciId === kullaniciId) return "Kendi paylaşımını şikayet edemezsin; istersen silebilirsin.";
  await sql().begin(async (tx) => {
    const yeni = await tx`insert into kampus_sikayetler (kullanici_id, hedef_id, tur, neden) values (${kullaniciId}, ${hedefId}, ${h.tur}, ${neden})
                          on conflict do nothing returning hedef_id`;
    if (!yeni.length) return;
    if (h.tur === "gonderi") await tx`update kampus_gonderiler set sikayet = sikayet + 1, gizli = gizli or sikayet + 1 >= ${GIZLEME_ESIGI} where id = ${hedefId}`;
    else await tx`update kampus_cevaplar set sikayet = sikayet + 1, gizli = gizli or sikayet + 1 >= ${GIZLEME_ESIGI} where id = ${hedefId}`;
  });
  return null;
}

/** Soru sahibi en iyi cevabı seçer (aynı cevaba tekrar basınca seçim kalkar) */
export async function enIyiSec(kullaniciId: string, cevapId: string): Promise<string | null> {
  const [c] = await sql()<{ gonderi_id: string; sahip: string; tur: KampusTuru; en_iyi_cevap: string | null }[]>`
    select c.gonderi_id, g.kullanici_id as sahip, g.tur, g.en_iyi_cevap from kampus_cevaplar c join kampus_gonderiler g on g.id = c.gonderi_id where c.id = ${cevapId}`;
  if (!c) return "Cevap bulunamadı.";
  if (c.sahip !== kullaniciId) return "En iyi cevabı yalnızca soruyu soran seçebilir.";
  if (c.tur !== "soru") return "En iyi cevap yalnızca sorularda seçilebilir.";
  await sql()`update kampus_gonderiler set en_iyi_cevap = ${c.en_iyi_cevap === cevapId ? null : cevapId} where id = ${c.gonderi_id}`;
  return null;
}

/** Sahibi ya da yönetici siler. Silinen gönderinin cevapları da silinir. */
export async function icerikSil(kullaniciId: string, hedefId: string, admin: boolean): Promise<string | null> {
  const h = await hedefBul(hedefId);
  if (!h) return "İçerik bulunamadı.";
  if (h.kullaniciId !== kullaniciId && !admin) return "Bu içeriği silme yetkin yok.";
  await sql().begin(async (tx) => {
    if (h.tur === "gonderi") {
      await tx`delete from kampus_oylar where hedef_id in (select id from kampus_cevaplar where gonderi_id = ${hedefId}) or hedef_id = ${hedefId}`;
      await tx`delete from kampus_sikayetler where hedef_id in (select id from kampus_cevaplar where gonderi_id = ${hedefId}) or hedef_id = ${hedefId}`;
      await tx`delete from kampus_gonderiler where id = ${hedefId}`;
    } else {
      await tx`delete from kampus_oylar where hedef_id = ${hedefId}`;
      await tx`delete from kampus_sikayetler where hedef_id = ${hedefId}`;
      await tx`delete from kampus_cevaplar where id = ${hedefId}`;
      await tx`update kampus_gonderiler set cevap_sayisi = greatest(0, cevap_sayisi - 1),
                 en_iyi_cevap = case when en_iyi_cevap = ${hedefId} then null else en_iyi_cevap end where id = ${h.gonderiId}`;
    }
  });
  return null;
}

// ---------------- Yönetim ----------------
export type SikayetliIcerik = {
  id: string; tur: "gonderi" | "cevap"; gonderiId: string; baslik: string; metin: string; yazar: string; universite: string;
  sikayet: number; gizli: boolean; nedenler: string[]; olusturulma: Date;
};

export async function sikayetliIcerikler(): Promise<SikayetliIcerik[]> {
  const db = sql();
  const satirlar = await db<{ id: string; tur: "gonderi" | "cevap"; gonderi_id: string; baslik: string; metin: string; ad: string | null; soyad: string | null; universite: string; sikayet: number; gizli: boolean; nedenler: string[]; olusturulma: Date }[]>`
    select g.id, 'gonderi' as tur, g.id as gonderi_id, g.baslik, g.metin, p.ad, p.soyad, g.universite, g.sikayet, g.gizli, g.olusturulma,
      array(select s.neden from kampus_sikayetler s where s.hedef_id = g.id) as nedenler
    from kampus_gonderiler g left join profiller p on p.id = g.kullanici_id where g.sikayet > 0
    union all
    select c.id, 'cevap', c.gonderi_id, g.baslik, c.metin, p.ad, p.soyad, g.universite, c.sikayet, c.gizli, c.olusturulma,
      array(select s.neden from kampus_sikayetler s where s.hedef_id = c.id)
    from kampus_cevaplar c join kampus_gonderiler g on g.id = c.gonderi_id left join profiller p on p.id = c.kullanici_id where c.sikayet > 0
    order by gizli desc, sikayet desc, olusturulma desc
    limit 200`;
  return satirlar.map((r) => ({
    id: r.id, tur: r.tur, gonderiId: r.gonderi_id, baslik: r.baslik, metin: r.metin, yazar: r.ad ? `${r.ad} ${r.soyad ?? ""}`.trim() : "Silinmiş hesap",
    universite: r.universite, sikayet: r.sikayet, gizli: r.gizli, nedenler: r.nedenler, olusturulma: r.olusturulma,
  }));
}

/** Yönetici şikayetleri yersiz bulursa içeriği yeniden yayınlar */
export async function sikayetleriTemizle(hedefId: string): Promise<void> {
  await sql().begin(async (tx) => {
    await tx`delete from kampus_sikayetler where hedef_id = ${hedefId}`;
    await tx`update kampus_gonderiler set sikayet = 0, gizli = false where id = ${hedefId}`;
    await tx`update kampus_cevaplar set sikayet = 0, gizli = false where id = ${hedefId}`;
  });
}

export async function kampusOzeti(): Promise<{ gonderi: number; cevap: number; bekleyen: number }> {
  const [r] = await sql()<{ gonderi: number; cevap: number; bekleyen: number }[]>`
    select (select count(*) from kampus_gonderiler)::int as gonderi, (select count(*) from kampus_cevaplar)::int as cevap,
      ((select count(*) from kampus_gonderiler where sikayet > 0) + (select count(*) from kampus_cevaplar where sikayet > 0))::int as bekleyen`;
  return r;
}

/** Bildirim: son 7 günde başkalarının cevap yazdığı kendi gönderilerim */
export async function yeniCevaplar(kullaniciId: string): Promise<{ id: string; baslik: string; sayi: number; son: string }[]> {
  return sql()<{ id: string; baslik: string; sayi: number; son: string }[]>`
    select g.id, g.baslik, count(*)::int as sayi, max(c.id::text) as son
    from kampus_gonderiler g join kampus_cevaplar c on c.gonderi_id = g.id
    where g.kullanici_id = ${kullaniciId} and c.kullanici_id <> ${kullaniciId} and not c.gizli and c.olusturulma > now() - interval '7 days'
    group by g.id, g.baslik order by max(c.olusturulma) desc limit 3`;
}
