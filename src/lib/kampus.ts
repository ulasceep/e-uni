import "server-only";
import { sql } from "./db";
import { bolumDersleri, tumDersler } from "./depo";
import { ogrencininDersleri } from "./okulMufredati";
import type { Profil } from "./uyelik";
import type { IkonAdi } from "@/components/Ikon";

export type KampusTuru = "soru" | "sinav" | "not";
export const KAMPUS_TURLERI: Record<KampusTuru, { ad: string; cogul: string; ikon: IkonAdi; renk: string; aciklama: string }> = {
  soru: { ad: "Soru", cogul: "Sorular", ikon: "soru", renk: "bg-mavi-100 text-mavi-800", aciklama: "Takıldığın bir konuyu ya da soruyu sor" },
  sinav: { ad: "Sınav deneyimi", cogul: "Sınav deneyimleri", ikon: "hedef", renk: "bg-seftali text-seftali-koyu", aciklama: "Sınavda neler çıktı, hoca nasıl sordu?" },
  not: { ad: "Not / ipucu", cogul: "Notlar", ikon: "belge", renk: "bg-nane text-nane-koyu", aciklama: "Kendi notunu, özetini ya da ipucunu paylaş" },
};
export const SINAV_ADLARI: Record<string, string> = { vize: "Vize", final: "Final", butunleme: "Bütünleme", quiz: "Quiz", odev: "Ödev / proje" };
export const SORU_TIPLERI: Record<string, string> = { klasik: "Klasik", coktan: "Çoktan seçmeli", dy: "Doğru / Yanlış", bosluk: "Boşluk doldurma", uygulama: "Uygulama / kod" };
/** Bu sayıda farklı kişi şikayet edince içerik yönetici bakana kadar gizlenir */
export const GIZLEME_ESIGI = 3;
const SAYFA = 20;

export type SinavEki = { sinav?: string; donem?: string; hoca?: string; tipler?: string[]; konular?: string };

export type Yazar = { ad: string; sinif: number; dogrulanmis: boolean };
/** Puan özeti: ortalama (1 ondalık) ve kaç kişinin puan verdiği; benim = izleyenin verdiği puan */
export type Puan = { ortalama: number | null; sayi: number; benim: number | null };
const puanOzeti = (toplam: number, sayi: number, benim: number | null): Puan => ({ ortalama: sayi ? Math.round((toplam / sayi) * 10) / 10 : null, sayi, benim });
export type KampusGonderi = {
  id: string; kullaniciId: string; tur: KampusTuru; dersId: string; dersAd: string; baslik: string; metin: string; ek: SinavEki;
  puan: Puan; cevapSayisi: number; cozuldu: boolean; gizli: boolean; sikayet: number; olusturulma: Date;
  yazar: Yazar; benimMi: boolean; gorseller: string[];
};
export type KampusCevap = {
  id: string; kullaniciId: string; metin: string; puan: Puan; gizli: boolean; sikayet: number; olusturulma: Date;
  yazar: Yazar; benimMi: boolean; enIyi: boolean; gorseller: string[];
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
  puan_toplam: number; puan_sayisi: number; cevap_sayisi: number; en_iyi_cevap: string | null; gizli: boolean; sikayet: number; olusturulma: Date;
  ad: string | null; soyad: string | null; sinif: number | null; universite: string; benim_puan: number | null; dogrulanmis: boolean;
};

async function dersAdlari(): Promise<Map<string, string>> {
  return new Map((await tumDersler()).map((d) => [d.id, d.ad]));
}

function cevir(r: Satir, izleyen: string, adlar: Map<string, string>, kisaltilmis = false): KampusGonderi {
  return {
    id: r.id, kullaniciId: r.kullanici_id, tur: r.tur, dersId: r.ders_id, dersAd: r.ders_id === "genel" ? "Bölüm geneli" : adlar.get(r.ders_id) ?? r.ders_id,
    baslik: r.baslik, metin: kisaltilmis && r.metin.length > 280 ? r.metin.slice(0, 280).trimEnd() + "…" : r.metin, ek: r.ek ?? {},
    puan: puanOzeti(r.puan_toplam, r.puan_sayisi, r.benim_puan), cevapSayisi: r.cevap_sayisi, cozuldu: Boolean(r.en_iyi_cevap),
    gizli: r.gizli, sikayet: r.sikayet, olusturulma: r.olusturulma,
    yazar: { ad: r.ad ? gorunenAd(r.ad, r.soyad ?? "") : "Silinmiş hesap", sinif: r.sinif ?? 0, dogrulanmis: Boolean(r.dogrulanmis) },
    benimMi: r.kullanici_id === izleyen, gorseller: [],
  };
}

export type AkisFiltresi = {
  dersId: string | null; // null = bölümün tüm kanalları
  tur: KampusTuru | null;
  sirala: "yeni" | "puan";
  sayfa: number;
};

/**
 * "En yüksek puan" sıralaması: az sayıda puanla öne geçmeyi önlemek için Bayes ortalaması kullanılır
 * (her içeriğe 3 yıldızlık 2 sanal puan eklenmiş gibi). 1 kişinin 5 yıldızı, 20 kişinin 4,6 ortalamasını geçemez.
 */
const BAYES = (t: string) => `(${t}.puan_toplam + 6.0) / (${t}.puan_sayisi + 2)`;

/** Kampüs akışı: yalnızca öğrencinin kendi üniversitesi. Gizlenen içerik yalnızca sahibine ve yöneticiye görünür. */
export async function akisGetir(profil: Profil, izleyen: string, f: AkisFiltresi): Promise<{ gonderiler: KampusGonderi[]; dahaVar: boolean }> {
  const db = sql();
  const admin = profil.rol === "admin";
  const kosullar = [
    admin ? db`true` : db`g.universite = ${profil.universite}`,
    f.dersId === null ? db`g.bolum_id = ${profil.bolumId}`
      : f.dersId === "genel" ? db`g.ders_id = 'genel' and g.bolum_id = ${profil.bolumId}`
      : db`g.ders_id = ${f.dersId}`,
    f.tur ? db`g.tur = ${f.tur}` : db`true`,
    admin ? db`true` : db`(not g.gizli or g.kullanici_id = ${izleyen})`,
  ];
  const nerede = kosullar.reduce((a, k) => db`${a} and ${k}`);
  const sira = f.sirala === "puan" ? db`${db.unsafe(BAYES("g"))} desc, g.puan_sayisi desc, g.olusturulma desc` : db`g.olusturulma desc`;
  const satirlar = await db<Satir[]>`
    select g.*, p.ad, p.soyad, p.sinif, (to_jsonb(p)->>'okul_dogrulama') is not null as dogrulanmis,
      (select o.puan from kampus_puanlar o where o.kullanici_id = ${izleyen} and o.hedef_id = g.id) as benim_puan
    from kampus_gonderiler g left join profiller p on p.id = g.kullanici_id
    where ${nerede}
    order by ${sira}
    limit ${SAYFA + 1} offset ${(f.sayfa - 1) * SAYFA}`;
  const adlar = await dersAdlari();
  const gonderiler = satirlar.slice(0, SAYFA).map((r) => cevir(r, izleyen, adlar, true));
  const gorseller = await gorselIdleri({ gonderiIdler: gonderiler.map((g) => g.id) }).catch(() => new Map<string, string[]>());
  for (const g of gonderiler) g.gorseller = gorseller.get(g.id) ?? [];
  return { gonderiler, dahaVar: satirlar.length > SAYFA };
}

export async function gonderiGetir(id: string, izleyen: string, profil: Profil): Promise<{ gonderi: KampusGonderi; cevaplar: KampusCevap[] } | null> {
  const admin = profil.rol === "admin";
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  const db = sql();
  const [r] = await db<Satir[]>`
    select g.*, p.ad, p.soyad, p.sinif, (to_jsonb(p)->>'okul_dogrulama') is not null as dogrulanmis,
      (select o.puan from kampus_puanlar o where o.kullanici_id = ${izleyen} and o.hedef_id = g.id) as benim_puan
    from kampus_gonderiler g left join profiller p on p.id = g.kullanici_id where g.id = ${id}`;
  if (!r || (r.gizli && !admin && r.kullanici_id !== izleyen)) return null;
  // Paylaşımlar yalnızca aynı üniversitenin öğrencilerine açık
  if (!admin && r.universite !== profil.universite) return null;
  const cs = await db<{ id: string; kullanici_id: string; metin: string; puan_toplam: number; puan_sayisi: number; gizli: boolean; sikayet: number; olusturulma: Date; ad: string | null; soyad: string | null; sinif: number | null; benim_puan: number | null; dogrulanmis: boolean }[]>`
    select c.*, p.ad, p.soyad, p.sinif, (to_jsonb(p)->>'okul_dogrulama') is not null as dogrulanmis,
      (select o.puan from kampus_puanlar o where o.kullanici_id = ${izleyen} and o.hedef_id = c.id) as benim_puan
    from kampus_cevaplar c left join profiller p on p.id = c.kullanici_id
    where c.gonderi_id = ${id} ${admin ? db`` : db`and (not c.gizli or c.kullanici_id = ${izleyen})`}
    order by (c.id = ${r.en_iyi_cevap ?? "00000000-0000-0000-0000-000000000000"}) desc, ${db.unsafe(BAYES("c"))} desc, c.olusturulma`;
  const gorseller = await gorselIdleri({ gonderiIdler: [r.id], cevapIdler: cs.map((c) => c.id) }).catch(() => new Map<string, string[]>());
  const gonderi = cevir(r, izleyen, await dersAdlari());
  gonderi.gorseller = gorseller.get(r.id) ?? [];
  return {
    gonderi,
    cevaplar: cs.map((c) => ({
      id: c.id, kullaniciId: c.kullanici_id, metin: c.metin, puan: puanOzeti(c.puan_toplam, c.puan_sayisi, c.benim_puan),
      gizli: c.gizli, sikayet: c.sikayet, olusturulma: c.olusturulma,
      yazar: { ad: c.ad ? gorunenAd(c.ad, c.soyad ?? "") : "Silinmiş hesap", sinif: c.sinif ?? 0, dogrulanmis: Boolean(c.dogrulanmis) },
      benimMi: c.kullanici_id === izleyen, enIyi: c.id === r.en_iyi_cevap, gorseller: gorseller.get(c.id) ?? [],
    })),
  };
}

/** Öğrencinin paylaşım yapabileceği kanallar: bölüm geneli + bölümünün dersleri */
export async function kanallar(profil: Profil): Promise<{ id: string; ad: string; kod?: string; sinif?: number }[]> {
  // Öğrencinin okul planı varsa yalnızca okulundaki dersler, okulun kendi kod/adıyla
  const dersler = await ogrencininDersleri(profil, await bolumDersleri(profil.bolumId));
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

export async function cevapEkle(kullaniciId: string, gonderiId: string, metin: string, profil: Profil): Promise<string | null> {
  const admin = profil.rol === "admin";
  return sql().begin(async (tx) => {
    const [g] = await tx<{ gizli: boolean; kullanici_id: string; universite: string }[]>`select gizli, kullanici_id, universite from kampus_gonderiler where id = ${gonderiId} for update`;
    if (!g || (g.gizli && !admin && g.kullanici_id !== kullaniciId)) return null;
    if (!admin && g.universite !== profil.universite) return null;
    const [c] = await tx<{ id: string }[]>`insert into kampus_cevaplar (gonderi_id, kullanici_id, metin) values (${gonderiId}, ${kullaniciId}, ${metin}) returning id`;
    await tx`update kampus_gonderiler set cevap_sayisi = cevap_sayisi + 1 where id = ${gonderiId}`;
    return c.id;
  });
}

type Hedef = { tur: "gonderi" | "cevap"; kullaniciId: string; gonderiId: string; universite: string; gizli: boolean };
async function hedefBul(id: string): Promise<Hedef | null> {
  const db = sql();
  const [g] = await db<{ kullanici_id: string; universite: string; gizli: boolean }[]>`select kullanici_id, universite, gizli from kampus_gonderiler where id = ${id}`;
  if (g) return { tur: "gonderi", kullaniciId: g.kullanici_id, gonderiId: id, universite: g.universite, gizli: g.gizli };
  const [c] = await db<{ kullanici_id: string; gonderi_id: string; universite: string; gizli: boolean }[]>`
    select c.kullanici_id, c.gonderi_id, g.universite, (c.gizli or g.gizli) as gizli from kampus_cevaplar c join kampus_gonderiler g on g.id = c.gonderi_id where c.id = ${id}`;
  return c ? { tur: "cevap", kullaniciId: c.kullanici_id, gonderiId: c.gonderi_id, universite: c.universite, gizli: c.gizli } : null;
}

/** 1-5 yıldız puan verir ya da verdiği puanı değiştirir. Güncel özeti döndürür. */
export async function puanVer(kullaniciId: string, profil: Profil, hedefId: string, puan: number): Promise<Puan | string> {
  const h = await hedefBul(hedefId);
  if (!h || (profil.rol !== "admin" && (h.universite !== profil.universite || h.gizli))) return "İçerik bulunamadı.";
  if (h.kullaniciId === kullaniciId) return "Kendi paylaşımına puan veremezsin.";
  return sql().begin(async (tx) => {
    const [eski] = await tx<{ puan: number }[]>`select puan from kampus_puanlar where kullanici_id = ${kullaniciId} and hedef_id = ${hedefId} for update`;
    await tx`insert into kampus_puanlar (kullanici_id, hedef_id, puan) values (${kullaniciId}, ${hedefId}, ${puan})
             on conflict (kullanici_id, hedef_id) do update set puan = excluded.puan, olusturulma = now()`;
    const fark = puan - (eski?.puan ?? 0), yeni = eski ? 0 : 1;
    const [r] = h.tur === "gonderi"
      ? await tx<{ t: number; n: number }[]>`update kampus_gonderiler set puan_toplam = puan_toplam + ${fark}, puan_sayisi = puan_sayisi + ${yeni} where id = ${hedefId} returning puan_toplam as t, puan_sayisi as n`
      : await tx<{ t: number; n: number }[]>`update kampus_cevaplar set puan_toplam = puan_toplam + ${fark}, puan_sayisi = puan_sayisi + ${yeni} where id = ${hedefId} returning puan_toplam as t, puan_sayisi as n`;
    return puanOzeti(r.t, r.n, puan);
  });
}

export async function sikayetEt(kullaniciId: string, profil: Profil, hedefId: string, neden: string): Promise<string | null> {
  const h = await hedefBul(hedefId);
  if (!h || (profil.rol !== "admin" && h.universite !== profil.universite)) return "İçerik bulunamadı.";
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
      await tx`delete from kampus_puanlar where hedef_id in (select id from kampus_cevaplar where gonderi_id = ${hedefId}) or hedef_id = ${hedefId}`;
      await tx`delete from kampus_sikayetler where hedef_id in (select id from kampus_cevaplar where gonderi_id = ${hedefId}) or hedef_id = ${hedefId}`;
      await tx`delete from kampus_gonderiler where id = ${hedefId}`;
    } else {
      await tx`delete from kampus_puanlar where hedef_id = ${hedefId}`;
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

// ---------------- Fotoğraflar ----------------
export const GONDERI_GORSEL_SINIRI = 4;
export const CEVAP_GORSEL_SINIRI = 2;

/** İşlenmiş (küçültülmüş, üst verisi silinmiş) fotoğrafı sahipsiz olarak kaydeder; paylaşım gönderilince bağlanır */
export async function gorselKaydet(kullaniciId: string, g: { veri: Buffer; mime: string; genislik: number | null; yukseklik: number | null }): Promise<string> {
  const [r] = await sql()<{ id: string }[]>`
    insert into kampus_gorselleri (kullanici_id, mime, veri, genislik, yukseklik)
    values (${kullaniciId}, ${g.mime}, ${g.veri}, ${g.genislik}, ${g.yukseklik}) returning id`;
  return r.id;
}

/** Kullanıcının kendi yüklediği ve henüz bağlanmamış fotoğrafları gönderiye/cevaba bağlar */
export async function gorselleriBagla(kullaniciId: string, idler: string[], hedef: { gonderiId?: string; cevapId?: string }): Promise<void> {
  if (!idler.length) return;
  const db = sql();
  for (const [sira, id] of idler.entries()) {
    await db`update kampus_gorselleri set gonderi_id = ${hedef.gonderiId ?? null}, cevap_id = ${hedef.cevapId ?? null}, sira = ${sira}
             where id = ${id} and kullanici_id = ${kullaniciId} and gonderi_id is null and cevap_id is null`;
  }
}

/** Fotoğrafı yalnızca aynı üniversitedeki üyeler (ya da yükleyen / yönetici) görebilir; gizlenen içeriğin fotoğrafı da gizlidir */
export async function gorselGetir(id: string, kullaniciId: string, profil: Profil): Promise<{ veri: Buffer; mime: string } | null> {
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  const [r] = await sql()<{ veri: Buffer; mime: string; kullanici_id: string; universite: string | null; gizli: boolean | null; sahip: string | null }[]>`
    select k.veri, k.mime, k.kullanici_id,
      coalesce(g.universite, g2.universite) as universite,
      coalesce(g.gizli, c.gizli) as gizli,
      coalesce(g.kullanici_id, c.kullanici_id) as sahip
    from kampus_gorselleri k
    left join kampus_gonderiler g on g.id = k.gonderi_id
    left join kampus_cevaplar c on c.id = k.cevap_id
    left join kampus_gonderiler g2 on g2.id = c.gonderi_id
    where k.id = ${id}`;
  if (!r) return null;
  const admin = profil.rol === "admin";
  if (r.kullanici_id === kullaniciId || admin) return r;
  if (!r.universite || r.universite !== profil.universite) return null;
  if (r.gizli) return null;
  return r;
}

export async function gorselIdleri(hedef: { gonderiIdler?: string[]; cevapIdler?: string[] }): Promise<Map<string, string[]>> {
  const g = hedef.gonderiIdler ?? [], c = hedef.cevapIdler ?? [];
  const r = await sql()<{ id: string; hedef: string }[]>`
    select id, coalesce(gonderi_id, cevap_id)::text as hedef from kampus_gorselleri
    where gonderi_id = any(${g}::uuid[]) or cevap_id = any(${c}::uuid[]) order by sira`;
  const m = new Map<string, string[]>();
  for (const x of r) m.set(x.hedef, [...(m.get(x.hedef) ?? []), x.id]);
  return m;
}

/** Zamanlanmış temizlik: paylaşıma bağlanmadan bırakılan fotoğraflar (1 gün) */
export async function sahipsizGorselleriSil(): Promise<number> {
  return (await sql()`delete from kampus_gorselleri where gonderi_id is null and cevap_id is null and olusturulma < now() - interval '1 day' returning id`).length;
}

// ---------------- Kampüsün nabzı (sosyal kenar çubuğu) ----------------
export type KampusNabzi = {
  uye: number; paylasim: number; buHafta: number; katilan: number;
  enFaydali: { id: string; baslik: string; tur: KampusTuru; ortalama: number; sayi: number; cevap: number }[];
  hareketli: { dersId: string; sayi: number }[];
};

/** Öğrencinin üniversitesi + bölümündeki topluluk özeti (yalnızca görünür içerik) */
export async function kampusNabzi(profil: Profil): Promise<KampusNabzi> {
  const db = sql();
  const kapsam = db`g.universite = ${profil.universite} and g.bolum_id = ${profil.bolumId} and not g.gizli`;
  const [[s], enFaydali, hareketli] = await Promise.all([
    db<{ uye: number; paylasim: number; bu_hafta: number; katilan: number }[]>`
      select (select count(*) from profiller where universite = ${profil.universite} and bolum_id = ${profil.bolumId})::int as uye,
        (select count(*) from kampus_gonderiler g where ${kapsam})::int as paylasim,
        (select count(*) from kampus_gonderiler g where ${kapsam} and g.olusturulma > now() - interval '7 days')::int as bu_hafta,
        (select count(distinct k) from (
          select g.kullanici_id as k from kampus_gonderiler g where ${kapsam}
          union all
          select c.kullanici_id from kampus_cevaplar c join kampus_gonderiler g on g.id = c.gonderi_id where ${kapsam} and not c.gizli
        ) x)::int as katilan`,
    db<{ id: string; baslik: string; tur: KampusTuru; puan_toplam: number; puan_sayisi: number; cevap_sayisi: number }[]>`
      select g.id, g.baslik, g.tur, g.puan_toplam, g.puan_sayisi, g.cevap_sayisi from kampus_gonderiler g
      where ${kapsam} and g.puan_sayisi > 0 and g.olusturulma > now() - interval '60 days'
      order by ${db.unsafe(BAYES("g"))} desc, g.puan_sayisi desc limit 3`,
    db<{ ders_id: string; sayi: number }[]>`
      select g.ders_id, count(*)::int as sayi from kampus_gonderiler g
      where ${kapsam} and g.olusturulma > now() - interval '30 days' group by g.ders_id order by count(*) desc limit 5`,
  ]);
  return {
    uye: s.uye, paylasim: s.paylasim, buHafta: s.bu_hafta, katilan: s.katilan,
    enFaydali: enFaydali.map((g) => ({ id: g.id, baslik: g.baslik, tur: g.tur, ortalama: Math.round((g.puan_toplam / g.puan_sayisi) * 10) / 10, sayi: g.puan_sayisi, cevap: g.cevap_sayisi })),
    hareketli: hareketli.map((h) => ({ dersId: h.ders_id, sayi: h.sayi })),
  };
}
