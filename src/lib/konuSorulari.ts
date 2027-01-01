import type { Soru } from "./tipler";

/** Sözcük kökleri: Türkçe ekler ayıklanmadan, ilk 6 harf yeterince ayırt eder */
const kokler = (metin: string) => new Set((metin.toLocaleLowerCase("tr-TR").match(/[a-zçğıöşüâîû]{4,}/g) ?? []).map((s) => s.slice(0, 6)));

/**
 * Haftanın sorularını, anlattığı konunun altına dağıtır: sorunun sözcükleri hangi konuda geçiyorsa oraya gider
 * (her konuda geçen sözcük sayılmaz). Hiçbir konuya açıkça uymayan soru dağıtılmaz.
 */
export function konularaDagit<T extends Pick<Soru, "id" | "metin" | "siklar" | "dogru" | "aciklama" | "ornekCevap">>(konular: { baslik: string; md: string }[], sorular: T[]): T[][] {
  const govde = konular.map((k) => kokler(k.md)), baslik = konular.map((k) => kokler(k.baslik));
  const agirlik = (s: string) => { const n = govde.filter((g) => g.has(s)).length; return n ? Math.log((konular.length + 0.5) / n) : 0; };
  const sonuc: T[][] = konular.map(() => []);
  for (const q of sorular) {
    const puan = konular.map(() => 0);
    const ekle = (metin: string, kat: number) => { for (const s of kokler(metin)) { const a = agirlik(s) * kat; govde.forEach((g, i) => { if (g.has(s)) puan[i] += a * (baslik[i].has(s) ? 3 : 1); }); } };
    ekle(q.metin, 2); ekle(q.siklar[q.dogru] ?? "", 1); ekle(q.aciklama, 1); ekle(q.ornekCevap, 0.5);
    konular.forEach((k, i) => { if (/özet|sınav|kontrol listesi|sık yapılan/i.test(k.baslik)) puan[i] = 0; else puan[i] /= Math.pow(govde[i].size + 20, 0.25); });
    const sira = puan.map((p, i) => [p, i]).sort((a, b) => b[0] - a[0]);
    if (sira[0][0] > 0.8 && sira[0][0] > (sira[1]?.[0] ?? 0) * 1.25) sonuc[sira[0][1]].push(q);
  }
  return sonuc;
}

export type KonuSorusu = { id: string; metin: string; siklar: string[]; dogru: number; aciklama: string; cevap?: string };

/** Her konunun altına en çok 2 kısa + 1 "kendin çöz" sorusu; kalanlardan 3 soru hafta sonu kontrolüne (zor sorular teste kalır) */
export function haftaKonulari<K extends { baslik: string; md: string }>(konular: K[], sorular: Soru[]) {
  const SIRA = { kolay: 0, orta: 1, zor: 2 };
  const havuz = sorular.filter((s) => s.zorluk !== "zor").sort((x, y) => SIRA[x.zorluk] - SIRA[y.zorluk] || (x.id < y.id ? -1 : 1));
  const sade = (s: Soru): KonuSorusu => ({ id: s.id, metin: s.metin, siklar: s.siklar, dogru: s.dogru, aciklama: s.aciklama, ...(s.tip === "klasik" && { cevap: s.ornekCevap }) });
  const pay = konularaDagit(konular, havuz).map((l) => [...l.filter((s) => s.tip !== "klasik").slice(0, 2), ...l.filter((s) => s.tip === "klasik").slice(0, 1)]);
  const secilen = new Set(pay.flat().map((s) => s.id));
  return {
    konular: konular.map((k, i) => ({ ...k, sorular: pay[i].map(sade) })),
    kontrol: havuz.filter((s) => s.tip !== "klasik" && !secilen.has(s.id)).slice(0, 3).map(sade),
  };
}
