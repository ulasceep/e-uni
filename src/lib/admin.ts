import "server-only";
import { adminMi, oturumGetir, type Oturum } from "./uyelik";

/** API rotaları için: oturumdaki kullanıcı admin ise oturumu döndürür (işlem kaydında kimin yaptığı yazılır), değilse null */
export async function adminDogrula(): Promise<Oturum | null> {
  const o = await oturumGetir();
  return adminMi(o) ? o : null;
}
