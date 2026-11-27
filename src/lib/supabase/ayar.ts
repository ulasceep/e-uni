/**
 * Oturum çerezleri: tarayıcıda Supabase istemcisi kullanılmadığı için JavaScript'e kapalıdır (HttpOnly);
 * olası bir XSS'te oturum belirteci okunamaz. Üretimde yalnızca HTTPS üzerinden gönderilir.
 */
export const OTURUM_CEREZI = { httpOnly: true, sameSite: "lax" as const, secure: process.env.NODE_ENV === "production", path: "/" };

export function supabaseAyar() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anahtar = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anahtar) throw new Error("NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY tanımlı değil.");
  return { url, anahtar };
}
