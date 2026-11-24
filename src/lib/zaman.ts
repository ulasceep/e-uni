// Türkiye saatine göre tarih yardımcıları. Sunucu UTC'de çalıştığı için "bugün", "yarın",
// "3 gün kaldı" gibi hesaplar her zaman Europe/Istanbul takvim gününe göre yapılır.
export const TR_SAAT_DILIMI = "Europe/Istanbul";

const gunBicim = new Intl.DateTimeFormat("en-CA", { timeZone: TR_SAAT_DILIMI, year: "numeric", month: "2-digit", day: "2-digit" });

/** Tarihin Türkiye'deki takvim günü: "2026-11-24" */
export function trGun(t: Date | string = new Date()): string {
  return gunBicim.format(typeof t === "string" ? new Date(t) : t);
}

/** "YYYY-MM-DD" gününe n gün ekler */
export function gunEkle(gun: string, n: number): string {
  const d = new Date(`${gun}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** İki takvim günü arasındaki fark (b - a), gün cinsinden */
export function gunFarki(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / 86_400_000);
}

/** Bugüne göre kaç takvim günü sonra (geçmişse negatif) */
export function kacGunSonra(t: Date | string): number {
  return gunFarki(trGun(), trGun(t));
}

/** "bugün", "yarın", "3 gün sonra", "dün", "2 gün önce" */
export function goreceliGun(t: Date | string): string {
  const n = kacGunSonra(t);
  if (n === 0) return "bugün";
  if (n === 1) return "yarın";
  if (n === -1) return "dün";
  return n > 0 ? `${n} gün sonra` : `${-n} gün önce`;
}

/** "24 Kasım Salı" */
export function gunAdi(gun: string, secenek: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", weekday: "long" }): string {
  return new Intl.DateTimeFormat("tr-TR", { ...secenek, timeZone: "UTC" }).format(new Date(`${gun}T12:00:00Z`));
}

/** Türkiye saatiyle "YYYY-MM-DD" + "HH:MM" → Date (Türkiye yıl boyu UTC+3) */
export function trTarihSaat(gun: string, saat: string): Date {
  return new Date(`${gun}T${saat}:00+03:00`);
}

/** Date → Türkiye saatiyle "HH:MM" */
export function trSaat(t: Date | string): string {
  return new Intl.DateTimeFormat("tr-TR", { timeZone: TR_SAAT_DILIMI, hour: "2-digit", minute: "2-digit" }).format(typeof t === "string" ? new Date(t) : t);
}
