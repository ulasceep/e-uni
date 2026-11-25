import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { bolumGetir } from "@/lib/depo";
import { belirtectenOturum, cihazKaydet } from "@/lib/oturumlar";
import { enFazlaSinif } from "@/lib/sinif";
import { digerBolumMu, istekKaydet, ozelAdGecerliMi, universiteSorunu } from "@/lib/katalogIstek";
import { COK_DENEME, hizSinirlari, istemciIp } from "@/lib/hizSiniri";
import { supabaseSunucu } from "@/lib/supabase/sunucu";
import { NviHatasi, NviServisUyumsuz, nviAtlaniyorMu, nviDogrula, nviYabanciDogrula, tcGecerliMi, tcOzet, yabanciKimlikGecerliMi } from "@/lib/tc";

const yil = new Date().getFullYear();
const isim = z.string().trim().min(2).max(60).regex(/^[\p{L}][\p{L} '.-]*$/u, "Geçersiz karakter");

const Kayit = z.object({
  tc: z.string().trim(),
  ad: isim,
  soyad: isim,
  dogumYili: z.number().int().min(yil - 80).max(yil - 15),
  eposta: z.string().trim().toLowerCase().email().max(254),
  sifre: z.string().min(8).max(72),
  universite: z.string().trim().min(2).max(120),
  bolumId: z.string().min(1),
  sinif: z.number().int().min(1).max(6),
  kvkk: z.literal(true),
  // "Listede yok" seçenekleri: öğrenci adını kendisi yazar, yönetici kataloğa ekler
  universiteOzel: z.boolean().default(false),
  // Yabancı uyruklu: yabancı kimlik no (99…) + tam doğum tarihi
  yabanci: z.boolean().default(false),
  // Ticari elektronik ileti (duyuru/kampanya e-postası) onayı; isteğe bağlı
  epostaIzni: z.boolean().default(false),
  // Kayıt kaynağı (reklam / elçi bağlantısı); yalnızca istatistik için
  kaynak: z.object({
    kaynak: z.string().max(100).optional(), ortam: z.string().max(100).optional(), kampanya: z.string().max(100).optional(),
    ref: z.string().max(100).optional(), yonlendiren: z.string().max(100).optional(), giris: z.string().max(100).optional(),
  }).optional(),
  dogumGun: z.number().int().min(1).max(31).optional(),
  dogumAy: z.number().int().min(1).max(12).optional(),
  bolumOzelAd: z.string().trim().max(120).optional(),
});

const hata = (mesaj: string, status = 400) => NextResponse.json({ hata: mesaj }, { status });

export async function POST(req: Request) {
  try {
    return await kayitIsle(req);
  } catch (e) {
    // Beklenmeyen hata (çoğunlukla eksik/yanlış sunucu ayarı): düz hata sayfası yerine okunur bir mesaj dön
    console.error("Kayıt hatası:", e);
    return hata("Sunucu ayarlarında bir sorun var, kayıt tamamlanamadı. (Yönetici: /api/durum sayfasına bakın.)", 500);
  }
}

async function kayitIsle(req: Request) {
  // Toplu sahte hesap açmaya ve T.C. numarası taramaya karşı
  if (!(await hizSinirlari([["kayit-ip", istemciIp(req), 10, 3600]]))) return hata(COK_DENEME, 429);
  const sonuc = Kayit.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) {
    const alan = sonuc.error.issues[0]?.path[0];
    const mesajlar: Record<string, string> = {
      ad: "Adını kontrol et.", soyad: "Soyadını kontrol et.", dogumYili: "Doğum yılını kontrol et.", eposta: "Geçerli bir e-posta gir.",
      sifre: "Şifre en az 8 karakter olmalı.", universite: "Üniversiteni yaz.", bolumId: "Bölümünü seç.", sinif: "Sınıfını seç.",
      kvkk: "Devam etmek için KVKK aydınlatma metnini onaylamalısın.",
    };
    return hata(mesajlar[String(alan)] ?? "Formu kontrol et.");
  }
  const v = sonuc.data;
  if (v.yabanci) {
    if (!yabanciKimlikGecerliMi(v.tc)) return hata("Yabancı kimlik numarası 99 ile başlayan 11 haneli bir numara olmalı.");
    if (!v.dogumGun || !v.dogumAy) return hata("Doğum gününü ve ayını seç.");
    const t = new Date(Date.UTC(v.dogumYili, v.dogumAy - 1, v.dogumGun));
    if (t.getUTCDate() !== v.dogumGun) return hata("Doğum tarihini kontrol et.");
  } else if (!tcGecerliMi(v.tc)) return hata("Geçersiz T.C. Kimlik Numarası.");
  const bolum = await bolumGetir(v.bolumId);
  if (!bolum) return hata("Bölümünü listeden seç.");
  const uniSorun = universiteSorunu(v.universite, v.universiteOzel);
  if (uniSorun) return hata(uniSorun);
  const ozelBolum = digerBolumMu(v.bolumId);
  if (ozelBolum && (!v.bolumOzelAd || v.bolumOzelAd.length < 3 || !ozelAdGecerliMi(v.bolumOzelAd))) return hata("Bölümünün tam adını yaz.");
  if (v.sinif > enFazlaSinif(ozelBolum ? { ad: v.bolumOzelAd ?? "", duzey: bolum.duzey } : bolum)) {
    return hata(bolum.duzey === "onlisans" ? "Önlisans programlarında sınıf 1 veya 2 olabilir." : "Sınıfını kontrol et.");
  }

  const ozet = tcOzet(v.tc);
  const db = sql();
  const [var_] = await db`select 1 from profiller where tc_ozet = ${ozet}`;
  if (var_) return hata(`Bu ${v.yabanci ? "kimlik numarası" : "T.C. Kimlik Numarası"} ile zaten bir hesap var. Giriş yapmayı dene.`, 409);

  // Yabancı kimlik servisi beklenmedik yanıt verirse kayıt engellenmez, yönetici kontrolüne düşer
  let kimlikInceleme = false;
  if (!nviAtlaniyorMu()) try {
    const dogru = v.yabanci
      ? await nviYabanciDogrula({ kimlikNo: v.tc, ad: v.ad, soyad: v.soyad, gun: v.dogumGun!, ay: v.dogumAy!, yil: v.dogumYili })
      : await nviDogrula({ tc: v.tc, ad: v.ad, soyad: v.soyad, dogumYili: v.dogumYili });
    if (!dogru) {
      return hata(v.yabanci
        ? "Kimlik bilgileri doğrulanamadı. Ad, soyad (kimlik kartındaki gibi), doğum tarihi ve yabancı kimlik numarasını kontrol et."
        : "Kimlik bilgileri doğrulanamadı. Ad, soyad (kimlikteki gibi), doğum yılı ve TC numarasını kontrol et.");
    }
  } catch (e) {
    if (e instanceof NviServisUyumsuz) { console.error(e.message); kimlikInceleme = true; }
    else if (e instanceof NviHatasi) return hata(e.message, 503);
    else throw e;
  }

  const supabase = await supabaseSunucu();
  const origin = new URL(req.url).origin;
  const { data, error } = await supabase.auth.signUp({
    email: v.eposta,
    password: v.sifre,
    options: { emailRedirectTo: `${origin}/auth/callback?sonra=/uyelik` },
  });
  if (error) {
    if (error.code === "user_already_exists" || error.code === "email_exists") return hata("Bu e-posta ile zaten bir hesap var.", 409);
    if (error.code === "weak_password") return hata("Şifre çok zayıf, daha güçlü bir şifre seç.");
    if (error.status === 429) return hata("Çok fazla deneme yapıldı, biraz sonra tekrar dene.", 429);
    console.error("signUp hatası:", error);
    return hata("Kayıt şu an tamamlanamadı, tekrar dene.", 500);
  }
  // E-posta onayı açıkken kayıtlı e-postayla tekrar kayıt "kimliksiz" kullanıcı döner
  if (!data.user || data.user.identities?.length === 0) return hata("Bu e-posta ile zaten bir hesap var.", 409);

  const kullaniciId = data.user.id;
  try {
    await db`
      insert into profiller (id, ad, soyad, tc_ozet, dogum_yili, universite, bolum_id, sinif, kvkk_onay)
      values (${kullaniciId}, ${v.ad}, ${v.soyad}, ${ozet}, ${v.dogumYili}, ${v.universite}, ${v.bolumId}, ${v.sinif}, now())`;
    // Listede olmayan üniversite / bölüm yöneticinin listesine düşer; kayıt bekletilmez.
    // (Güncelleme SQL'i henüz kurulmamışsa kayıt yine de tamamlanır.)
    if (v.epostaIzni) await db`update profiller set eposta_izni = now() where id = ${kullaniciId}`.catch((e) => console.error("eposta izni:", e));
    if (v.kaynak && Object.keys(v.kaynak).length) await db`update profiller set kaynak = ${db.json(v.kaynak)} where id = ${kullaniciId}`.catch((e) => console.error("kaynak:", e));
    if (v.yabanci) await db`update profiller set yabanci = true, kimlik_inceleme = ${kimlikInceleme} where id = ${kullaniciId}`.catch((e) => console.error("yabanci:", e));
    if (ozelBolum) await db`update profiller set bolum_ozel_ad = ${v.bolumOzelAd!} where id = ${kullaniciId}`.catch((e) => console.error("bolum_ozel_ad:", e));
    if (v.universiteOzel && universiteSorunu(v.universite, false)) await istekKaydet(db, kullaniciId, { tur: "universite", ad: v.universite }).catch((e) => console.error("katalog isteği:", e));
    if (ozelBolum) await istekKaydet(db, kullaniciId, { tur: "bolum", ad: v.bolumOzelAd!, duzey: bolum.duzey, universite: v.universite }).catch((e) => console.error("katalog isteği:", e));
  } catch (e) {
    // Profil oluşturulamadıysa yarım kalan hesabı sil (örn. aynı TC ile eşzamanlı kayıt)
    await db`delete from auth.users where id = ${kullaniciId}`.catch(() => undefined);
    await supabase.auth.signOut().catch(() => undefined);
    if ((e as { code?: string }).code === "23505") return hata("Bu T.C. Kimlik Numarası ile zaten bir hesap var.", 409);
    console.error("Profil oluşturma hatası:", e);
    return hata("Kayıt şu an tamamlanamadı, tekrar dene.", 500);
  }

  if (data.session) await cihazKaydet(kullaniciId, belirtectenOturum(data.session.access_token), req.headers.get("user-agent")).catch(() => undefined);
  return NextResponse.json({ durum: data.session ? "giris" : "eposta" });
}
