import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { OTURUM_CEREZI, supabaseAyar } from "./ayar";

/** Server Component / Route Handler içinde oturum çerezleriyle çalışan Supabase istemcisi */
export async function supabaseSunucu() {
  const cerezler = await cookies();
  const { url, anahtar } = supabaseAyar();
  return createServerClient(url, anahtar, {
    cookieOptions: OTURUM_CEREZI,
    cookies: {
      getAll: () => cerezler.getAll(),
      setAll(liste) {
        try {
          for (const { name, value, options } of liste) cerezler.set(name, value, options);
        } catch {
          // Server Component'ten çağrıldıysa çerez yazılamaz; middleware oturumu tazeler.
        }
      },
    },
  });
}
