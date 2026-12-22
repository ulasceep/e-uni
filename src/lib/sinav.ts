import "server-only";
import { randomUUID } from "crypto";
import { aiHazirMi, klasikPuanla, soruUret } from "./ai";
import { dersGetir, dersSorulari, icerikKimligi, mufredatGetir, sorulariEkle, sorulariGetir } from "./depo";
import type { AcikSoru, Cevap, Sinav, Soru, SoruSonucu, SoruTipi, Zorluk } from "./tipler";

export const SORU_SAYILARI = [10, 20, 30] as const;
export const EN_FAZLA_SORU = 40;
export const SURELER = [30, 60, 90] as const;
export const ZORLUKLAR = ["kolay", "orta", "zor", "karisik"] as const;
export const TIPLER = ["coktan", "dy", "klasik"] as const;
const ZORLUK_DONGU: Zorluk[] = ["kolay", "orta", "zor"];

export class SinavHatasi extends Error {}

function karistir<T>(dizi: T[]): T[] {
  const a = [...dizi];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

async function sinirliParalel<T>(isler: (() => Promise<T>)[], limit: number): Promise<PromiseSettledResult<T>[]> {
  const sonuclar: PromiseSettledResult<T>[] = new Array(isler.length);
  let sira = 0;
  async function isci() {
    while (sira < isler.length) {
      const i = sira++;
      try {
        sonuclar[i] = { status: "fulfilled", value: await isler[i]() };
      } catch (e) {
        sonuclar[i] = { status: "rejected", reason: e };
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, isler.length) }, isci));
  return sonuclar;
}

export type SinavIstegi = {
  kullaniciId: string;
  dersId: string;
  haftalar: number[];
  zorluk: Zorluk | "karisik";
  sayi: number;
  sureDk: number;
  tipler: SoruTipi[];
  /** Hocanın sınav tarzı: tip başına soru sayısı ve iki kat ağırlık verilen haftalar (sayi ve tipler buradan gelir) */
  tarz?: { dagilim: Record<SoruTipi, number>; agirlikli: number[] };
  /** false: yalnızca hazır soru havuzu kullanılır (ücretsiz denemede yapay zeka maliyeti oluşmaz) */
  aiKullan?: boolean;
};

export async function sinavOlustur(istek: SinavIstegi): Promise<Sinav> {
  const ders = await dersGetir(istek.dersId);
  if (!ders) throw new SinavHatasi("Ders bulunamadı.");
  const mufredat = await mufredatGetir(ders.id);
  if (!mufredat) throw new SinavHatasi("Bu dersin haftalık müfredatı henüz hazır değil.");

  const haftalar = [...new Set(istek.haftalar)].filter((h) => mufredat.haftalar.some((m) => m.hafta === h)).sort((a, b) => a - b);
  if (!haftalar.length) throw new SinavHatasi("Geçerli en az bir hafta seçin.");

  const uygun = (s: Soru, hafta: number, zorlukKatı: boolean, tipler: SoruTipi[]) =>
    s.hafta === hafta && tipler.includes(s.tip) && (istek.zorluk === "karisik" || !zorlukKatı || s.zorluk === istek.zorluk);

  // Haftalara soru kotası dağıt (ağırlıklı hafta iki pay alır)
  const kotaDagit = (sayi: number) => {
    const paylar = karistir([...haftalar, ...haftalar.filter((h) => istek.tarz?.agirlikli.includes(h))]);
    const kota = new Map<number, number>();
    for (let i = 0; i < sayi; i++) kota.set(paylar[i % paylar.length], (kota.get(paylar[i % paylar.length]) ?? 0) + 1);
    return kota;
  };
  // Hocanın tarzında her soru tipi ayrı, normal sınavda seçili tipler birlikte seçilir
  const gruplar = istek.tarz
    ? TIPLER.filter((t) => istek.tarz!.dagilim[t] > 0).map((t) => ({ tipler: [t] as SoruTipi[], sayi: istek.tarz!.dagilim[t], kota: kotaDagit(istek.tarz!.dagilim[t]) }))
    : [{ tipler: istek.tipler, sayi: istek.sayi, kota: kotaDagit(istek.sayi) }];

  let havuz = await dersSorulari(ders.id, haftalar);
  const notlar: string[] = [];

  // Eksik haftalar için AI ile havuzu doldur
  if (aiHazirMi() && istek.aiKullan !== false) {
    for (let tur = 0; tur < 2; tur++) {
      const eksik = haftalar.filter((h) => gruplar.some((g) => havuz.filter((s) => uygun(s, h, true, g.tipler)).length < (g.kota.get(h) ?? 0)));
      if (!eksik.length) break;
      const isler = eksik.map((h, i) => async () => {
        const hafta = mufredat.haftalar.find((m) => m.hafta === h)!;
        const zorluk: Zorluk = istek.zorluk === "karisik" ? ZORLUK_DONGU[(i + tur) % 3] : istek.zorluk;
        const taslaklar = await soruUret(ders, hafta, zorluk);
        const yeni: Soru[] = taslaklar.map((t) => ({ ...t, id: randomUUID(), dersId: icerikKimligi(ders.id), hafta: h, zorluk, kaynak: "ai" }));
        await sorulariEkle(yeni);
        return yeni;
      });
      const sonuclar = await sinirliParalel(isler, 4);
      const yeniler = sonuclar.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
      havuz = [...havuz, ...yeniler];
      if (sonuclar.every((r) => r.status === "rejected")) {
        console.error("Soru üretimi başarısız:", sonuclar.map((r) => (r as PromiseRejectedResult).reason));
        break;
      }
    }
  }

  // Seçim: önce her haftanın kotası, kalan açık diğer haftalardan; en son zorluk esnetilir
  const secilen = new Set<string>();
  const sec = (adaylar: Soru[], adet: number) => {
    let alinan = 0;
    for (const s of karistir(adaylar)) {
      if (alinan >= adet) break;
      if (!secilen.has(s.id)) {
        secilen.add(s.id);
        alinan++;
      }
    }
    return alinan;
  };
  let esnetildi = false;
  for (const g of gruplar) {
    let kalan = g.sayi;
    for (const h of haftalar) kalan -= sec(havuz.filter((s) => uygun(s, h, true, g.tipler)), g.kota.get(h) ?? 0);
    if (kalan > 0) kalan -= sec(havuz.filter((s) => haftalar.some((h) => uygun(s, h, true, g.tipler))), kalan);
    if (kalan > 0 && istek.zorluk !== "karisik" && sec(havuz.filter((s) => haftalar.some((h) => uygun(s, h, false, g.tipler))), kalan) > 0) esnetildi = true;
  }
  if (esnetildi) notlar.push("Seçilen zorlukta yeterli soru olmadığı için farklı zorluktan sorular eklendi.");

  if (secilen.size === 0) {
    throw new SinavHatasi(
      aiHazirMi()
        ? "Soru üretilemedi. Lütfen biraz sonra tekrar deneyin."
        : "Seçtiğin haftaların soruları henüz hazır değil. Soruları hazır olan haftaları seçebilirsin.",
    );
  }
  if (secilen.size < istek.sayi) notlar.push(`Havuzda ${secilen.size} uygun soru bulundu (${istek.sayi} istendi).`);

  const tipSira: Record<SoruTipi, number> = { coktan: 0, dy: 1, klasik: 2 };
  const sorular = havuz
    .filter((s) => secilen.has(s.id))
    .sort((a, b) => tipSira[a.tip] - tipSira[b.tip] || a.hafta - b.hafta);

  const simdi = new Date();
  return {
    id: randomUUID(),
    kullaniciId: istek.kullaniciId,
    dersId: ders.id,
    haftalar,
    zorluk: istek.zorluk,
    sureDk: istek.sureDk,
    soruIdleri: sorular.map((s) => s.id),
    baslangic: simdi.toISOString(),
    bitis: new Date(simdi.getTime() + istek.sureDk * 60_000).toISOString(),
    durum: "devam",
    not: notlar.join(" ") || undefined,
  };
}

export function acikSoru(s: Soru): AcikSoru {
  return { id: s.id, hafta: s.hafta, tip: s.tip, metin: s.metin, siklar: s.siklar };
}

export async function sinavSorulari(sinav: Sinav): Promise<Soru[]> {
  // Ortak derslerin soruları tek kopyadır; sınavın dersi (öğrencinin bölüm dersi) esas alınır
  return (await sorulariGetir(sinav.soruIdleri)).map((s) => ({ ...s, dersId: sinav.dersId }));
}

/** Cevapları puanlar. Klasik sorular AI ile (yoksa puansız) değerlendirilir. */
export async function puanla(sinav: Sinav, cevaplar: Cevap[], aiKullan = true): Promise<{ sonuclar: SoruSonucu[]; not?: string }> {
  const ders = await dersGetir(sinav.dersId);
  const sorular = await sinavSorulari(sinav);
  const cevapHarita = new Map(cevaplar.map((c) => [c.soruId, c]));

  const sonuclar: SoruSonucu[] = sorular.map((s) => {
    if (s.tip === "klasik") return { soruId: s.id, dogruMu: null, puan: 0 };
    const c = cevapHarita.get(s.id);
    const dogruMu = c?.secim === s.dogru;
    return { soruId: s.id, dogruMu, puan: dogruMu ? 10 : 0 };
  });

  const klasikler = sorular.filter((s) => s.tip === "klasik");
  let not: string | undefined;
  if (klasikler.length) {
    const doluOlanlar = klasikler.filter((s) => (cevapHarita.get(s.id)?.metin ?? "").trim());
    for (const s of klasikler) {
      if (!doluOlanlar.includes(s)) {
        const r = sonuclar.find((x) => x.soruId === s.id)!;
        r.geriBildirim = "Cevap verilmedi.";
      }
    }
    if (doluOlanlar.length) {
      if (!aiHazirMi() || !ders || !aiKullan) {
        not = !aiKullan
          ? "Klasik soruların yapay zeka ile puanlanması üyelikle açılır; şimdilik örnek cevapla kendin karşılaştır."
          : "AI bağlı olmadığı için klasik sorular puanlanamadı; örnek cevapla kendin karşılaştır.";
        for (const s of doluOlanlar) Object.assign(sonuclar.find((x) => x.soruId === s.id)!, { puanlanmadi: true, geriBildirim: "AI değerlendirmesi yapılamadı." });
      } else {
        try {
          const degerler = await klasikPuanla(ders, doluOlanlar.map((s) => ({ soru: s, cevap: cevapHarita.get(s.id)!.metin! })));
          for (const d of degerler) Object.assign(sonuclar.find((x) => x.soruId === d.soruId)!, { puan: d.puan, geriBildirim: d.geriBildirim });
        } catch (e) {
          console.error("Klasik puanlama hatası:", e);
          not = "Klasik sorular şu an puanlanamadı; örnek cevapla kendin karşılaştır.";
          for (const s of doluOlanlar) Object.assign(sonuclar.find((x) => x.soruId === s.id)!, { puanlanmadi: true, geriBildirim: "AI değerlendirmesi yapılamadı." });
        }
      }
    }
  }
  return { sonuclar, not };
}

export function toplamPuan(sonuclar: SoruSonucu[]): { yuzde: number; dogru: number; yanlis: number; puanlanan: number } {
  const puanlanan = sonuclar.filter((s) => !s.puanlanmadi);
  const toplam = puanlanan.reduce((t, s) => t + s.puan, 0);
  return {
    yuzde: puanlanan.length ? Math.round((toplam / (puanlanan.length * 10)) * 100) : 0,
    dogru: sonuclar.filter((s) => s.dogruMu === true).length,
    yanlis: sonuclar.filter((s) => s.dogruMu === false).length,
    puanlanan: puanlanan.length,
  };
}
