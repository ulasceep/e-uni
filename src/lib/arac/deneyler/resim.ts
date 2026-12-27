import type { D, Deney } from "../deney";

/** Parça 3×3 sütundan oluşur: h[y][x] sütunun yüksekliği (0–3), y = 0 ön sıra, x = 0 sol. */
export const yukseklikler = (d: D) => [0, 1, 2].map((y) => [0, 1, 2].map((x) => d[`h${y}${x}`]));
type Parca = number[][];
const dolu = (h: Parca, x: number, y: number, z: number) => x >= 0 && x < 3 && y >= 0 && y < 3 && z >= 0 && h[y][x] > z;
/** Görünüşün (u sağa, v yukarı) karesinde, bakanın k. sırasında malzeme var mı? Soldan bakanın sağı parçanın önüdür. */
const BAKIS = {
  on: (h: Parca, u: number, v: number, k: number) => dolu(h, u, k, v),
  sol: (h: Parca, u: number, v: number, k: number) => dolu(h, k, 2 - u, v),
  ust: (h: Parca, u: number, v: number, k: number) => dolu(h, u, v, 2 - k),
};
export type Gorunus = keyof typeof BAKIS;
export type Kenar = { x1: number; y1: number; x2: number; y2: number; gizli: boolean };

/** Bir görünüşün çizgileri: görünen kenarlar ve arkada kalan (kesikli) kenarlar */
export function kenarlar(h: Parca, g: Gorunus): Kenar[] {
  const sonuc: Kenar[] = [], sira = [0, 1, 2], bak = (u: number, v: number) => sira.map((k) => u >= 0 && u < 3 && v >= 0 && v < 3 && BAKIS[g](h, u, v, k));
  const ekle = (a: boolean[], b: boolean[], k: Omit<Kenar, "gizli">) => { if (a.some((x, i) => x !== b[i])) sonuc.push({ ...k, gizli: a.indexOf(true) === b.indexOf(true) }); };
  for (let i = 0; i <= 3; i++) for (let j = 0; j < 3; j++) {
    ekle(bak(i - 1, j), bak(i, j), { x1: i, y1: j, x2: i, y2: j + 1 });
    ekle(bak(j, i - 1), bak(j, i), { x1: j, y1: i, x2: j + 1, y2: i });
  }
  return sonuc;
}
const ayniMi = (a: Parca, b: Parca) => (Object.keys(BAKIS) as Gorunus[]).every((g) => JSON.stringify(kenarlar(a, g)) === JSON.stringify(kenarlar(b, g)));

const ayarlar = [0, 1, 2].flatMap((y) => [0, 1, 2].map((x) => ({ ad: `h${y}${x}`, etiket: `${["Ön", "Orta", "Arka"][y]} sıra, ${["sol", "orta", "sağ"][x]} sütun`, ilk: 1, enAz: 0, enCok: 3, adim: 1 })));
/** `parca`: ön, orta ve arka sıra ("311 311 333") */
function gorev(metin: string, parca: string, ek: string[] = []) {
  const h = parca.split(" ").map((s) => [...s].map(Number)), enBuyuk = (l: number[]) => Math.max(...l);
  return {
    metin, kesikli: true, hedef: Object.fromEntries(h.flatMap((s, y) => s.map((v, x) => [`h${y}${x}`, v]))), tamam: (d: D) => ayniMi(yukseklikler(d), h),
    cozum: [
      `Önden görünüşten sütunların en büyük yüksekliğini oku :: soldan sağa ${[0, 1, 2].map((x) => enBuyuk(h.map((s) => s[x]))).join(", ")}`,
      `Soldan görünüşten sıraların en büyük yüksekliğini oku :: arkadan öne ${[2, 1, 0].map((y) => enBuyuk(h[y])).join(", ")}`,
      ...ek,
      `Üstten görünüşteki çizgiler yüksekliğin değiştiği yerlerdir :: ön ${h[0].join(" ")}, orta ${h[1].join(" ")}, arka ${h[2].join(" ")}`,
    ],
  };
}

export const RESIM: Record<string, Deney> = {
  "res/parca": {
    cizimde: true, ayarlar,
    oku: (d) => [["Hacim", yukseklikler(d).flat().reduce((a, b) => a + b, 0), "birim küp"]],
    gorevler: [
      gorev("Sayılara dokun, görünüşlere uyan parçayı kur.", "111 222 333"),
      gorev("Görünüşlere uyan parçayı kur.", "311 311 333"),
      gorev("Kesikli çizgiye dikkat: görünüşlere uyan parçayı kur.", "313 313 333", ["Kesikli çizgi arkada kalan kenardır :: oluğun tabanı 1 yükseklikte"]),
      gorev("Görünüşlere uyan parçayı kur.", "101 222 313", ["Üstten görünüşte dışarıda kalan kare boştur :: ön sıranın ortası 0"]),
    ],
  },
};
