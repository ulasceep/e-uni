import { NextResponse } from "next/server";
import { davetBagla } from "@/lib/davet";
import { z } from "zod";
import { sql } from "@/lib/db";
import { bolumGetir } from "@/lib/depo";
import { belirtectenOturum, oturumOnayla } from "@/lib/oturumlar";
import { enFazlaSinif } from "@/lib/sinif";
import { digerBolumMu, istekKaydet, ozelAdGecerliMi, universiteSorunu } from "@/lib/katalogIstek";
import { COK_DENEME, hizSinirlari, istemciIp } from "@/lib/hizSiniri";
import { supabaseSunucu } from "@/lib/supabase/sunucu";
import { DogrulamaHatasi, ikiAdimAcikMi, kodGonder, koduKontrolEt, koduKullan, maskele, veriOzeti } from "@/lib/dogrulamaKodu";

const isim = z.string().trim().min(2).max(60).regex(/^[\p{L}][\p{L} '.-]*$/u, "Geçersiz karakter");

/** Kayıt yalnızca ad, okul ve e-posta ister; T.C. Kimlik doğrulaması üyelik satın alınırken yapılır (api/odeme/baslat) */
const Kayit = z.object({
  ad: isim,
  soyad: isim,
  eposta: z.string().trim().toLowerCase().email().max(254),
  sifre: z.string().min(8).max(72),
  universite: z.string().trim().min(2).max(120),
  bolumId: z.string().min(1),
  sinif: z.number().int().min(1).max(6),
  kvkk: z.literal(true),
  // Akademisyen hesabı (Üye ol › Akademisyenim): girişte hoca paneline gider
  tur: z.enum(["ogrenci", "hoca"]).default("ogrenci"),
  // "Listede yok" seçenekleri: öğrenci adını kendisi yazar, yönetici kataloğa ekler
  universiteOzel: z.boolean().default(false),
  // Ticari elektronik ileti (duyuru/kampanya e-postası) onayı; isteğe bağlı
  epostaIzni: z.boolean().default(false),
  // Kayıt kaynağı (reklam / elçi bağlantısı); yalnızca istatistik için
  kaynak: z.object({
    kaynak: z.string().max(100).optional(), ortam: z.string().max(100).optional(), kampanya: z.string().max(100).optional(),
    ref: z.string().max(100).optional(), davet: z.string().max(20).optional(), yonlendiren: z.string().max(100).optional(), giris: z.string().max(100).optional(),
  }).optional(),
  bolumOzelAd: z.string().trim().max(120).optional(),
  // 2. adım: e-postaya gelen 6 haneli kod (e-posta doğrulaması açıkken zorunlu)
  kod: z.string().trim().regex(/^\d{6}$/).optional(),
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
  const sonuc = Kayit.safeParse(await req.json().catch(() => null));
  // Toplu sahte hesap açmaya karşı: kod isteyen istekler sınırlı.
  // Kod onayı ayrı sayılır (kod en fazla 5 kez denenebilir); böylece aynı kampüs ağındaki öğrenciler birbirini engellemez.
  const kodOnayi = Boolean(sonuc.success && sonuc.data.kod);
  if (!(await hizSinirlari([kodOnayi ? ["kayit-kod-ip", istemciIp(req), 200, 900] : ["kayit-ip", istemciIp(req), 200, 3600]]))) return hata(COK_DENEME, 429);
  if (!sonuc.success) {
    const alan = sonuc.error.issues[0]?.path[0];
    const mesajlar: Record<string, string> = {
      ad: "Adını kontrol et.", soyad: "Soyadını kontrol et.", eposta: "Geçerli bir e-posta gir.",
      sifre: "Şifre en az 8 karakter olmalı.", universite: "Üniversiteni yaz.", bolumId: "Bölümünü seç.", sinif: "Sınıfını seç.",
      kvkk: "Devam etmek için KVKK aydınlatma metnini okuduğunu işaretle.",
    };
    return hata(mesajlar[String(alan)] ?? "Formu kontrol et.");
  }
  const v = sonuc.data;
  const bolum = await bolumGetir(v.bolumId);
  if (!bolum) return hata("Bölümünü listeden seç.");
  const uniSorun = universiteSorunu(v.universite, v.universiteOzel);
  if (uniSorun) return hata(uniSorun);
  const ozelBolum = digerBolumMu(v.bolumId);
  if (ozelBolum && (!v.bolumOzelAd || v.bolumOzelAd.length < 3 || !ozelAdGecerliMi(v.bolumOzelAd))) return hata("Bölümünün tam adını yaz.");
  if (v.sinif > enFazlaSinif(ozelBolum ? { ad: v.bolumOzelAd ?? "", duzey: bolum.duzey } : bolum)) {
    return hata(bolum.duzey === "onlisans" ? "Önlisans programlarında sınıf 1 veya 2 olabilir." : "Sınıfını kontrol et.");
  }

  const db = sql();
  const [epostaVar] = await db`select 1 from auth.users where lower(email) = ${v.eposta}`;
  if (epostaVar) return hata("Bu e-posta ile zaten bir hesap var. Giriş yapmayı dene.", 409);

  // E-posta doğrulaması: form önce koda gider; hesap ancak kod doğru girilince açılır.
  // E-posta kodu zorunlu: e-posta servisi (Resend) kurulmadıysa kod gönderilemez, giriş/kayıt yapılmaz (kod atlanmaz)
  // EPOSTA_KODU_GECICI_KAPALI=1: e-posta servisi kurulana kadar kodsuz giriş/kayıt (yalnızca Vercel'den bilerek açılır)
  const geciciKapali = process.env.EPOSTA_KODU_GECICI_KAPALI === "1";
  if (!ikiAdimAcikMi() && !geciciKapali) return hata("E-posta doğrulama servisi şu an kullanılamıyor. Biraz sonra tekrar dene.", 503);
  const ikiAdim = ikiAdimAcikMi() && !geciciKapali;
  const formOzeti = veriOzeti({ ad: v.ad, soyad: v.soyad, eposta: v.eposta, universite: v.universite, bolumId: v.bolumId });
  if (ikiAdim && v.kod) {
    try {
      const k = await koduKontrolEt("kayit", v.eposta, v.kod);
      if (k.veriOzet !== formOzeti) return hata("Bilgilerin kod istendikten sonra değişmiş. Yeni kod iste.", 409);
    } catch (e) {
      if (e instanceof DogrulamaHatasi) return hata(e.message, e.durum);
      throw e;
    }
  }

  if (ikiAdim && !v.kod) {
    if (!(await hizSinirlari([["kod-eposta", v.eposta, 6, 900], ["kod-ip", istemciIp(req), 200, 900]]))) return hata(COK_DENEME, 429);
    try {
      const { bekleme } = await kodGonder({ amac: "kayit", eposta: v.eposta, veriOzet: formOzeti, kimlikInceleme: false });
      return NextResponse.json({ durum: "kod", eposta: maskele(v.eposta), bekleme });
    } catch (e) {
      if (e instanceof DogrulamaHatasi) return hata(e.message, e.durum);
      throw e;
    }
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
      insert into profiller (id, ad, soyad, universite, bolum_id, sinif, kvkk_onay)
      values (${kullaniciId}, ${v.ad}, ${v.soyad}, ${v.universite}, ${v.bolumId}, ${v.sinif}, now())`;
    // Listede olmayan üniversite / bölüm yöneticinin listesine düşer; kayıt bekletilmez.
    // (Güncelleme SQL'i henüz kurulmamışsa kayıt yine de tamamlanır.)
    if (v.tur === "hoca") await db`update profiller set hesap_turu = 'hoca' where id = ${kullaniciId}`.catch((e) => console.error("hesap_turu:", e));
    if (v.epostaIzni) await db`update profiller set eposta_izni = now() where id = ${kullaniciId}`.catch((e) => console.error("eposta izni:", e));
    if (v.kaynak && Object.keys(v.kaynak).length) await db`update profiller set kaynak = ${db.json(v.kaynak)} where id = ${kullaniciId}`.catch((e) => console.error("kaynak:", e));
    if (v.kaynak?.davet) await davetBagla(kullaniciId, v.kaynak.davet).catch((e) => console.error("davet:", e));
    if (ozelBolum) await db`update profiller set bolum_ozel_ad = ${v.bolumOzelAd!} where id = ${kullaniciId}`.catch((e) => console.error("bolum_ozel_ad:", e));
    if (v.universiteOzel && universiteSorunu(v.universite, false)) await istekKaydet(db, kullaniciId, { tur: "universite", ad: v.universite }).catch((e) => console.error("katalog isteği:", e));
    if (ozelBolum) await istekKaydet(db, kullaniciId, { tur: "bolum", ad: v.bolumOzelAd!, duzey: bolum.duzey, universite: v.universite }).catch((e) => console.error("katalog isteği:", e));
  } catch (e) {
    // Profil oluşturulamadıysa yarım kalan hesabı sil
    await db`delete from auth.users where id = ${kullaniciId}`.catch(() => undefined);
    await supabase.auth.signOut().catch(() => undefined);
    console.error("Profil oluşturma hatası:", e);
    return hata("Kayıt şu an tamamlanamadı, tekrar dene.", 500);
  }

  let oturum = data.session;
  if (ikiAdim) {
    await koduKullan("kayit", v.eposta).catch(() => undefined);
    // E-posta adresi kodla doğrulandı: Supabase'in ayrıca onay bağlantısı beklemesine gerek yok
    if (!oturum) {
      try {
        await db`update auth.users set email_confirmed_at = coalesce(email_confirmed_at, now()) where id = ${kullaniciId}`;
        const g = await supabase.auth.signInWithPassword({ email: v.eposta, password: v.sifre });
        oturum = g.data.session;
      } catch (e) {
        console.error("kayıt sonrası giriş:", e);
      }
    }
  }
  if (oturum) await oturumOnayla(kullaniciId, belirtectenOturum(oturum.access_token), req.headers.get("user-agent")).catch((e) => console.error("oturum onayı:", e));
  return NextResponse.json({ durum: oturum ? "giris" : "eposta" });
}
