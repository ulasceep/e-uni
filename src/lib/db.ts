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
  return postgres(url, { prepare: false, max: 5, idle_timeout: 20, connect_timeout: 10 });
}

export function sql() {
  if (!globalThis.__euniSql) globalThis.__euniSql = baglan();
  return globalThis.__euniSql;
}
