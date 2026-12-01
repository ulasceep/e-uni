// Açılış öncesi önizleme girişi: middleware ve /api/onizleme ortak kullanır (Edge ve Node'da çalışır).
export const ONIZLEME_CEREZI = "euni_onizleme";

/** Vercel'e yapıştırılırken eklenebilen baştaki/sondaki boşluklar yok sayılır */
export const onizlemeSifresi = () => process.env.SITE_SIFRESI?.trim() || "";

/** Çerezde şifrenin kendisi değil, şifreden türetilmiş özet saklanır */
export async function onizlemeCerezi(sifre: string) {
  const ozet = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`e-uni-onizleme:${sifre}`));
  return Array.from(new Uint8Array(ozet), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function sabitZamanliEsit(gelen: string, beklenen: string) {
  if (gelen.length !== beklenen.length) return false;
  let fark = 0;
  for (let i = 0; i < gelen.length; i++) fark |= gelen.charCodeAt(i) ^ beklenen.charCodeAt(i);
  return fark === 0;
}
