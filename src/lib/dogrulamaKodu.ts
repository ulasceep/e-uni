import "server-only";
import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from "crypto";
import { sql } from "./db";
import { epostaGonder, epostaHazirMi, sablon } from "./eposta";

/**
 * E-posta kodlu iki adımlı doğrulama (kayıt ve her giriş).
 *
 * - 6 haneli kod e-postaya gider, 10 dakika geçerlidir, en fazla 5 yanlış deneme.
 * - Yeni kod en erken 60 saniye sonra istenebilir.
 * - Kod ve e-posta açık saklanmaz (HMAC özeti).
 * - Girişte şifre doğrulanınca açılan oturum, kod girilene kadar şifreli (AES-256-GCM) bekletilir; tarayıcıya
 *   ancak kod doğruysa verilir. Süresi dolan ya da yarım kalan girişlerin oturumu kapatılır.
 *
 * E-posta gönderimi yapılandırılmadıysa (RESEND_API_KEY + EPOSTA_GONDEREN) iki adımlı doğrulama devre dışıdır;
 * yönetim panelinde uyarı görünür.
 */
export const ikiAdimAcikMi = () => epostaHazirMi();

export type Amac = "kayit" | "giris" | "sifre";
export const KOD_SURESI_DK = 10;
export const YENI_KOD_BEKLEME_SN = 60;
const EN_FAZLA_DENEME = 5;

export class DogrulamaHatasi extends Error {
  constructor(mesaj: string, public durum = 400) { super(mesaj); }
}

const gizli = () => {
  const g = process.env.TC_GIZLI_ANAHTAR;
  if (!g || g.length < 32) throw new Error("TC_GIZLI_ANAHTAR tanımlı değil veya 32 karakterden kısa.");
  return g;
};
const ozet = (s: string) => createHmac("sha256", gizli()).update(s).digest("hex");
export const epostaOzeti = (eposta: string) => ozet(`dogrulama-eposta:${eposta.trim().toLowerCase()}`);
const kodOzeti = (amac: Amac, eOzet: string, kod: string) => ozet(`dogrulama-kod:${amac}:${eOzet}:${kod}`);

/** Kayıt formundaki kimlik bilgilerinin özeti: kod adımında aynı bilgilerle gelinmesi şart */
export const veriOzeti = (v: Record<string, unknown>) => ozet(`kayit-veri:${JSON.stringify(v)}`);

/** "mehmet.demir@gmail.com" → "me••••@gmail.com" */
export function maskele(eposta: string): string {
  const [ad, alan] = eposta.trim().toLowerCase().split("@");
  return `${ad.slice(0, Math.min(2, ad.length))}${"•".repeat(Math.max(3, Math.min(6, ad.length - 2)))}@${alan}`;
}

// ---- Bekleyen oturumun şifrelenmesi ----
type Belirtecler = { access_token: string; refresh_token: string };
const anahtar = () => createHash("sha256").update(`bekleyen-oturum:${gizli()}`).digest();
function sifrele(b: Belirtecler): string {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", anahtar(), iv);
  const govde = Buffer.concat([c.update(JSON.stringify(b), "utf8"), c.final()]);
  return [iv, c.getAuthTag(), govde].map((x) => x.toString("base64url")).join(".");
}
function coz(s: string): Belirtecler {
  const [iv, etiket, govde] = s.split(".").map((x) => Buffer.from(x, "base64url"));
  const d = createDecipheriv("aes-256-gcm", anahtar(), iv);
  d.setAuthTag(etiket);
  return JSON.parse(Buffer.concat([d.update(govde), d.final()]).toString("utf8"));
}

/** Süresi dolmuş kodları siler; yarım kalan girişlerin bekleyen oturumlarını kapatır */
export async function suresiDolanlariTemizle(): Promise<void> {
  const db = sql();
  const silinen = await db<{ oturum_id: string | null }[]>`
    delete from dogrulama_kodlari where son_gecerlilik < now() - interval '1 minute' returning oturum_id`;
  const oturumlar = silinen.map((s) => s.oturum_id).filter((x): x is string => Boolean(x));
  if (oturumlar.length) await db`delete from auth.sessions where id = any(${oturumlar}::uuid[])`.catch((e) => console.error("bekleyen oturum kapatma:", e));
}

type Satir = {
  kod_ozet: string; deneme: number; gecerli: boolean; bekleme: number; veri_ozet: string | null; kimlik_inceleme: boolean;
  kullanici_id: string | null; oturum_id: string | null; oturum_sifreli: string | null;
};
async function satirGetir(amac: Amac, eOzet: string): Promise<Satir | undefined> {
  const [r] = await sql()<Satir[]>`
    select kod_ozet, deneme, son_gecerlilik > now() as gecerli,
      greatest(0, ${YENI_KOD_BEKLEME_SN} - extract(epoch from now() - son_gonderim))::int as bekleme,
      veri_ozet, kimlik_inceleme, kullanici_id, oturum_id, oturum_sifreli
    from dogrulama_kodlari where amac = ${amac} and eposta_ozet = ${eOzet}`;
  return r;
}

function icerik(amac: Amac, kod: string) {
  if (amac === "sifre") return sablon({
    baslik: `Şifre sıfırlama kodun: ${kod}`,
    metin: `e-üni hesabına yeni şifre belirlemek için bu kodu şifre sıfırlama ekranına yaz:\n\n${kod}\n\nKod ${KOD_SURESI_DK} dakika geçerlidir. İsteği sen yapmadıysan bu e-postayı yok sayabilirsin; şifren değişmez.`,
  });
  return amac === "kayit"
    ? sablon({
        baslik: `Doğrulama kodun: ${kod}`,
        metin: `e-üni hesabını oluşturmak için bu kodu kayıt ekranına yaz:\n\n${kod}\n\nKod ${KOD_SURESI_DK} dakika geçerlidir. Kaydı sen başlatmadıysan bu e-postayı yok sayabilirsin; hesap oluşturulmaz.`,
      })
    : sablon({
        baslik: `Giriş kodun: ${kod}`,
        metin: `e-üni hesabına giriş yapmak için bu kodu giriş ekranına yaz:\n\n${kod}\n\nKod ${KOD_SURESI_DK} dakika geçerlidir. Giriş yapmaya çalışan sen değilsen şifren başkasının elinde olabilir: hemen Hesabım > Şifre bölümünden şifreni değiştir.`,
      });
}

/**
 * Kod üretir, kaydeder ve e-postayla gönderir.
 * Son gönderimin üzerinden 60 sn geçmediyse yeni kod gönderilmez (çift tıklama / tekrar gönderme koruması);
 * bu durumda kalan saniye döner. Girişte önceki yarım kalmış oturum kapatılır.
 */
export async function kodGonder(p: {
  amac: Amac; eposta: string; veriOzet?: string; kimlikInceleme?: boolean;
  kullaniciId?: string; oturum?: Belirtecler & { id: string | null };
}): Promise<{ bekleme: number }> {
  await suresiDolanlariTemizle().catch((e) => console.error("kod temizliği:", e));
  const db = sql();
  const eOzet = epostaOzeti(p.eposta);
  const onceki = await satirGetir(p.amac, eOzet);
  const ayniIstek = onceki?.gecerli && (p.amac === "kayit" ? onceki.veri_ozet === p.veriOzet : onceki.kullanici_id === p.kullaniciId);
  if (ayniIstek && onceki!.bekleme > 0) {
    // Aynı istek kısa süre önce gönderildi: yeni kod yok. Girişte bu denemenin açtığı fazladan oturum kapatılır.
    if (p.oturum?.id && p.oturum.id !== onceki!.oturum_id) await db`delete from auth.sessions where id = ${p.oturum.id}`.catch(() => undefined);
    return { bekleme: onceki!.bekleme };
  }
  if (onceki?.oturum_id && onceki.oturum_id !== p.oturum?.id) await db`delete from auth.sessions where id = ${onceki.oturum_id}`.catch(() => undefined);

  const kod = String(randomInt(0, 1_000_000)).padStart(6, "0");
  await db`
    insert into dogrulama_kodlari (amac, eposta_ozet, kod_ozet, deneme, son_gecerlilik, son_gonderim, veri_ozet, kimlik_inceleme, kullanici_id, oturum_id, oturum_sifreli)
    values (${p.amac}, ${eOzet}, ${kodOzeti(p.amac, eOzet, kod)}, 0, now() + ${KOD_SURESI_DK} * interval '1 minute', now(),
      ${p.veriOzet ?? null}, ${p.kimlikInceleme ?? false}, ${p.kullaniciId ?? null}, ${p.oturum?.id ?? null}, ${p.oturum ? sifrele(p.oturum) : null})
    on conflict (amac, eposta_ozet) do update set kod_ozet = excluded.kod_ozet, deneme = 0, son_gecerlilik = excluded.son_gecerlilik,
      son_gonderim = now(), veri_ozet = excluded.veri_ozet, kimlik_inceleme = excluded.kimlik_inceleme, kullanici_id = excluded.kullanici_id,
      oturum_id = excluded.oturum_id, oturum_sifreli = excluded.oturum_sifreli`;
  try {
    await epostaGonder({ kime: p.eposta.trim().toLowerCase(), konu: `e-üni ${{ kayit: "doğrulama", giris: "giriş", sifre: "şifre sıfırlama" }[p.amac]} kodun: ${kod}`, ...icerik(p.amac, kod) });
  } catch (e) {
    console.error("doğrulama e-postası:", e);
    await iptalEt(p.amac, p.eposta);
    throw new DogrulamaHatasi("Doğrulama kodu e-postası gönderilemedi. E-posta adresini kontrol edip biraz sonra tekrar dene.", 503);
  }
  return { bekleme: YENI_KOD_BEKLEME_SN };
}

/** Girişte "Kodu tekrar gönder": şifre yeniden istenmez, bekleyen oturum korunur ve süre uzar */
export async function girisKodunuYenile(eposta: string): Promise<{ bekleme: number }> {
  const r = await satirGetir("giris", epostaOzeti(eposta));
  if (!r || !r.gecerli || !r.oturum_sifreli || !r.kullanici_id) throw new DogrulamaHatasi("Giriş süresi doldu. E-posta ve şifrenle yeniden giriş yap.", 410);
  if (r.bekleme > 0) return { bekleme: r.bekleme };
  return kodGonder({ amac: "giris", eposta, kullaniciId: r.kullanici_id, oturum: { ...coz(r.oturum_sifreli), id: r.oturum_id } });
}

/**
 * Kodu kontrol eder. Doğruysa satır bilgisi döner (kayıt bilgileri / bekleyen oturum); satır silinmez,
 * işlem başarıyla bitince koduKullan çağrılır. Yanlışsa deneme hakkı düşer.
 */
export async function koduKontrolEt(amac: Amac, eposta: string, kod: string): Promise<{
  veriOzet: string | null; kimlikInceleme: boolean; kullaniciId: string | null; oturum: Belirtecler | null;
}> {
  const eOzet = epostaOzeti(eposta);
  const r = await satirGetir(amac, eOzet);
  const yeniden = amac === "kayit" ? "Yeni kod iste." : "E-posta ve şifrenle yeniden giriş yap.";
  if (!r || !r.gecerli) throw new DogrulamaHatasi(`Kodun süresi doldu. ${yeniden}`, 410);
  // Hak, karşılaştırmadan önce tek sorguda düşer: aynı anda gönderilen denemeler sınırı aşamaz
  const [hak] = await sql()<{ deneme: number }[]>`
    update dogrulama_kodlari set deneme = deneme + 1 where amac = ${amac} and eposta_ozet = ${eOzet} and deneme < ${EN_FAZLA_DENEME} returning deneme`;
  if (!hak) {
    await iptalEt(amac, eposta);
    throw new DogrulamaHatasi(`Çok fazla hatalı deneme. ${yeniden}`, 429);
  }
  const beklenen = Buffer.from(r.kod_ozet), gelen = Buffer.from(kodOzeti(amac, eOzet, kod.trim()));
  if (beklenen.length !== gelen.length || !timingSafeEqual(beklenen, gelen)) {
    const kalan = EN_FAZLA_DENEME - hak.deneme;
    if (kalan <= 0) await iptalEt(amac, eposta);
    throw new DogrulamaHatasi(kalan > 0 ? `Kod hatalı. ${kalan} deneme hakkın kaldı.` : `Kod 5 kez hatalı girildi. ${yeniden}`, kalan > 0 ? 400 : 429);
  }
  return {
    veriOzet: r.veri_ozet, kimlikInceleme: r.kimlik_inceleme, kullaniciId: r.kullanici_id,
    oturum: r.oturum_sifreli ? coz(r.oturum_sifreli) : null,
  };
}

/** Başarılı işlemden sonra kodu siler (bekleyen oturum artık tarayıcıda olduğu için kapatılmaz) */
export async function koduKullan(amac: Amac, eposta: string): Promise<void> {
  await sql()`delete from dogrulama_kodlari where amac = ${amac} and eposta_ozet = ${epostaOzeti(eposta)}`;
}

/** Kodu ve (girişte) bekleyen oturumu iptal eder */
export async function iptalEt(amac: Amac, eposta: string): Promise<void> {
  const db = sql();
  const [r] = await db<{ oturum_id: string | null }[]>`
    delete from dogrulama_kodlari where amac = ${amac} and eposta_ozet = ${epostaOzeti(eposta)} returning oturum_id`;
  if (r?.oturum_id) await db`delete from auth.sessions where id = ${r.oturum_id}`.catch(() => undefined);
}

/** Hesabım'daki açık oturumlar listesinde, kodu henüz girilmemiş girişler gösterilmez */
export async function bekleyenOturumlar(kullaniciId: string): Promise<Set<string>> {
  const r = await sql()<{ oturum_id: string }[]>`
    select oturum_id from dogrulama_kodlari where kullanici_id = ${kullaniciId} and oturum_id is not null`.catch(() => []);
  return new Set(r.map((x) => x.oturum_id));
}
