import "server-only";
import { adminMi, oturumGetir } from "./uyelik";

/** API rotaları için: oturumdaki kullanıcı admin mi? */
export async function adminDogrula(): Promise<boolean> {
  return adminMi(await oturumGetir());
}
