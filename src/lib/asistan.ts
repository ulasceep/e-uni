import "server-only";
import { cache } from "react";
import { sql } from "./db";
import { dersGetir, haftaSoruSayilari, kullaniciSinavlari, mufredatGetir, sorulariGetir } from "./depo";
import { aiHazirMi } from "./ai";
import type { Soru, SoruTipi, Zorluk } from "./tipler";

export type HaftaDurumu = "guclu" | "gelisiyor" | "zayif" | "veri-az" | "baslanmadi";

export type HaftaAnalizi = {
  hafta: number; baslik: string;
  cozulen: number; oran: number | null; // 0-100
  sonOran: number | null; oncekiOran: number | null; // eğilim için son 5 / öncesi
  goruntuleme: number; durum: HaftaDurumu;
};

export type DersAnalizi = { dersId: string; ad: string; kod: string; bolumId: string; oran: number | null; cozulen: number; haftalar: HaftaAnalizi[] };

export type Oneri = {
  tur: "zayif" | "pekistir" | "test-et" | "konuya-bak" | "dusus" | "zorluk" | "tip" | "baslanmadi" | "baslangic" | "tebrik";
  oncelik: number; baslik: string; aciklama: string; eylem?: { etiket: string; href: string };
};

export type Analiz = {
  toplamSoru: number; son7Gun: number; seri: number; genelOran: number | null;
  zorluk: Record<Zorluk, { cozulen: number; oran: number | null }>;
  tip: Record<SoruTipi, { cozulen: number; oran: number | null }>;
  dersler: DersAnalizi[];
  oneriler: Oneri[];
};

const TIP_AD: Record<SoruTipi, string> = { coktan: "çoktan seçmeli", dy: "doğru/yanlış", klasik: "klasik (açık uçlu)" };
const ZORLUK_AD: Record<Zorluk, string> = { kolay: "kolay", orta: "orta", zor: "zor" };

const buyukHarf = (s: string) => s.charAt(0).toLocaleUpperCase("tr-TR") + s.slice(1);
const oranHesapla = (l: number[]) => (l.length ? Math.round((l.reduce((a, b) => a + b, 0) / l.length) * 100) : null);

function durumBelirle(cozulen: number, oran: number | null, goruntuleme: number): HaftaDurumu {
  if (cozulen === 0) return goruntuleme > 0 ? "veri-az" : "baslanmadi";
  if (cozulen < 3 || oran === null) return "veri-az";
  if (oran >= 75) return "guclu";
  if (oran >= 50) return "gelisiyor";
  return "zayif";
}

/** Gün serisi: bugünden (ya da dünden) geriye kesintisiz sınav çözülen gün sayısı */
function seriHesapla(gunler: Set<string>): number {
  const g = new Date();
  const anahtar = (d: Date) => d.toISOString().slice(0, 10);
  if (!gunler.has(anahtar(g))) g.setUTCDate(g.getUTCDate() - 1);
  let n = 0;
  while (gunler.has(anahtar(g))) {
    n++;
    g.setUTCDate(g.getUTCDate() - 1);
  }
  return n;
}

// İstek başına bir kez hesaplanır (panel, takvim, bildirimler aynı analizi kullanır)
export const analizEt = cache(async function analizEt(kullaniciId: string): Promise<Analiz> {
  const sinavlar = (await kullaniciSinavlari(kullaniciId, 200)).filter((s) => s.durum === "bitti" && s.sonuclar);
  sinavlar.sort((a, b) => a.baslangic.localeCompare(b.baslangic)); // eskiden yeniye

  const soruIdleri = [...new Set(sinavlar.flatMap((s) => s.soruIdleri))];
  const [sorular, goruntulemeler] = await Promise.all([
    sorulariGetir(soruIdleri),
    sql()<{ ders_id: string; hafta: number; sayi: number }[]>`
      select ders_id, hafta, sum(sayi)::int as sayi from konu_goruntulemeler where kullanici_id = ${kullaniciId} group by ders_id, hafta`,
  ]);
  const soruHarita = new Map<string, Soru>(sorular.map((s) => [s.id, s]));

  // Her cevap: (ders, hafta) → skor listesi (zaman sırasıyla)
  const skorlar = new Map<string, number[]>();
  const zorlukSkor: Record<Zorluk, number[]> = { kolay: [], orta: [], zor: [] };
  const tipSkor: Record<SoruTipi, number[]> = { coktan: [], dy: [], klasik: [] };
  const tum: number[] = [];
  const gunler = new Set<string>();
  const yediGunOnce = Date.now() - 7 * 86_400_000;
  let son7Gun = 0;

  for (const s of sinavlar) {
    gunler.add((s.teslim ?? s.baslangic).slice(0, 10));
    for (const r of s.sonuclar!) {
      if (r.puanlanmadi) continue;
      const soru = soruHarita.get(r.soruId);
      if (!soru) continue;
      const skor = r.puan / 10;
      const k = `${s.dersId}|${soru.hafta}`;
      skorlar.set(k, [...(skorlar.get(k) ?? []), skor]);
      zorlukSkor[soru.zorluk].push(skor);
      tipSkor[soru.tip].push(skor);
      tum.push(skor);
      if (new Date(s.baslangic).getTime() >= yediGunOnce) son7Gun++;
    }
  }
  const gorHarita = new Map(goruntulemeler.map((g) => [`${g.ders_id}|${g.hafta}`, g.sayi]));

  // Etkinlik olan dersler
  const dersIdleri = [...new Set([...[...skorlar.keys()].map((k) => k.split("|")[0]), ...goruntulemeler.map((g) => g.ders_id)])];
  const dersler: DersAnalizi[] = [];
  const dersBilgileri = await Promise.all(dersIdleri.map((id) => Promise.all([dersGetir(id), mufredatGetir(id)])));
  for (const [i, dersId] of dersIdleri.entries()) {
    const [ders, mufredat] = dersBilgileri[i];
    if (!ders || !mufredat) continue;
    const haftalar: HaftaAnalizi[] = mufredat.haftalar.map((h) => {
      const l = skorlar.get(`${dersId}|${h.hafta}`) ?? [];
      const oran = oranHesapla(l);
      const goruntuleme = gorHarita.get(`${dersId}|${h.hafta}`) ?? 0;
      return {
        hafta: h.hafta, baslik: h.baslik, cozulen: l.length, oran,
        sonOran: l.length >= 8 ? oranHesapla(l.slice(-5)) : null,
        oncekiOran: l.length >= 8 ? oranHesapla(l.slice(0, -5)) : null,
        goruntuleme, durum: durumBelirle(l.length, oran, goruntuleme),
      };
    });
    const dersSkorlari = haftalar.flatMap((h) => skorlar.get(`${dersId}|${h.hafta}`) ?? []);
    dersler.push({ dersId, ad: ders.ad, kod: ders.kod, bolumId: ders.bolumId, oran: oranHesapla(dersSkorlari), cozulen: dersSkorlari.length, haftalar });
  }
  dersler.sort((a, b) => b.cozulen - a.cozulen);

  const analiz: Analiz = {
    toplamSoru: tum.length, son7Gun, seri: seriHesapla(gunler), genelOran: oranHesapla(tum),
    zorluk: Object.fromEntries((Object.keys(zorlukSkor) as Zorluk[]).map((z) => [z, { cozulen: zorlukSkor[z].length, oran: oranHesapla(zorlukSkor[z]) }])) as Analiz["zorluk"],
    tip: Object.fromEntries((Object.keys(tipSkor) as SoruTipi[]).map((t) => [t, { cozulen: tipSkor[t].length, oran: oranHesapla(tipSkor[t]) }])) as Analiz["tip"],
    dersler,
    oneriler: [],
  };
  // Test önerisi yalnızca sorusu hazır haftalar için (yapay zekâ kapalıyken boş haftaya test önerilmez)
  const soruluHafta = new Set<string>();
  if (!aiHazirMi()) {
    for (const d of analiz.dersler) for (const [h, n] of await haftaSoruSayilari(d.dersId)) if (n > 0) soruluHafta.add(`${d.dersId}:${h}`);
  }
  analiz.oneriler = onerileriUret(analiz, aiHazirMi() ? null : soruluHafta);
  return analiz;
});

function onerileriUret(a: Analiz, soruluHafta: Set<string> | null): Oneri[] {
  const o: Oneri[] = [];
  const dersLink = (d: DersAnalizi) => `/dersler/${d.bolumId}/${d.dersId}`;
  const testLink = (d: DersAnalizi, haftalar: number[], zorluk?: Zorluk) =>
    `/testler?ders=${d.dersId}&haftalar=${haftalar.join(",")}${zorluk ? `&zorluk=${zorluk}` : ""}`;

  if (a.toplamSoru === 0 && a.dersler.length === 0) {
    return [{ tur: "baslangic", oncelik: 100, baslik: "İlk sınavını çöz", aciklama: "Seni tanımam için birkaç soru çözmen yeterli. Bir dersin haftalarını seç, 10 soruluk kısa bir sınavla başla.", eylem: { etiket: "Derslerime git", href: "/dersler" } }];
  }

  for (const d of a.dersler) {
    for (const h of d.haftalar) {
      const ad = `${d.ad} · ${h.hafta}. hafta: ${h.baslik}`;
      if (h.durum === "zayif") {
        o.push({
          tur: "zayif", oncelik: 90 + (50 - (h.oran ?? 0)) / 5 + Math.min(h.cozulen, 20) / 4, baslik: `Zayıf konu: ${ad}`,
          aciklama: `Bu haftanın sorularında başarın %${h.oran} (${h.cozulen} soru).${h.goruntuleme === 0 ? " Konu içeriğine henüz hiç bakmadın; önce konuyu gözden geçir." : ""} Ardından kolay sorularla temeli sağlamlaştır.`,
          eylem: h.goruntuleme === 0 ? { etiket: "Konuya bak", href: dersLink(d) } : { etiket: "Kolay 10 soru çöz", href: testLink(d, [h.hafta], "kolay") },
        });
      } else if (h.sonOran !== null && h.oncekiOran !== null && h.sonOran <= h.oncekiOran - 20) {
        o.push({
          tur: "dusus", oncelik: 80, baslik: `Düşüş var: ${ad}`,
          aciklama: `Son sorularda başarın %${h.oncekiOran} → %${h.sonOran} düştü. Unutmaya başlamış olabilirsin, kısa bir tekrar iyi gelir.`,
          eylem: { etiket: "Tekrar testi", href: testLink(d, [h.hafta]) },
        });
      } else if (h.durum === "gelisiyor") {
        o.push({
          tur: "pekistir", oncelik: 60 + (75 - (h.oran ?? 0)) / 5, baslik: `Pekiştir: ${ad}`,
          aciklama: `%${h.oran} ile iyi yoldasın. Orta ve zor sorularla %75'in üstüne çık.`,
          eylem: { etiket: "Orta seviye test", href: testLink(d, [h.hafta], "orta") },
        });
      } else if (h.cozulen === 0 && h.goruntuleme > 0 && (!soruluHafta || soruluHafta.has(`${d.dersId}:${h.hafta}`))) {
        o.push({
          tur: "test-et", oncelik: 55, baslik: `Konuya baktın, şimdi kendini dene: ${ad}`,
          aciklama: `Bu haftanın konusuna ${h.goruntuleme} kez baktın ama hiç soru çözmedin. Okuduklarını kısa bir testle kalıcı hale getir.`,
          eylem: { etiket: "Bu haftadan test", href: testLink(d, [h.hafta]) },
        });
      }
    }
    // Hiç dokunulmamış vize/final haftaları
    const vizeBos = d.haftalar.filter((h) => h.hafta <= 7 && h.durum === "baslanmadi").map((h) => h.hafta);
    const finalBos = d.haftalar.filter((h) => h.hafta > 7 && h.durum === "baslanmadi").map((h) => h.hafta);
    if (d.cozulen > 0 && vizeBos.length) {
      o.push({ tur: "baslanmadi", oncelik: 50, baslik: `${d.ad}: vize konularında boşluk`, aciklama: `${vizeBos.join(", ")}. haftalara hiç çalışmadın. Vizede bunlardan da soru gelebilir.`, eylem: { etiket: "Bu haftalardan sınav", href: testLink(d, vizeBos) } });
    } else if (d.cozulen > 0 && finalBos.length && finalBos.length < 7) {
      o.push({ tur: "baslanmadi", oncelik: 40, baslik: `${d.ad}: final konularında boşluk`, aciklama: `${finalBos.join(", ")}. haftalara henüz çalışmadın.`, eylem: { etiket: "Bu haftalardan sınav", href: testLink(d, finalBos) } });
    }
  }

  const { kolay, zor } = a.zorluk;
  if (kolay.oran !== null && zor.oran !== null && kolay.cozulen >= 5 && zor.cozulen >= 5 && kolay.oran - zor.oran >= 30) {
    o.push({ tur: "zorluk", oncelik: 65, baslik: "Zor sorularda zorlanıyorsun", aciklama: `Kolay sorularda %${kolay.oran}, zor sorularda %${zor.oran}. Temelin sağlam; çok adımlı sorularda çözümü adım adım yazmayı dene ve açıklamaları dikkatle oku.` });
  } else if (kolay.oran !== null && kolay.cozulen >= 5 && kolay.oran < 60) {
    o.push({ tur: "zorluk", oncelik: 75, baslik: "Temel kavramlarda eksik var", aciklama: `Kolay sorularda bile başarın %${kolay.oran}. Zor sorulara geçmeden önce konu tanımlarını ve temel kuralları tekrar et.` });
  }
  const tipler = (Object.keys(a.tip) as SoruTipi[]).filter((t) => a.tip[t].cozulen >= 4 && a.tip[t].oran !== null);
  if (tipler.length >= 2) {
    const sirali = tipler.sort((x, y) => a.tip[x].oran! - a.tip[y].oran!);
    const [en, iyi] = [sirali[0], sirali[sirali.length - 1]];
    if (a.tip[iyi].oran! - a.tip[en].oran! >= 25) {
      o.push({ tur: "tip", oncelik: 58, baslik: `${buyukHarf(TIP_AD[en])} sorularda daha zayıfsın`, aciklama: `${buyukHarf(TIP_AD[iyi])} sorularda %${a.tip[iyi].oran}, ${TIP_AD[en]} sorularda %${a.tip[en].oran}.${en === "klasik" ? " Sonuç sayfasındaki örnek cevapları inceleyip anahtar kavramları cevabına eklemeyi alışkanlık edin." : en === "dy" ? " Doğru/yanlış ifadelerde 'her zaman', 'asla' gibi kelimelere dikkat et." : ""}` });
    }
  }

  if (!o.length && a.genelOran !== null && a.genelOran >= 75) {
    o.push({ tur: "tebrik", oncelik: 30, baslik: "İyi gidiyorsun", aciklama: `Genel başarın %${a.genelOran}. Zor seviyede karışık sınavlarla kendini sınamaya devam et.` });
  }
  return o.sort((x, y) => y.oncelik - x.oncelik);
}

/** AI sohbetine verilecek kısa, kişisel veri içermeyen özet */
export function analizOzeti(a: Analiz): string {
  const satirlar = [
    `Toplam çözülen soru: ${a.toplamSoru}, genel başarı: ${a.genelOran ?? "-"}%, son 7 gün: ${a.son7Gun} soru, çalışma serisi: ${a.seri} gün.`,
    `Zorluklara göre: ${(Object.keys(a.zorluk) as Zorluk[]).map((z) => `${ZORLUK_AD[z]} ${a.zorluk[z].oran ?? "-"}% (${a.zorluk[z].cozulen})`).join(", ")}.`,
    `Soru tiplerine göre: ${(Object.keys(a.tip) as SoruTipi[]).map((t) => `${TIP_AD[t]} ${a.tip[t].oran ?? "-"}% (${a.tip[t].cozulen})`).join(", ")}.`,
  ];
  for (const d of a.dersler) {
    satirlar.push(`\nDers: ${d.kod} ${d.ad} (genel ${d.oran ?? "-"}%, ${d.cozulen} soru)`);
    for (const h of d.haftalar) {
      satirlar.push(`  Hafta ${h.hafta} "${h.baslik}": ${h.cozulen ? `${h.oran}% (${h.cozulen} soru${h.sonOran !== null ? `, son 5: ${h.sonOran}%` : ""})` : "hiç soru çözülmedi"}, konuya bakma: ${h.goruntuleme}, durum: ${h.durum}`);
    }
  }
  return satirlar.join("\n");
}

export const DURUM_ETIKET: Record<HaftaDurumu, string> = {
  guclu: "Güçlü", gelisiyor: "Gelişiyor", zayif: "Zayıf", "veri-az": "Az veri", baslanmadi: "Başlanmadı",
};
