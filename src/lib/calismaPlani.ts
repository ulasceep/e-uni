import "server-only";
import { sql } from "./db";
import { analizEt, type HaftaDurumu } from "./asistan";
import { dersGetir, haftaSoruSayilari, kullaniciSinavlari, mufredatGetir } from "./depo";
import { aiHazirMi } from "./ai";
import { defterOzeti } from "./yanlisDefteri";
import { gunEkle, gunFarki, trGun } from "./zaman";
import type { Ders } from "./tipler";

export const SINAV_TURLERI = { vize: "Vize", final: "Final", butunleme: "Bütünleme", quiz: "Quiz", diger: "Sınav" } as const;
export type SinavTuru = keyof typeof SINAV_TURLERI;

export type TakvimSinavi = { id: string; dersId: string; tur: SinavTuru; tarih: string; haftalar: number[]; olusturulma: string };

export type GorevTipi = "konu" | "test" | "tekrar" | "deneme" | "defter";
export type Gorev = {
  anahtar: string;
  tip: GorevTipi;
  sinavId: string | null;
  dersId: string;
  dersAdi: string;
  haftalar: number[];
  baslik: string;
  aciklama: string;
  href: string;
  sureDk: number;
  gun: string; // YYYY-MM-DD (Türkiye)
  tamam: boolean;
  otomatik: boolean; // sistem tamamlandığını kendisi algıladıysa
};

export type PlanGunu = { gun: string; gorevler: Gorev[]; sinavlar: (TakvimSinavi & { dersAdi: string })[] };
export type CalismaPlani = {
  sinavlar: (TakvimSinavi & { dersAdi: string; dersKod: string; kalanGun: number; ilerleme: { tamam: number; toplam: number } })[];
  gunler: PlanGunu[];
  bugun: { toplam: number; tamam: number; dakika: number };
};

const ONCELIK: Record<HaftaDurumu, number> = { zayif: 0, baslanmadi: 1, "veri-az": 2, gelisiyor: 3, guclu: 4 };
const SURE: Record<GorevTipi, number> = { konu: 30, test: 20, tekrar: 25, deneme: 45, defter: 15 };
const GOSTERILEN_GUN = 21;
const GUNLUK_BUTCE_DK = 120; // bir günde önerilen en fazla çalışma süresi (sınav yakınsa aşılabilir)

type Satir = { id: string; ders_id: string; tur: SinavTuru; tarih: Date; haftalar: number[]; olusturulma: Date };

export async function takvimGetir(kullaniciId: string, gecmisDahil = false): Promise<TakvimSinavi[]> {
  const satirlar = await sql()<Satir[]>`
    select id, ders_id, tur, tarih, haftalar, olusturulma from sinav_takvimi
    where kullanici_id = ${kullaniciId} ${gecmisDahil ? sql()`` : sql()`and tarih >= now() - interval '1 day'`}
    order by tarih`;
  return satirlar.map((r) => ({
    id: r.id, dersId: r.ders_id, tur: r.tur, tarih: r.tarih.toISOString(), haftalar: r.haftalar, olusturulma: r.olusturulma.toISOString(),
  }));
}

/**
 * Haftaları önceliğe göre sıralayıp sınav için görev listesi çıkarır (deneme hariç).
 * Her haftanın görev kimliği sabittir (sınav:test:hafta); öğrencinin durumu değişse de tamamlanan görev kaybolmaz.
 */
function sinavGorevleri(
  s: TakvimSinavi, ders: Ders, durumlar: Map<number, HaftaDurumu>, haftaAdi: (h: number) => string, konuTamam: (h: number) => boolean,
  soruVar: (h: number) => boolean,
): Omit<Gorev, "gun" | "tamam" | "otomatik">[] {
  const temel = { sinavId: s.id, dersId: ders.id, dersAdi: ders.ad };
  const konuLink = (h: number) => `/dersler/${ders.bolumId}/${ders.id}/hafta/${h}`;
  const testLink = (h: number, zorluk: string) => `/testler?ders=${ders.id}&haftalar=${h}&zorluk=${zorluk}`;
  const sirali = [...s.haftalar].sort((a, b) => ONCELIK[durumlar.get(a) ?? "baslanmadi"] - ONCELIK[durumlar.get(b) ?? "baslanmadi"] || a - b);
  const gorevler: Omit<Gorev, "gun" | "tamam" | "otomatik">[] = [];
  for (const h of sirali) {
    const d = durumlar.get(h) ?? "baslanmadi";
    const zayif = d === "zayif" || d === "baslanmadi";
    if (zayif || konuTamam(h) || !soruVar(h)) {
      gorevler.push({
        ...temel, anahtar: `${s.id}:konu:${h}`, tip: "konu", haftalar: [h], sureDk: SURE.konu, href: konuLink(h),
        baslik: `${h}. hafta konusunu çalış`, aciklama: `${haftaAdi(h)}${d === "zayif" ? " · bu haftada zorlanıyorsun" : d === "baslanmadi" ? " · henüz başlamadın" : ""}`,
      });
    }
    if (!soruVar(h)) continue; // bu haftanın soruları henüz hazır değil: yalnızca konu çalışılır
    const guclu = d === "guclu";
    gorevler.push({
      ...temel, anahtar: `${s.id}:test:${h}`, tip: guclu ? "tekrar" : "test", haftalar: [h], sureDk: guclu ? 15 : SURE.test,
      href: testLink(h, zayif ? "kolay" : guclu ? "zor" : "orta"),
      baslik: guclu ? `${h}. hafta hızlı tekrar` : `${h}. hafta testi çöz`,
      aciklama: guclu ? `${haftaAdi(h)} · iyi olduğun konu, zor sorularla pekiştir` : haftaAdi(h),
    });
  }
  return gorevler;
}

/** Öğrencinin yaklaşan sınavlarına göre günlük çalışma planı */
export async function planOlustur(kullaniciId: string): Promise<CalismaPlani> {
  const bugun = trGun();
  const [takvim, analiz, sinavlar, elle, goruntuleme, defter] = await Promise.all([
    takvimGetir(kullaniciId),
    analizEt(kullaniciId),
    kullaniciSinavlari(kullaniciId, 200),
    sql()<{ anahtar: string; tamamlanma: Date }[]>`select anahtar, tamamlanma from plan_ilerleme where kullanici_id = ${kullaniciId}`,
    sql()<{ ders_id: string; hafta: number; son: Date }[]>`select ders_id, hafta, max(son) as son from konu_goruntulemeler where kullanici_id = ${kullaniciId} group by ders_id, hafta`,
    defterOzeti(kullaniciId),
  ]);
  const yaklasan = takvim.filter((s) => gunFarki(bugun, trGun(s.tarih)) >= 0);
  const elleHarita = new Map(elle.map((e) => [e.anahtar, e.tamamlanma.toISOString()]));
  const bitenler = sinavlar.filter((s) => s.durum === "bitti" && s.teslim);

  /** Görevin tamamlandığı an (sistem algıladıysa veya elle işaretlendiyse) */
  function tamamlanma(g: Omit<Gorev, "gun" | "tamam" | "otomatik">, olusturulma: string): { zaman: string; otomatik: boolean } | null {
    const elleZaman = elleHarita.get(g.anahtar);
    if (elleZaman) return { zaman: elleZaman, otomatik: false };
    if (g.tip === "konu") {
      const v = goruntuleme.find((x) => x.ders_id === g.dersId && x.hafta === g.haftalar[0] && x.son.toISOString() >= olusturulma);
      return v ? { zaman: v.son.toISOString(), otomatik: true } : null;
    }
    if (g.tip === "defter") {
      const t = bitenler.find((s) => s.tur === "tekrar" && trGun(s.teslim!) === bugun);
      return t ? { zaman: t.teslim!, otomatik: true } : null;
    }
    const esik = g.tip === "deneme" ? 0.6 : 1;
    const s = bitenler.find((x) =>
      x.dersId === g.dersId && x.tur !== "tekrar" && x.teslim! >= olusturulma &&
      g.haftalar.filter((h) => x.haftalar.includes(h)).length >= Math.ceil(g.haftalar.length * esik));
    return s ? { zaman: s.teslim!, otomatik: true } : null;
  }

  const gunler = new Map<string, PlanGunu>();
  const gunAl = (gun: string) => {
    if (!gunler.has(gun)) gunler.set(gun, { gun, gorevler: [], sinavlar: [] });
    return gunler.get(gun)!;
  };
  const ozetler: CalismaPlani["sinavlar"] = [];
  const yerlestir: { g: Omit<Gorev, "gun" | "tamam" | "otomatik">; son: number; sabit: boolean }[] = [];

  // Her yaklaşan sınavın dersi, müfredatı ve soru sayıları döngüden önce birlikte okunur (sırayla beklemek yerine)
  const dersIdleri = [...new Set(yaklasan.map((s) => s.dersId))];
  const dersVerisi = new Map(await Promise.all(dersIdleri.map(async (id) =>
    [id, await Promise.all([dersGetir(id), mufredatGetir(id), haftaSoruSayilari(id)])] as const)));

  for (const s of yaklasan) {
    const [ders, mufredat, sayilar] = dersVerisi.get(s.dersId)!;
    if (!ders) continue;
    const haftaAdi = (h: number) => mufredat?.haftalar.find((m) => m.hafta === h)?.baslik ?? `${h}. hafta`;
    const durumlar = new Map((analiz.dersler.find((d) => d.dersId === ders.id)?.haftalar ?? []).map((h) => [h.hafta, h.durum]));
    const sinavGunu = trGun(s.tarih);
    const kalan = gunFarki(bugun, sinavGunu);
    gunAl(sinavGunu).sinavlar.push({ ...s, dersAdi: ders.ad });

    const konuTamam = (h: number) =>
      elleHarita.has(`${s.id}:konu:${h}`) || goruntuleme.some((x) => x.ders_id === ders.id && x.hafta === h && x.son.toISOString() >= s.olusturulma);
    const soruVar = (h: number) => aiHazirMi() || (sayilar.get(h) ?? 0) > 0;
    const liste = sinavGorevleri(s, ders, durumlar, haftaAdi, konuTamam, soruVar);
    const denemeHaftalari = [...s.haftalar].filter(soruVar).sort((a, b) => a - b);
    const deneme: Omit<Gorev, "gun" | "tamam" | "otomatik"> = {
      sinavId: s.id, dersId: ders.id, dersAdi: ders.ad, anahtar: `${s.id}:deneme`, tip: "deneme", haftalar: denemeHaftalari,
      sureDk: SURE.deneme, href: `/testler?ders=${ders.id}&haftalar=${denemeHaftalari.join(",")}&zorluk=karisik`,
      baslik: `Genel deneme: ${SINAV_TURLERI[s.tur]} provası`, aciklama: "Tüm sınav konularından süreli deneme",
    };

    // Tamamlananlar ayrılır; kalanlar sınav gününe kadar eşit dağıtılır
    const hepsi = denemeHaftalari.length ? [...liste, deneme] : liste; // sorusu hazır hafta yoksa deneme olmaz
    const durum = hepsi.map((g) => ({ g, t: tamamlanma(g, s.olusturulma) }));
    ozetler.push({ ...s, dersAdi: ders.ad, dersKod: ders.kod, kalanGun: kalan, ilerleme: { tamam: durum.filter((x) => x.t).length, toplam: hepsi.length } });

    for (const { g, t } of durum) {
      if (t && trGun(t.zaman) === bugun) gunAl(bugun).gorevler.push({ ...g, gun: bugun, tamam: true, otomatik: t.otomatik });
    }
    if (kalan <= 0) continue; // sınav bugün: yeni görev planlanmaz
    const kalanlar = durum.filter((x) => !x.t).map((x) => x.g);
    const deneme_ = kalanlar.find((g) => g.tip === "deneme");
    // Deneme sınavdan önceki son güne sabitlenir; diğer görevler günlük çalışma bütçesine göre dağıtılır
    if (deneme_) yerlestir.push({ g: deneme_, son: kalan - 1, sabit: true });
    const sonGun = deneme_ && kalan >= 2 ? kalan - 2 : kalan - 1;
    for (const g of kalanlar.filter((x) => x.tip !== "deneme")) yerlestir.push({ g, son: sonGun, sabit: false });
  }

  // Dengeli dağıtım: önce sabit görevler (denemeler), sonra sınav tarihi en yakın olanın görevleri öncelik sırasıyla
  // kendi son gününe kadar en az yüklü (bütçeyi aşmayan en erken) güne yerleştirilir.
  const yuk = new Map<number, number>();
  for (const g of gunler.get(bugun)?.gorevler ?? []) yuk.set(0, (yuk.get(0) ?? 0) + g.sureDk);
  const ekle = (g: Omit<Gorev, "gun" | "tamam" | "otomatik">, gunNo: number) => {
    const gun = gunEkle(bugun, gunNo);
    gunAl(gun).gorevler.push({ ...g, gun, tamam: false, otomatik: false });
    yuk.set(gunNo, (yuk.get(gunNo) ?? 0) + g.sureDk);
  };
  for (const x of yerlestir.filter((y) => y.sabit)) ekle(x.g, x.son);
  const sirali = yerlestir.filter((y) => !y.sabit).sort((a, b) => a.son - b.son); // sıra korunur (stable): öncelik sırası
  // Her sınavın görevleri sınava kalan günlere eşit yayılır (aralıklı çalışma); günlük bütçe üst sınırdır
  const hedef = new Map<string, number>();
  const sayac = new Map<string, number>();
  for (const x of sirali) {
    const k = x.g.sinavId ?? "";
    hedef.set(k, (hedef.get(k) ?? 0) + 1);
  }
  for (const x of sirali) {
    const k = x.g.sinavId ?? "";
    const gunBasi = Math.max(1, Math.ceil((hedef.get(k) ?? 1) / (x.son + 1)));
    const sinavYuku = (d: number) => sayac.get(`${k}|${d}`) ?? 0;
    let secilen = -1;
    for (let d = 0; d <= x.son && secilen < 0; d++) if (sinavYuku(d) < gunBasi && (yuk.get(d) ?? 0) + x.g.sureDk <= GUNLUK_BUTCE_DK) secilen = d;
    for (let d = 0; d <= x.son && secilen < 0; d++) if ((yuk.get(d) ?? 0) + x.g.sureDk <= GUNLUK_BUTCE_DK) secilen = d;
    if (secilen < 0) {
      // Bütçe her gün doluysa en az yüklü güne (eşitlikte en erken)
      secilen = 0;
      for (let d = 1; d <= x.son; d++) if ((yuk.get(d) ?? 0) < (yuk.get(secilen) ?? 0)) secilen = d;
    }
    ekle(x.g, secilen);
    sayac.set(`${k}|${secilen}`, sinavYuku(secilen) + 1);
  }
  for (const g of gunler.values()) g.gorevler.sort((a, b) => Number(b.tamam) - Number(a.tamam));

  // Yanlış defteri: tekrar zamanı gelen soru varsa bugün için görev
  if (defter.zamaniGelen > 0) {
    const g: Omit<Gorev, "gun" | "tamam" | "otomatik"> = {
      anahtar: `defter:${bugun}`, tip: "defter", sinavId: null, dersId: "", dersAdi: "Yanlış defteri", haftalar: [],
      baslik: `Yanlış defteri: ${defter.zamaniGelen} soru tekrar zamanı geldi`, aciklama: "Önceden yanlış yaptığın soruları tekrar çöz",
      href: "/yanlislar", sureDk: SURE.defter,
    };
    const t = tamamlanma(g, bugun);
    gunAl(bugun).gorevler.unshift({ ...g, gun: bugun, tamam: Boolean(t), otomatik: Boolean(t?.otomatik) });
  }

  const sonGun = gunEkle(bugun, GOSTERILEN_GUN);
  const liste = [...gunler.values()].filter((g) => g.gun >= bugun && g.gun <= sonGun).sort((a, b) => a.gun.localeCompare(b.gun));
  const bugunGunu = gunler.get(bugun);
  const bugunGorevleri = bugunGunu?.gorevler ?? [];
  return {
    sinavlar: ozetler,
    gunler: liste,
    bugun: {
      toplam: bugunGorevleri.length,
      tamam: bugunGorevleri.filter((g) => g.tamam).length,
      dakika: bugunGorevleri.filter((g) => !g.tamam).reduce((t, g) => t + g.sureDk, 0),
    },
  };
}

export async function gorevIsaretle(kullaniciId: string, anahtar: string, tamam: boolean): Promise<void> {
  if (tamam) await sql()`insert into plan_ilerleme (kullanici_id, anahtar) values (${kullaniciId}, ${anahtar}) on conflict do nothing`;
  else await sql()`delete from plan_ilerleme where kullanici_id = ${kullaniciId} and anahtar = ${anahtar}`;
}

export async function takvimeEkle(kullaniciId: string, s: { dersId: string; tur: SinavTuru; tarih: Date; haftalar: number[] }): Promise<string> {
  const [r] = await sql()<{ id: string }[]>`
    insert into sinav_takvimi (kullanici_id, ders_id, tur, tarih, haftalar)
    values (${kullaniciId}, ${s.dersId}, ${s.tur}, ${s.tarih.toISOString()}::timestamptz, ${s.haftalar}::smallint[]) returning id`;
  return r.id;
}

export async function takvimdenSil(kullaniciId: string, id: string): Promise<boolean> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return false;
  const r = await sql()`delete from sinav_takvimi where id = ${id} and kullanici_id = ${kullaniciId}`;
  if (r.count) await sql()`delete from plan_ilerleme where kullanici_id = ${kullaniciId} and anahtar like ${id + ":%"}`;
  return r.count > 0;
}
