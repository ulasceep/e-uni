import "server-only";
import { z } from "zod";
import { sql } from "./db";
import { NviHatasi, NviServisUyumsuz, nviDogrula, nviYabanciDogrula, tcGecerliMi, tcOzet, yabanciKimlikGecerliMi } from "./tc";

const yil = new Date().getFullYear();
const isim = z.string().trim().min(2).max(60).regex(/^[\p{L}][\p{L} '.-]*$/u);

/** Ödemede istenen kimlik bilgileri (kayıtta istenmez) */
export const KimlikGirdisi = z.object({
  tc: z.string().trim(),
  ad: isim,
  soyad: isim,
  dogumYili: z.number().int().min(yil - 80).max(yil - 15),
  yabanci: z.boolean().default(false),
  dogumGun: z.number().int().min(1).max(31).optional(),
  dogumAy: z.number().int().min(1).max(12).optional(),
});
export type Kimlik = z.infer<typeof KimlikGirdisi>;

/** Hesabın kimliği daha önce doğrulandı mı (T.C. özeti kayıtlı mı) */
export async function kimlikVarMi(kullaniciId: string): Promise<boolean> {
  const [r] = await sql()<{ var: boolean }[]>`select tc_ozet is not null as var from profiller where id = ${kullaniciId}`;
  return Boolean(r?.var);
}

/**
 * İlk satın almada kimliği NVİ'de doğrular ve hesaba bağlar. Her kimlik numarası tek hesapta kullanılabilir.
 * Ad/soyad kimlikteki haliyle profile yazılır. NVİ yanıt veremezse satın alma engellenmez, hesap yönetici
 * kontrolüne düşer (kayıttaki eski davranışla aynı). Hata varsa öğrenciye gösterilecek mesajı döner.
 */
export async function kimlikBagla(kullaniciId: string, v: Kimlik): Promise<string | null> {
  if (v.yabanci) {
    if (!yabanciKimlikGecerliMi(v.tc)) return "Yabancı kimlik numarası 99 ile başlayan 11 haneli bir numara olmalı.";
    if (!v.dogumGun || !v.dogumAy) return "Doğum gününü ve ayını seç.";
    const t = new Date(Date.UTC(v.dogumYili, v.dogumAy - 1, v.dogumGun));
    if (t.getUTCDate() !== v.dogumGun) return "Doğum tarihini kontrol et.";
  } else if (!tcGecerliMi(v.tc)) return "Geçersiz T.C. Kimlik Numarası.";

  const db = sql();
  const ozet = tcOzet(v.tc);
  const [baska] = await db`select 1 from profiller where tc_ozet = ${ozet} and id <> ${kullaniciId}`;
  if (baska) return "Bu kimlik numarası başka bir hesapta kayıtlı. Her kimlikle tek hesap kullanılabilir; o hesapla giriş yap.";

  let inceleme = false;
  try {
    const dogru = v.yabanci
      ? await nviYabanciDogrula({ kimlikNo: v.tc, ad: v.ad, soyad: v.soyad, gun: v.dogumGun!, ay: v.dogumAy!, yil: v.dogumYili })
      : await nviDogrula({ tc: v.tc, ad: v.ad, soyad: v.soyad, dogumYili: v.dogumYili });
    if (!dogru) {
      return v.yabanci
        ? "Kimlik bilgileri doğrulanamadı. Ad, soyad (kimlik kartındaki gibi), doğum tarihi ve yabancı kimlik numarasını kontrol et."
        : "Kimlik bilgileri doğrulanamadı. Ad, soyad (kimlikteki gibi), doğum yılı ve T.C. numarasını kontrol et.";
    }
  } catch (e) {
    if (e instanceof NviServisUyumsuz) { console.error(e.message); inceleme = true; }
    else if (e instanceof NviHatasi) { console.error("NVİ doğrulanamadı, hesap incelemeye alındı:", e.ayrinti || e.message); inceleme = true; }
    else throw e;
  }
  try {
    await db`
      update profiller set tc_ozet = ${ozet}, ad = ${v.ad}, soyad = ${v.soyad}, dogum_yili = ${v.dogumYili}, yabanci = ${v.yabanci},
        kimlik_inceleme = ${inceleme}
      where id = ${kullaniciId} and tc_ozet is null`;
  } catch (e) {
    if ((e as { code?: string }).code === "23505") return "Bu kimlik numarası başka bir hesapta kayıtlı.";
    throw e;
  }
  return null;
}
