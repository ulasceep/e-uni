import type { SoruTipi, Zorluk } from "./tipler";

/**
 * Sınav notu tahmini. İki aşamalıdır: önce öğrencinin sınav konularındaki genel düzeyi, sonra her haftanın düzeyi bulunur.
 *  - Az soru çözülen hafta, öğrencinin kendi genel düzeyine yaslanır; soru arttıkça haftanın kendi cevapları belirler.
 *  - Eski cevaplar unutma eğrisiyle ağırlık kaybeder (yarı ömür 21 gün).
 *  - Şans başarısı düşülür (5 şıkta %20, doğru/yanlışta %50); kolay soru düzeyi yukarı, zor soru aşağı göstermesin diye düzeltilir.
 * Katsayılar başlangıç varsayımıdır; öğrencilerin girdiği gerçek notlarla ölçülüp ayarlanır (yönetim > Kanıt raporu).
 */
export type Gozlem = { hafta: number; skor: number; tip: SoruTipi; zorluk: Zorluk; zaman: Date };
export type Tahmin = {
  puan: number; alt: number; ust: number; // 0-100, yaklaşık %80 aralık
  soru: number;
  oncelik: { hafta: number; kazanc: number }; // en çok puan getirecek hafta
};

export const TAHMIN_ICIN_SORU = 10;
const YARI_OMUR_GUN = 21;
const ONSEL = { duzey: 0.4, agirlik: 2.5 }; // hiç veri yokken beklenen düzey ve kaç soruluk ağırlık taşıdığı
const HEDEF = 0.85;
const MODEL_SAPMASI = 0.1; // hocanın sorularının farklılığından gelen, veriyle azalmayan pay
const SANS: Record<SoruTipi, number> = { coktan: 0.2, dy: 0.5, klasik: 0 };
const ZORLUK_PAYI: Record<Zorluk, number> = { kolay: -0.1, orta: 0, zor: 0.1 };

const kirp = (x: number) => Math.min(1, Math.max(0, x));

/** Önsel düzey ile ağırlıklı cevapları birleştirir; şansı fazla olan soru daha az bilgi taşır */
function duzeyBul(cevaplar: { deger: number; w: number }[], onsel: number) {
  const W = cevaplar.reduce((t, c) => t + c.w, 0);
  const duzey = kirp((ONSEL.agirlik * onsel + cevaplar.reduce((t, c) => t + c.w * c.deger, 0)) / (ONSEL.agirlik + W));
  return { duzey, onselPayi: ONSEL.agirlik / (ONSEL.agirlik + W), varyans: Math.max(0.03, duzey * (1 - duzey)) / (ONSEL.agirlik + W + 1) };
}

export function notTahmini(haftalar: number[], gozlemler: Gozlem[], an: Date): Tahmin | null {
  const ilgili = gozlemler.filter((g) => haftalar.includes(g.hafta) && g.zaman <= an);
  if (!haftalar.length || ilgili.length < TAHMIN_ICIN_SORU) return null;
  const cevaplar = ilgili.map((g) => {
    const sans = SANS[g.tip];
    const gun = (an.getTime() - g.zaman.getTime()) / 86_400_000;
    return { hafta: g.hafta, deger: (g.skor - sans) / (1 - sans) + ZORLUK_PAYI[g.zorluk], w: 0.5 ** (gun / YARI_OMUR_GUN) * (1 - sans) };
  });
  const genel = duzeyBul(cevaplar, ONSEL.duzey);
  const haftalik = haftalar.map((hafta) => ({ hafta, ...duzeyBul(cevaplar.filter((c) => c.hafta === hafta), genel.duzey) }));
  const k = haftalar.length;
  const ort = haftalik.reduce((t, h) => t + h.duzey, 0) / k;
  // Belirsizlik: haftaların kendi payı + ortak genel düzeyin payı + modelin sapması
  const ortakPay = haftalik.reduce((t, h) => t + h.onselPayi, 0) / k;
  const sapma = Math.hypot(Math.sqrt(haftalik.reduce((t, h) => t + h.varyans, 0)) / k, ortakPay * Math.sqrt(genel.varyans), MODEL_SAPMASI);
  const puan = (x: number) => Math.round(kirp(x) * 100);
  const enZayif = haftalik.reduce((x, y) => (y.duzey < x.duzey ? y : x));
  return {
    puan: puan(ort), alt: puan(ort - 1.28 * sapma), ust: puan(ort + 1.28 * sapma),
    soru: ilgili.length,
    oncelik: { hafta: enZayif.hafta, kazanc: Math.max(0, Math.round(((HEDEF - enZayif.duzey) / k) * 100)) },
  };
}
