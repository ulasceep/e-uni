import "server-only";
import { timingSafeEqual } from "crypto";

export function adminDogrula(req: Request): boolean {
  const beklenen = process.env.ADMIN_SIFRE;
  const gelen = req.headers.get("x-admin-sifre");
  if (!beklenen || !gelen) return false;
  const a = Buffer.from(beklenen);
  const b = Buffer.from(gelen);
  return a.length === b.length && timingSafeEqual(a, b);
}
