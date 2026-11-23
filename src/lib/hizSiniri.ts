import "server-only";

// Basit bellek içi hız sınırı (tek sunucu örneği için). Üyelik bölümünde kullanıcı bazlı yapılacak.
const kayitlar = new Map<string, number[]>();

export function hizSiniriAsildi(anahtar: string, limit: number, pencereMs: number): boolean {
  const simdi = Date.now();
  const liste = (kayitlar.get(anahtar) ?? []).filter((t) => simdi - t < pencereMs);
  if (liste.length >= limit) {
    kayitlar.set(anahtar, liste);
    return true;
  }
  liste.push(simdi);
  kayitlar.set(anahtar, liste);
  return false;
}

export function istemciIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "yerel";
}
