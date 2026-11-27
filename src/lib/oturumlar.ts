import "server-only";
import { sql } from "./db";
import { bekleyenOturumlar } from "./dogrulamaKodu";

/** Bir hesap aynı anda en fazla bu kadar cihazda açık kalabilir (yönetici hariç) */
export const EN_FAZLA_CIHAZ = 2;

/** Supabase erişim belirtecinin (JWT) içindeki oturum kimliği */
export function belirtectenOturum(erisimBelirteci: string | undefined | null): string | null {
  try {
    const yuk = JSON.parse(Buffer.from((erisimBelirteci ?? "").split(".")[1] ?? "", "base64url").toString("utf8"));
    return typeof yuk.session_id === "string" ? yuk.session_id : null;
  } catch {
    return null;
  }
}

/**
 * Yeni girişten sonra çağrılır: bu oturum ve en son kullanılan bir diğeri dışında tüm oturumları kapatır.
 * Supabase'de oturum satırı silinince yenileme belirteci de geçersizleşir; sayfalar ise oturumGetir
 * kontrolünde oturumu artık bulamadığı için kullanıcıyı çıkış yapmış sayar.
 */
export async function oturumSiniriUygula(kullaniciId: string, yeniOturum: string | null, sinir = EN_FAZLA_CIHAZ): Promise<number> {
  if (!yeniOturum) return 0;
  const [r] = await sql()<{ rol: string }[]>`select rol from profiller where id = ${kullaniciId}`;
  if (r?.rol === "admin") return 0;
  // Başka cihazda kodu henüz girilmemiş girişler sayılmaz ve kapatılmaz (süresi dolunca kendiliğinden kapanır)
  const bekleyen = [...(await bekleyenOturumlar(kullaniciId))];
  const silinen = await sql()`
    delete from auth.sessions where user_id = ${kullaniciId} and id <> ${yeniOturum} and not (id = any(${bekleyen}::uuid[]))
      and id not in (
        select id from auth.sessions where user_id = ${kullaniciId} and id <> ${yeniOturum} and not (id = any(${bekleyen}::uuid[]))
        order by coalesce(refreshed_at::timestamptz, updated_at, created_at) desc limit ${Math.max(0, sinir - 1)}
      )
    returning id`;
  return silinen.length;
}

/** Girişte öğrencinin cihaz bilgisini (tarayıcının User-Agent'ı) oturumla eşleştirir */
export async function cihazKaydet(kullaniciId: string, oturumId: string | null, userAgent: string | null): Promise<void> {
  if (!oturumId) return;
  await sql()`insert into oturum_cihazlari (oturum_id, kullanici_id, cihaz) values (${oturumId}, ${kullaniciId}, ${(userAgent ?? "").slice(0, 300)})
              on conflict (oturum_id) do nothing`;
  // Kapanmış oturumların kayıtları temizlenir
  await sql()`delete from oturum_cihazlari c where c.kullanici_id = ${kullaniciId} and not exists (select 1 from auth.sessions s where s.id = c.oturum_id)`;
}

/**
 * Oturumu "onaylı" işaretler: yalnızca sitenin kendi giriş akışları (şifre + varsa e-posta kodu, kayıt, e-posta
 * bağlantısı) çağırır. Supabase'in herkese açık giriş adresine doğrudan gidilerek alınan oturumlar onaysız kalır ve
 * site tarafından tanınmaz: e-posta kodu ve "en fazla 2 cihaz" kuralı böylece atlanamaz.
 */
export async function oturumOnayla(kullaniciId: string, oturumId: string | null, userAgent: string | null): Promise<void> {
  if (!oturumId) return;
  try {
    await sql()`insert into oturum_cihazlari (oturum_id, kullanici_id, cihaz, onayli) values (${oturumId}, ${kullaniciId}, ${(userAgent ?? "").slice(0, 300)}, true)
                on conflict (oturum_id) do update set onayli = true`;
  } catch (e) {
    // Güncelleme SQL'i (10) henüz çalıştırılmadıysa "onayli" sütunu yoktur: eski davranış
    if ((e as { code?: string }).code !== "42703") throw e;
    await cihazKaydet(kullaniciId, oturumId, userAgent);
    return;
  }
  await sql()`delete from oturum_cihazlari c where c.kullanici_id = ${kullaniciId} and not exists (select 1 from auth.sessions s where s.id = c.oturum_id)`;
}

/**
 * Oturum hâlâ geçerli mi (başka cihazdan girişle ya da "diğer cihazlardan çık" ile kapatılmamış mı)
 * ve sitenin giriş akışından mı açılmış (onaylı mı)?
 */
export async function oturumGecerliMi(oturumId: string): Promise<{ var: boolean; onayli: boolean }> {
  try {
    const [r] = await sql()<{ var: boolean; onayli: boolean }[]>`
      select exists (select 1 from auth.sessions where id = ${oturumId}) as var,
        exists (select 1 from oturum_cihazlari where oturum_id = ${oturumId} and onayli) as onayli`;
    return r;
  } catch (e) {
    if ((e as { code?: string }).code !== "42703") throw e;
    const [r] = await sql()<{ var: boolean }[]>`select exists (select 1 from auth.sessions where id = ${oturumId}) as var`;
    return { var: r.var, onayli: true };
  }
}

export type AcikOturum = { id: string; cihaz: string; son: Date; ilk: Date; buCihaz: boolean };

/** User-Agent'tan okunur cihaz adı: "Chrome · Windows", "Safari · iPhone" */
export function cihazAdi(ua: string | null): string {
  if (!ua) return "Bilinmeyen cihaz";
  const isletim = /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) ? "iPad" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Mac OS X|Macintosh/.test(ua) ? "Mac" : /Linux/.test(ua) ? "Linux" : "Bilinmeyen sistem";
  const tarayici = /Edg\//.test(ua) ? "Edge" : /OPR\/|Opera/.test(ua) ? "Opera" : /SamsungBrowser/.test(ua) ? "Samsung Internet" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Tarayıcı";
  return `${tarayici} · ${isletim}`;
}

export async function acikOturumlar(kullaniciId: string, mevcut: string | null): Promise<AcikOturum[]> {
  // Cihaz tablosu henüz yoksa (güncelleme SQL'i kurulmadan) Supabase'in kaydettiği bilgiye düşülür
  const r = await sql()<{ id: string; user_agent: string | null; created_at: Date; son: Date }[]>`
    select s.id, coalesce(c.cihaz, s.user_agent) as user_agent, s.created_at, coalesce(s.refreshed_at::timestamptz, s.updated_at, s.created_at) as son
    from auth.sessions s left join oturum_cihazlari c on c.oturum_id = s.id
    where s.user_id = ${kullaniciId} order by son desc`.catch(() => sql()<{ id: string; user_agent: string | null; created_at: Date; son: Date }[]>`
    select id, user_agent, created_at, coalesce(refreshed_at::timestamptz, updated_at, created_at) as son
    from auth.sessions where user_id = ${kullaniciId} order by son desc`);
  const bekleyen = await bekleyenOturumlar(kullaniciId);
  return r.filter((x) => !bekleyen.has(x.id)).map((x) => ({ id: x.id, cihaz: cihazAdi(x.user_agent), son: x.son, ilk: x.created_at, buCihaz: x.id === mevcut }));
}

export async function digerOturumlariKapat(kullaniciId: string, mevcut: string): Promise<number> {
  return (await sql()`delete from auth.sessions where user_id = ${kullaniciId} and id <> ${mevcut} returning id`).length;
}
