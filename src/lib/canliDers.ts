import "server-only";
import { sql } from "./db";
import { adminMi, erisimVarMi, type Oturum } from "./uyelik";
import { epostaHazirMi, sablon, topluGonder } from "./eposta";
import { kullaniciyaGonder, pushHazirMi } from "./push";

/** Canlı dersler: yalnızca yönetimin onayladığı akademisyenler ders açar; paketi olan öğrenci tek fiyatla kaydolur. */
export const UNVANLAR = ["Prof. Dr.", "Doç. Dr.", "Dr. Öğr. Üyesi", "Öğr. Gör. Dr.", "Öğr. Gör.", "Arş. Gör. Dr.", "Arş. Gör."] as const;
/** Gelirden hocaya ayrılan pay (%). Değer veritabanındaki odeme_onayla ile aynı olmalı (SQL 22). */
export const HOCA_PAY_ORANI = 70;
/** Ders bağlantısı katılımcılara başlangıçtan bu kadar dakika önce görünür */
export const BAGLANTI_ONCE_DK = 30;
const FIYAT_ANAHTARI = "canli_ders_fiyat";

export type HocaDurumu = "bekliyor" | "onayli" | "reddedildi" | "durduruldu";
export type Hoca = {
  kullaniciId: string; ad: string; soyad: string; eposta: string; unvan: string; kurum: string; bolumId: string; kurumEposta: string;
  yokProfil: string; ozgecmis: string; durum: HocaDurumu; yonetimNotu: string | null; basvuru: string;
};
export type CanliDers = {
  id: string; hocaId: string; hocaAdi: string; hocaKurum: string; hocaOzgecmis: string; bolumId: string; dersId: string; baslik: string; aciklama: string;
  baslangic: string; sureDk: number; kapasite: number; baglanti: string; durum: "yayinda" | "iptal"; katilimci: number; hocaOnayli: boolean;
};

type HocaSatiri = {
  kullanici_id: string; ad: string | null; soyad: string | null; email: string | null; unvan: string; kurum: string; bolum_id: string; kurum_eposta: string;
  yok_profil: string; ozgecmis: string; durum: HocaDurumu; yonetim_notu: string | null; basvuru: Date;
};
const hocaCevir = (h: HocaSatiri): Hoca => ({
  kullaniciId: h.kullanici_id, ad: h.ad ?? "", soyad: h.soyad ?? "", eposta: h.email ?? "", unvan: h.unvan, kurum: h.kurum, bolumId: h.bolum_id,
  kurumEposta: h.kurum_eposta, yokProfil: h.yok_profil, ozgecmis: h.ozgecmis, durum: h.durum, yonetimNotu: h.yonetim_notu, basvuru: h.basvuru.toISOString(),
});

type DersSatiri = {
  id: string; hoca_id: string; unvan: string; ad: string | null; soyad: string | null; kurum: string; ozgecmis: string; bolum_id: string; ders_id: string;
  baslik: string; aciklama: string; baslangic: Date; sure_dk: number; kapasite: number; baglanti: string; durum: "yayinda" | "iptal"; katilimci: number; hoca_durum: HocaDurumu;
};
const dersCevir = (d: DersSatiri): CanliDers => ({
  id: d.id, hocaId: d.hoca_id, hocaAdi: `${d.unvan} ${d.ad ?? ""} ${d.soyad ?? ""}`.trim(), hocaKurum: d.kurum, hocaOzgecmis: d.ozgecmis,
  bolumId: d.bolum_id, dersId: d.ders_id, baslik: d.baslik, aciklama: d.aciklama, baslangic: d.baslangic.toISOString(), sureDk: d.sure_dk,
  kapasite: d.kapasite, baglanti: d.baglanti, durum: d.durum, katilimci: d.katilimci, hocaOnayli: d.hoca_durum === "onayli",
});
const dersSecimi = (db: ReturnType<typeof sql>) => db`
  select c.id, c.hoca_id, h.unvan, p.ad, p.soyad, h.kurum, h.ozgecmis, c.bolum_id, c.ders_id, c.baslik, c.aciklama, c.baslangic, c.sure_dk,
    c.kapasite, c.baglanti, c.durum, h.durum as hoca_durum, (select count(*)::int from canli_katilimlar k where k.canli_ders_id = c.id) as katilimci
  from canli_dersler c join hocalar h on h.kullanici_id = c.hoca_id left join profiller p on p.id = c.hoca_id`;

// ---- Fiyat (tek fiyat, yönetim belirler) ----
/** 0: fiyat belirlenmemiş, kayıt kapalı */
export async function canliFiyatKurus(): Promise<number> {
  const [r] = await sql()<{ deger: string }[]>`select deger from site_ayarlari where anahtar = ${FIYAT_ANAHTARI}`.catch(() => []);
  const n = Number(r?.deger);
  return Number.isInteger(n) && n > 0 ? n : 0;
}
export async function canliFiyatKaydet(kurus: number): Promise<void> {
  await sql()`insert into site_ayarlari (anahtar, deger) values (${FIYAT_ANAHTARI}, ${String(kurus)})
    on conflict (anahtar) do update set deger = excluded.deger, guncelleme = now()`;
}

// ---- Hocalar ----
export async function hocaGetir(kullaniciId: string): Promise<Hoca | null> {
  const [h] = await sql()<HocaSatiri[]>`
    select h.*, p.ad, p.soyad, u.email from hocalar h left join profiller p on p.id = h.kullanici_id left join auth.users u on u.id = h.kullanici_id
    where h.kullanici_id = ${kullaniciId}`;
  return h ? hocaCevir(h) : null;
}

export async function tumHocalar(): Promise<Hoca[]> {
  return (await sql()<HocaSatiri[]>`
    select h.*, p.ad, p.soyad, u.email from hocalar h left join profiller p on p.id = h.kullanici_id left join auth.users u on u.id = h.kullanici_id
    order by (h.durum = 'bekliyor') desc, h.basvuru desc`).map(hocaCevir);
}

/** Yeni başvuru ya da reddedilen başvurunun yenilenmesi (onaylı hocanın bilgileri buradan değişmez) */
/** Akademisyen hesabı mı (Akademisyenim ile kaydolmuş ya da hoca başvurusu yapmış) */
export async function hocaHesabiMi(kullaniciId: string): Promise<boolean> {
  const [h] = await sql()`select 1 from hocalar where kullanici_id = ${kullaniciId}`;
  if (h) return true;
  const [p] = await sql()<{ hoca: boolean }[]>`select hesap_turu = 'hoca' as hoca from profiller where id = ${kullaniciId}`.catch(() => []);
  return Boolean(p?.hoca);
}

export async function hocaBasvur(kullaniciId: string, b: { unvan: string; kurum: string; bolumId: string; kurumEposta: string; yokProfil: string; ozgecmis: string }): Promise<boolean> {
  const r = await sql()`
    insert into hocalar (kullanici_id, unvan, kurum, bolum_id, kurum_eposta, yok_profil, ozgecmis)
    values (${kullaniciId}, ${b.unvan}, ${b.kurum}, ${b.bolumId}, ${b.kurumEposta.toLowerCase()}, ${b.yokProfil}, ${b.ozgecmis})
    on conflict (kullanici_id) do update set unvan = excluded.unvan, kurum = excluded.kurum, bolum_id = excluded.bolum_id,
      kurum_eposta = excluded.kurum_eposta, yok_profil = excluded.yok_profil, ozgecmis = excluded.ozgecmis,
      durum = 'bekliyor', yonetim_notu = null, basvuru = now(), karar = null
    where hocalar.durum in ('bekliyor', 'reddedildi')`;
  await sql()`update profiller set hesap_turu = 'hoca' where id = ${kullaniciId}`.catch(() => undefined);
  return r.count > 0;
}

/** Durdurulan hocanın henüz başlamamış dersleri iptal edilir (ödeme yapanlar iade listesine düşer) */
export async function hocaKarar(kullaniciId: string, durum: Exclude<HocaDurumu, "bekliyor">, not: string | null): Promise<boolean> {
  const iptaller: string[] = [];
  const tamam = await sql().begin(async (tx) => {
    const r = await tx`update hocalar set durum = ${durum}, yonetim_notu = ${not}, karar = now() where kullanici_id = ${kullaniciId}`;
    if (r.count > 0 && durum === "durduruldu") {
      const x = await tx<{ id: string }[]>`update canli_dersler set durum = 'iptal' where hoca_id = ${kullaniciId} and durum = 'yayinda' and baslangic > now() returning id`;
      iptaller.push(...x.map((d) => d.id));
    }
    return r.count > 0;
  });
  for (const id of iptaller) await iptalEpostasi(id);
  return tamam;
}

// ---- Dersler ----
export async function canliDersGetir(id: string): Promise<CanliDers | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const db = sql();
  const [d] = await db<DersSatiri[]>`${dersSecimi(db)} where c.id = ${id}`;
  return d ? dersCevir(d) : null;
}

/** Bölümün henüz bitmemiş, yayındaki canlı dersleri */
export async function yaklasanCanliDersler(bolumId: string): Promise<CanliDers[]> {
  const db = sql();
  return (await db<DersSatiri[]>`${dersSecimi(db)}
    where c.bolum_id = ${bolumId} and c.durum = 'yayinda' and h.durum = 'onayli'
      and c.baslangic + make_interval(mins => c.sure_dk) > now()
    order by c.baslangic limit 50`).map(dersCevir);
}

/** Öğrencinin kaydolduğu dersler (yakın tarihli önce, bitenler sonda) */
export async function katildigimDersler(kullaniciId: string): Promise<CanliDers[]> {
  const db = sql();
  return (await db<DersSatiri[]>`${dersSecimi(db)}
    where exists (select 1 from canli_katilimlar k where k.canli_ders_id = c.id and k.kullanici_id = ${kullaniciId})
    order by (c.baslangic + make_interval(mins => c.sure_dk) < now()), c.baslangic limit 50`).map(dersCevir);
}

export async function katildiMi(dersId: string, kullaniciId: string): Promise<boolean> {
  const [r] = await sql()`select 1 from canli_katilimlar where canli_ders_id = ${dersId} and kullanici_id = ${kullaniciId}`;
  return Boolean(r);
}

/** Kayıtlılar + son 30 dakikada başlatılıp sonuçlanmamış başka ödemeler (kontenjan aşılmasın) */
export async function doluYer(dersId: string, haricKullanici: string): Promise<number> {
  const [r] = await sql()<{ n: number }[]>`
    select (select count(*)::int from canli_katilimlar where canli_ders_id = ${dersId})
      + (select count(distinct o.kullanici_id)::int from odemeler o where o.canli_ders_id = ${dersId} and o.durum = 'bekliyor'
           and o.kullanici_id <> ${haricKullanici} and o.olusturulma > now() - interval '30 minutes'
           and not exists (select 1 from canli_katilimlar k where k.canli_ders_id = ${dersId} and k.kullanici_id = o.kullanici_id)) as n`;
  return r.n;
}

export async function hocaDersleri(hocaId: string): Promise<(CanliDers & { payKurus: number })[]> {
  const db = sql();
  return (await db<(DersSatiri & { pay_kurus: number })[]>`
    select x.*, (select coalesce(sum(hoca_pay_kurus), 0)::int from canli_katilimlar k where k.canli_ders_id = x.id) as pay_kurus
    from (${dersSecimi(db)} where c.hoca_id = ${hocaId}) x
    order by (x.durum = 'iptal' or x.baslangic + make_interval(mins => x.sure_dk) < now()), x.baslangic limit 100`).map((d) => ({ ...dersCevir(d), payKurus: d.pay_kurus }));
}

export async function canliDersOlustur(hocaId: string, d: { bolumId: string; dersId: string; baslik: string; aciklama: string; baslangic: Date; sureDk: number; kapasite: number; baglanti: string }): Promise<string> {
  const [r] = await sql()<{ id: string }[]>`
    insert into canli_dersler (hoca_id, bolum_id, ders_id, baslik, aciklama, baslangic, sure_dk, kapasite, baglanti)
    values (${hocaId}, ${d.bolumId}, ${d.dersId}, ${d.baslik}, ${d.aciklama}, ${d.baslangic}, ${d.sureDk}, ${d.kapasite}, ${d.baglanti})
    returning id`;
  return r.id;
}

/** Hoca kendi dersinin bağlantısını değiştirir ya da dersi iptal eder (bitmiş ders değişmez) */
export async function canliDersGuncelle(hocaId: string, id: string, d: { baglanti?: string; iptal?: boolean }): Promise<boolean> {
  if (d.iptal) return dersIptal(id, hocaId);
  const r = await sql()`update canli_dersler set baglanti = ${d.baglanti!} where id = ${id} and hoca_id = ${hocaId} and durum = 'yayinda'
                 and baslangic + make_interval(mins => sure_dk) > now()`;
  return r.count > 0;
}

/** Henüz başlamamış dersi iptal eder (hocaId verilmezse yönetim iptali) ve kayıtlı öğrencilere e-posta gönderir */
export async function dersIptal(id: string, hocaId: string | null): Promise<boolean> {
  const r = hocaId
    ? await sql()`update canli_dersler set durum = 'iptal' where id = ${id} and hoca_id = ${hocaId} and durum = 'yayinda' and baslangic > now()`
    : await sql()`update canli_dersler set durum = 'iptal' where id = ${id} and durum = 'yayinda' and baslangic > now()`;
  if (r.count > 0) await iptalEpostasi(id);
  return r.count > 0;
}

/** İptal edilen derse kayıtlı öğrencilere bilgi e-postası; e-posta kapalıysa ya da gönderilemezse sessizce geçer */
async function iptalEpostasi(id: string): Promise<void> {
  if (!epostaHazirMi()) return;
  try {
    const [d] = await sql()<{ baslik: string; baslangic: Date }[]>`select baslik, baslangic from canli_dersler where id = ${id}`;
    const kisiler = await sql()<{ email: string }[]>`
      select u.email from canli_katilimlar k join auth.users u on u.id = k.kullanici_id where k.canli_ders_id = ${id} and u.email is not null`;
    if (!d || !kisiler.length) return;
    const site = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
    const icerik = sablon({
      baslik: "Canlı dersin iptal edildi",
      metin: `${tarihSaat(d.baslangic.toISOString())} tarihli "${d.baslik}" canlı dersi iptal edildi.\n\nÖdediğin ücret iade edilecek; iade birkaç iş günü içinde kartına yansır. Sorun olursa bu e-postayı yanıtlayabilirsin.`,
      dugme: site ? { ad: "Diğer canlı dersler", href: `${site}/canli` } : undefined,
    });
    await topluGonder(kisiler.map((k) => ({ kime: k.email, konu: `Canlı ders iptal edildi: ${d.baslik}`, ...icerik })));
  } catch (e) {
    console.error("İptal e-postası gönderilemedi", e);
  }
}

// ---- Yönetim ----
export type YonetimCanliDers = CanliDers & { gelirKurus: number; payKurus: number };
export async function yonetimCanliDersler(): Promise<YonetimCanliDers[]> {
  const db = sql();
  return (await db<(DersSatiri & { gelir_kurus: number; pay_kurus: number })[]>`
    select x.*,
      (select coalesce(sum(tutar_kurus), 0)::int from canli_katilimlar k where k.canli_ders_id = x.id) as gelir_kurus,
      (select coalesce(sum(hoca_pay_kurus), 0)::int from canli_katilimlar k where k.canli_ders_id = x.id) as pay_kurus
    from (${dersSecimi(db)}) x order by x.baslangic desc limit 200`).map((d) => ({ ...dersCevir(d), gelirKurus: d.gelir_kurus, payKurus: d.pay_kurus }));
}

export type Hakedis = { ay: string; hocaId: string; hocaAdi: string; ders: number; katilim: number; gelirKurus: number; payKurus: number; odenenKurus: number; kalanKurus: number; sonOdeme: string | null };

/**
 * Ay ay (Türkiye saati, ders tarihine göre) her hocanın payı ve ona yapılan ödemeler.
 * İptal edilen derslerin ödemeleri ve iade edildi diye işaretlenen ödemeler sayılmaz. hocaId verilirse yalnızca o hoca.
 */
export async function hocaHakedisleri(hocaId?: string): Promise<Hakedis[]> {
  const db = sql();
  const iadesiz = (await iadeKolonuVar()) ? db`o.iade_tarihi is null` : db`true`;
  const odemeVar = await hocaOdemeTablosuVar();
  const r = await db<{ ay: string; hoca_id: string; unvan: string; ad: string | null; soyad: string | null; ders: number; katilim: number; gelir: number; pay: number; odenen: number; son_odeme: Date | null }[]>`
    select x.*,
      ${odemeVar ? db`(select coalesce(sum(tutar_kurus), 0)::int from hoca_odemeleri ho where ho.hoca_id = x.hoca_id and ho.ay = x.ay)` : db`0`} as odenen,
      ${odemeVar ? db`(select max(odeme_tarihi) from hoca_odemeleri ho where ho.hoca_id = x.hoca_id and ho.ay = x.ay)` : db`null::timestamptz`} as son_odeme
    from (
      select to_char(c.baslangic at time zone 'Europe/Istanbul', 'YYYY-MM') as ay, c.hoca_id, h.unvan, p.ad, p.soyad,
        count(distinct c.id)::int as ders, count(k.kullanici_id)::int as katilim,
        coalesce(sum(k.tutar_kurus), 0)::int as gelir, coalesce(sum(k.hoca_pay_kurus), 0)::int as pay
      from canli_dersler c join hocalar h on h.kullanici_id = c.hoca_id left join profiller p on p.id = c.hoca_id
        join canli_katilimlar k on k.canli_ders_id = c.id
        left join odemeler o on o.merchant_oid = k.odeme_oid
      where c.durum = 'yayinda' and (o.merchant_oid is null or ${iadesiz})
        and (${hocaId ?? null}::uuid is null or c.hoca_id = ${hocaId ?? null})
      group by 1, 2, 3, 4, 5
    ) x order by x.ay desc, x.pay desc limit 200`;
  return r.map((x) => ({
    ay: x.ay, hocaId: x.hoca_id, hocaAdi: `${x.unvan} ${x.ad ?? ""} ${x.soyad ?? ""}`.trim(), ders: x.ders, katilim: x.katilim,
    gelirKurus: x.gelir, payKurus: x.pay, odenenKurus: x.odenen, kalanKurus: Math.max(0, x.pay - x.odenen), sonOdeme: x.son_odeme?.toISOString() ?? null,
  }));
}

let hocaOdemeTablosu = false;
/** hoca_odemeleri tablosu kurulu mu (SQL 24) */
async function hocaOdemeTablosuVar(): Promise<boolean> {
  if (hocaOdemeTablosu) return true;
  const [r] = await sql()<{ var: boolean }[]>`select to_regclass('public.hoca_odemeleri') is not null as var`;
  hocaOdemeTablosu = Boolean(r?.var);
  return hocaOdemeTablosu;
}

/**
 * Yönetici hocaya o ayın kalan payını ödediğini işaretler. Tutar sunucuda hesaplanır (ekrandaki eski bir sayı yazılmaz).
 * Ödenen tutarı döndürür; ödenecek bir şey yoksa ya da tablo kurulmamışsa null.
 */
export async function hocaOdemeIsaretle(isleyen: string, hocaId: string, ay: string, aciklama: string): Promise<number | null> {
  if (!(await hocaOdemeTablosuVar())) return null;
  const [h] = (await hocaHakedisleri(hocaId)).filter((x) => x.ay === ay);
  if (!h || h.kalanKurus <= 0) return null;
  return sql().begin(async (tx) => {
    // Aynı hoca için iki yönetici aynı anda basarsa ikinci kayıt mükerrer olmasın
    await tx`select pg_advisory_xact_lock(hashtext(${"hoca-odeme:" + hocaId}))`;
    const [o] = await tx<{ n: number }[]>`select coalesce(sum(tutar_kurus), 0)::int as n from hoca_odemeleri where hoca_id = ${hocaId} and ay = ${ay}`;
    const kalan = h.payKurus - o.n;
    if (kalan <= 0) return null;
    await tx`insert into hoca_odemeleri (hoca_id, hoca_adi, ay, tutar_kurus, aciklama, isleyen)
             values (${hocaId}, ${h.hocaAdi}, ${ay}, ${kalan}, ${aciklama}, ${isleyen})`;
    return kalan;
  });
}

/**
 * İade edilmesi gereken canlı ders ödemeleri (iade PayTR panelinden elle yapılır):
 * iptal edilen derslere yapılan ödemeler + aynı derse ikinci kez yapılmış (katılıma bağlanmamış) başarılı ödemeler
 */
export async function iadeBekleyenler(): Promise<{ siparisNo: string | null; ogrenci: string; eposta: string; ders: string; tutarKurus: number; neden: string }[]> {
  const db = sql();
  // İade edildi diye işaretlenen ödemeler listeden çıkar (SQL 23 kurulmadıysa işaret yok sayılır)
  const iadesiz = (await iadeKolonuVar()) ? db`o.iade_tarihi is null` : db`true`;
  const r = await db<{ odeme_oid: string | null; ad: string | null; soyad: string | null; email: string | null; baslik: string; tutar_kurus: number; neden: string }[]>`
    select * from (
      select k.odeme_oid, p.ad, p.soyad, u.email, c.baslik, k.tutar_kurus, 'Ders iptal edildi' as neden, c.baslangic
      from canli_katilimlar k join canli_dersler c on c.id = k.canli_ders_id
        left join profiller p on p.id = k.kullanici_id left join auth.users u on u.id = k.kullanici_id
        left join odemeler o on o.merchant_oid = k.odeme_oid
      where c.durum = 'iptal' and k.tutar_kurus > 0 and coalesce(o.durum, 'basarili') = 'basarili' and (o.merchant_oid is null or ${iadesiz})
      union all
      select o.merchant_oid, p.ad, p.soyad, u.email, c.baslik, o.tutar_kurus, 'Aynı derse ikinci ödeme' as neden, c.baslangic
      from odemeler o join canli_dersler c on c.id = o.canli_ders_id
        left join profiller p on p.id = o.kullanici_id left join auth.users u on u.id = o.kullanici_id
      where o.durum = 'basarili' and o.tutar_kurus > 0 and ${iadesiz}
        and not exists (select 1 from canli_katilimlar k where k.odeme_oid = o.merchant_oid)
    ) x order by baslangic desc limit 200`;
  return r.map((x) => ({ siparisNo: x.odeme_oid, ogrenci: `${x.ad ?? ""} ${x.soyad ?? ""}`.trim(), eposta: x.email ?? "", ders: x.baslik, tutarKurus: x.tutar_kurus, neden: x.neden }));
}

let iadeKolonu = false;
/** odemeler.iade_tarihi sütunu kurulu mu (SQL 23); kurulduysa bir kez öğrenilip hatırlanır */
export async function iadeKolonuVar(): Promise<boolean> {
  if (iadeKolonu) return true;
  const [r] = await sql()<{ var: boolean }[]>`
    select exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'odemeler' and column_name = 'iade_tarihi') as var`;
  iadeKolonu = Boolean(r?.var);
  return iadeKolonu;
}

/** Yönetici kartına iadeyi yaptıktan sonra ödemeyi "İade edildi" diye işaretler (gelirden düşer, listeden çıkar) */
export async function iadeIsaretle(siparisNo: string): Promise<boolean> {
  if (!(await iadeKolonuVar())) return false;
  return sql().begin(async (tx) => {
    const r = await tx`update odemeler set iade_tarihi = now() where merchant_oid = ${siparisNo} and durum = 'basarili' and iade_tarihi is null`;
    if (!r.count) return false;
    // İade edilen paketin üyeliği biter; aynı türden sıradaki üyelikler kalan süre kadar öne çekilir
    const [u] = await tx<{ kullanici_id: string; eski_bitis: Date; kalan: string; tur: string }[]>`
      select u.kullanici_id, u.bitis as eski_bitis, (u.bitis - greatest(u.baslangic, now()))::text as kalan, coalesce(p.tur, 'bolum') as tur
      from uyelikler u left join paketler p on p.id = u.plan where u.odeme_oid = ${siparisNo} and u.bitis > now()`;
    if (u) {
      await tx`update uyelikler set baslangic = least(baslangic, now() - interval '1 second'), bitis = now() where odeme_oid = ${siparisNo}`;
      await tx`update uyelikler s set baslangic = s.baslangic - ${u.kalan}::interval, bitis = s.bitis - ${u.kalan}::interval
               where s.kullanici_id = ${u.kullanici_id} and s.baslangic >= ${u.eski_bitis}
                 and coalesce((select tur from paketler where id = s.plan), 'bolum') = ${u.tur}`;
    }
    return true;
  });
}

/** Öğrenci bu derse kaydolabilir mi? Engel varsa nedenini döndürür (sayfa ve ödeme başlatma aynı kuralı kullanır). */
export async function kayitEngeli(o: Oturum, d: CanliDers | null): Promise<string | null> {
  if (!d || !d.hocaOnayli) return "Ders bulunamadı.";
  if (d.durum !== "yayinda") return "Bu ders iptal edildi.";
  if (new Date(d.baslangic).getTime() <= Date.now()) return "Bu derse kayıt kapandı.";
  if (d.hocaId === o.kullaniciId) return "Kendi dersine kaydolamazsın.";
  if (!erisimVarMi(o)) return "Canlı derslere katılmak için aktif bir paketin olmalı.";
  if (!adminMi(o) && d.bolumId !== o.profil?.bolumId) return "Bu ders senin bölümüne ait değil.";
  if (await katildiMi(d.id, o.kullaniciId)) return "Bu derse zaten kayıtlısın.";
  if ((await canliFiyatKurus()) <= 0) return "Canlı ders kayıtları henüz açılmadı.";
  if ((await doluYer(d.id, o.kullaniciId)) >= d.kapasite) return "Kontenjan doldu.";
  return null;
}

/** Bağlantı görünür mü: ders başlamadan BAGLANTI_ONCE_DK önce açılır, ders bitince kapanır */
export function baglantiAcikMi(d: Pick<CanliDers, "baslangic" | "sureDk" | "durum">, an = Date.now()): boolean {
  const bas = new Date(d.baslangic).getTime();
  return d.durum === "yayinda" && an >= bas - BAGLANTI_ONCE_DK * 60_000 && an < bas + d.sureDk * 60_000;
}

// ---- Hatırlatma ----
/** Hatırlatma bu kadar saat içinde başlayacak derslere gönderilir (zamanlanmış görev günde bir kez çalışır) */
export const HATIRLATMA_SAAT = 24;

/** Google Takvim'e ekleme bağlantısı (öğrenci tek tıkla takvimine ekler) */
export function takvimBaglantisi(d: { baslik: string; baslangic: Date; sureDk: number; sayfa: string }): string {
  const z = (t: Date) => t.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const bit = new Date(d.baslangic.getTime() + d.sureDk * 60_000);
  const q = new URLSearchParams({ action: "TEMPLATE", text: `e-üni canlı ders: ${d.baslik}`, dates: `${z(d.baslangic)}/${z(bit)}`, details: `Ders bağlantısı başlamadan ${BAGLANTI_ONCE_DK} dakika önce burada açılır: ${d.sayfa}` });
  return `https://calendar.google.com/calendar/render?${q}`;
}

/**
 * Önümüzdeki HATIRLATMA_SAAT içinde başlayacak derslere kayıtlı ve henüz hatırlatılmamış öğrencilere e-posta (ve izin verdiyse
 * telefon bildirimi) gönderir. Her öğrenciye her ders için bir kez gider. E-posta ve bildirim kapalıysa hiçbir şey işaretlenmez.
 */
export async function canliHatirlatmalariGonder(site: string): Promise<{ ders: number; eposta: number; push: number } | null> {
  const gonderici = { eposta: epostaHazirMi(), push: pushHazirMi() };
  if (!gonderici.eposta && !gonderici.push) return null;
  const [kolon] = await sql()<{ var: boolean }[]>`
    select exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'canli_katilimlar' and column_name = 'hatirlatma') as var`;
  if (!kolon?.var) return null;
  const satirlar = await sql()<{ ders_id: string; baslik: string; baslangic: Date; sure_dk: number; hoca: string; kullanici_id: string; email: string | null; ad: string | null }[]>`
    select c.id as ders_id, c.baslik, c.baslangic, c.sure_dk, trim(h.unvan || ' ' || coalesce(hp.ad, '') || ' ' || coalesce(hp.soyad, '')) as hoca,
      k.kullanici_id, u.email, p.ad
    from canli_katilimlar k join canli_dersler c on c.id = k.canli_ders_id join hocalar h on h.kullanici_id = c.hoca_id
      left join profiller hp on hp.id = c.hoca_id left join profiller p on p.id = k.kullanici_id left join auth.users u on u.id = k.kullanici_id
    where k.hatirlatma is null and c.durum = 'yayinda' and h.durum = 'onayli' and k.kullanici_id is not null
      and c.baslangic > now() and c.baslangic <= now() + make_interval(hours => ${HATIRLATMA_SAAT})
    order by c.baslangic limit 2000`;
  if (!satirlar.length) return { ders: 0, eposta: 0, push: 0 };
  let eposta = 0, push = 0;
  const epostalar = [];
  for (const x of satirlar) {
    const sayfa = `${site}/canli/${x.ders_id}`;
    const zaman = tarihSaat(x.baslangic.toISOString());
    if (gonderici.eposta && x.email) {
      const icerik = sablon({
        baslik: "Canlı dersin yaklaşıyor",
        metin: `${x.ad ? `Merhaba ${x.ad},\n\n` : ""}"${x.baslik}" canlı dersin ${zaman} başlıyor (${x.sure_dk} dakika). Dersi ${x.hoca} anlatacak.\n\nDers bağlantısı başlamadan ${BAGLANTI_ONCE_DK} dakika önce ders sayfanda açılır.\n\nTakvimine eklemek için: ${takvimBaglantisi({ baslik: x.baslik, baslangic: x.baslangic, sureDk: x.sure_dk, sayfa })}`,
        dugme: { ad: "Ders sayfasına git", href: sayfa },
      });
      epostalar.push({ kime: x.email, konu: `Hatırlatma: ${x.baslik} · ${zaman}`, ...icerik });
    }
    if (gonderici.push) {
      push += await kullaniciyaGonder(x.kullanici_id, { baslik: "Canlı dersin yaklaşıyor", govde: `${x.baslik} · ${zaman}`, href: `/canli/${x.ders_id}`, etiket: `canli-${x.ders_id}` }).catch(() => 0);
    }
  }
  if (epostalar.length) eposta = await topluGonder(epostalar).catch((e) => { console.error("Hatırlatma e-postası gönderilemedi", e); return 0; });
  // Gönderim denendi: aynı öğrenciye ikinci kez gitmesin (e-posta sağlayıcısı hata verdiyse işaretlenmez, ertesi çalışmada yeniden denenir)
  if (!gonderici.eposta || eposta > 0 || !epostalar.length) {
    for (const x of satirlar) await sql()`update canli_katilimlar set hatirlatma = now() where canli_ders_id = ${x.ders_id} and kullanici_id = ${x.kullanici_id}`;
  }
  return { ders: new Set(satirlar.map((x) => x.ders_id)).size, eposta, push };
}

export const tarihSaat = (iso: string) =>
  new Date(iso).toLocaleString("tr-TR", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" });
