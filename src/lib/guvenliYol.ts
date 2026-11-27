/**
 * Açık yönlendirme (open redirect) açığını önler: yalnızca bu sitenin içindeki yollar kabul edilir.
 * Tarayıcılar adresteki sekme/satır sonu karakterlerini siler ve "\" işaretini "/" sayar; bu yüzden "/\t/kotu.com"
 * ya da "/\kotu.com" gibi girdiler başka siteye gidebilir. Yol, gerçek URL ayrıştırıcısıyla çözülüp kökeni denetlenir.
 */
const KOK = "https://site.invalid";

export function guvenliYol(yol: string | null | undefined, varsayilan = "/panel"): string {
  if (!yol || !yol.startsWith("/") || /[\u0000-\u001f\u007f\\]/.test(yol)) return varsayilan;
  try {
    const u = new URL(yol, KOK);
    if (u.origin !== KOK) return varsayilan;
    const sonuc = u.pathname + u.search + u.hash;
    return sonuc.startsWith("//") ? varsayilan : sonuc;
  } catch {
    return varsayilan;
  }
}
