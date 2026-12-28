import "server-only";
import postgres from "postgres";

// Supabase Postgres'e doğrudan bağlantı (sunucu tarafı). Vercel'de Supabase'in
// "Transaction pooler" (6543 portu) bağlantı adresi kullanılmalı; o modda
// hazır ifadeler (prepared statements) desteklenmediği için prepare: false.
declare global {
  var __euniSql: ReturnType<typeof postgres> | undefined;
}

function baglan() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL tanımlı değil (.env.local / Vercel ortam değişkenleri).");
  // max_pipeline: 1 → bir bağlantıda aynı anda tek sorgu. Supabase havuzu (Supavisor, transaction modu)
  // aynı bağlantıdan üst üste gönderilen sorgularda takılabiliyor; fazla sorgular boş bağlantı bekler.
  const yerel = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
  return postgres(url, { ssl: yerel ? false : "require", prepare: false, max: 5, max_pipeline: 1, idle_timeout: 20, connect_timeout: 10 });
}

export function sql() {
  if (!globalThis.__euniSql) globalThis.__euniSql = baglan();
  return globalThis.__euniSql;
}
