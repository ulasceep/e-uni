"use client";

import Link from "next/link";
import Ikon from "@/components/Ikon";
import { useMemo, useState } from "react";
import { Uyari } from "@/components/FormKutusu";
import KodAdimi from "@/components/KodAdimi";
import AramaliSecim from "@/components/AramaliSecim";
import { kaynakAl } from "@/lib/kaynakIstemci";
import { enFazlaSinif } from "@/lib/sinif";
import SifreAlani from "@/components/SifreAlani";



type BolumSecenegi = { id: string; ad: string; duzey: "lisans" | "onlisans"; hazir: boolean };
const GRUP_AD = { turkiye: "", kktc: "KKTC", yurtdisi: "Yurt dışı" } as const;

/** tur "hoca": akademisyen hesabı (sınıf sorulmaz, kayıttan sonra hoca başvurusuna gider) */
export default function KayitFormu({ bolumler, universiteler, tur = "ogrenci" }: {
  bolumler: BolumSecenegi[]; universiteler: { ad: string; grup: "turkiye" | "kktc" | "yurtdisi" }[]; tur?: "ogrenci" | "hoca";
}) {
  const hoca = tur === "hoca";
  const [f, setF] = useState({ ad: "", soyad: "", eposta: "", sifre: "", sifre2: "", universite: "", bolumId: "", sinif: "", kvkk: false, epostaIzni: false });
  const [hata, setHata] = useState("");
  const [bekle, setBekle] = useState(false);
  const [epostaGonderildi, setEpostaGonderildi] = useState(false);
  // E-posta doğrulaması: form gönderilince koda geçilir, hesap kod doğru girilince açılır
  const [kodAdimi, setKodAdimi] = useState<null | { maskeli: string; bekleme: number }>(null);
  // "Listede yok" seçenekleri: kimse kayıt dışında kalmasın
  const [uniOzel, setUniOzel] = useState(false);
  const [bolumOzel, setBolumOzel] = useState<null | { ad: string; duzey: "lisans" | "onlisans" }>(null);
  const uniListedeYok = () => { setUniOzel(true); setF((x) => ({ ...x, universite: "" })); };
  const bolumListedeYok = () => { setBolumOzel({ ad: "", duzey: "lisans" }); setF((x) => ({ ...x, bolumId: "", sinif: "" })); };
  const seciliBolum = bolumOzel ? { ad: bolumOzel.ad, duzey: bolumOzel.duzey, hazir: false } : bolumler.find((b) => b.id === f.bolumId);
  const universiteSecenekleri = useMemo(
    () => [...universiteler].sort((a, b) => a.ad.localeCompare(b.ad, "tr")).map((u) => ({ deger: u.ad, ad: u.ad, etiket: GRUP_AD[u.grup] || undefined })),
    [universiteler],
  );
  const bolumSecenekleri = useMemo(
    () => [...bolumler].sort((a, b) => Number(b.hazir) - Number(a.hazir) || a.ad.localeCompare(b.ad, "tr") || a.duzey.localeCompare(b.duzey))
      .map((b) => ({ deger: b.id, ad: b.ad, etiket: `${b.duzey === "onlisans" ? "Önlisans · 2 yıl" : "Lisans"}${b.hazir ? " · ✓ dersler hazır" : ""}` })),
    [bolumler],
  );
  const d = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value });

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setHata("");
    if (f.sifre !== f.sifre2) return setHata("Şifreler eşleşmiyor.");
    if (!f.universite.trim()) return setHata(uniOzel ? "Üniversitenin adını yaz." : "Üniversiteni listeden seç.");
    if (bolumOzel ? bolumOzel.ad.trim().length < 3 : !f.bolumId) return setHata(bolumOzel ? "Bölümünün adını yaz." : "Bölümünü listeden seç.");
    if (!f.kvkk) return setHata("Devam etmek için KVKK aydınlatma metnini onaylamalısın.");
    setBekle(true);
    const { r, j } = await kayitIstegi();
    setBekle(false);
    if (!r.ok) return setHata(j.hata ?? "Kayıt yapılamadı.");
    sonuc(j);
  }

  /** Aynı form bilgileri hem kod istemek (kod yok) hem hesabı açmak (kodla) için gönderilir */
  async function kayitIstegi(kod?: string) {
    const r = await fetch("/api/kayit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ad: f.ad, soyad: f.soyad, eposta: f.eposta, sifre: f.sifre,
        kaynak: kaynakAl() ?? undefined, epostaIzni: f.epostaIzni,
        universite: f.universite.trim(), universiteOzel: uniOzel, sinif: hoca ? 1 : Number(f.sinif), kvkk: f.kvkk, tur: hoca ? "hoca" : "ogrenci",
        bolumId: bolumOzel ? `diger-${bolumOzel.duzey}` : f.bolumId, bolumOzelAd: bolumOzel?.ad.trim(),
        ...(kod ? { kod } : {}),
      }),
    });
    const j = await r.json().catch(() => ({ hata: "Sunucu yanıtı okunamadı." }));
    return { r, j };
  }

  function sonuc(j: { durum?: string; eposta?: string; bekleme?: number }) {
    if (j.durum === "kod") setKodAdimi({ maskeli: j.eposta ?? f.eposta, bekleme: j.bekleme ?? 60 });
    else if (j.durum === "giris") window.location.assign(hoca ? "/hoca" : "/panel");
    else setEpostaGonderildi(true);
  }

  if (kodAdimi) {
    return (
      <KodAdimi
        amac="kayit" eposta={kodAdimi.maskeli} ilkBekleme={kodAdimi.bekleme}
        dogrula={async (kod) => {
          const { r, j } = await kayitIstegi(kod);
          if (r.ok) { sonuc(j); return null; }
          if (r.status === 410 || r.status === 429 || r.status === 409) { setKodAdimi(null); setHata(j.hata ?? "Yeni kod iste."); return null; }
          return j.hata ?? "Kod doğrulanamadı.";
        }}
        yenidenGonder={async () => {
          const { r, j } = await kayitIstegi();
          return r.ok ? { bekleme: j.bekleme } : { hata: j.hata ?? "Kod gönderilemedi." };
        }}
        geri={() => { setKodAdimi(null); setHata(""); }}
      />
    );
  }

  if (epostaGonderildi) {
    return (
      <div className="space-y-4 text-center">
        <Ikon ad="posta" boyut={40} className="mx-auto text-mavi-600" />
        <p className="text-lg font-bold">Neredeyse bitti</p>
        <p className="text-slate-600"><b>{f.eposta}</b> adresine bir doğrulama bağlantısı gönderdik. Bağlantıya tıklayınca hesabın açılacak.</p>
        <Link href="/giris" className="btn-cerceve">Giriş sayfasına git</Link>
      </div>
    );
  }

  return (
    <form onSubmit={gonder} className="grid gap-4 sm:grid-cols-2">
      <p className="text-xs font-bold text-mavi-600 sm:col-span-2">Kişisel bilgiler</p>
      <label className="block text-sm font-bold">Ad
        <input autoComplete="given-name" required value={f.ad} onChange={d("ad")} className="giris-alani mt-1" />
      </label>
      <label className="block text-sm font-bold">Soyad
        <input autoComplete="family-name" required value={f.soyad} onChange={d("soyad")} className="giris-alani mt-1" />
      </label>

      <p className="mt-2 text-xs font-bold text-mavi-600 sm:col-span-2">{hoca ? "Kurum bilgileri" : "Okul bilgileri"}</p>
      <div className="sm:col-span-2">
        {uniOzel ? (
          <label className="block text-sm font-bold">Üniversite <span className="font-normal text-slate-500">(tam adıyla yaz)</span>
            <input required minLength={5} maxLength={120} value={f.universite} onChange={d("universite")} placeholder="ör. … Üniversitesi" className="giris-alani mt-1" />
          </label>
        ) : (
          <AramaliSecim
            etiket={hoca ? "Görev yaptığın üniversite" : "Üniversite"}
            zorunlu
            deger={f.universite}
            degistir={(v) => setF({ ...f, universite: v })}
            yerTutucu="Üniversiteni yaz (ör. Yıldız Teknik, ODTÜ)"
            secenekler={universiteSecenekleri}
            bosMesaj="Bulunamadı. Adın bir kısmını ya da kısaltmasını yazmayı dene."
            etiketYani={<button type="button" onClick={uniListedeYok} className="text-xs font-bold text-mavi-600 hover:underline">Üniversitem listede yok</button>}
            bosEylem={{ ad: "Üniversitem listede yok, adını yazacağım", tikla: uniListedeYok }}
          />
        )}
        {uniOzel && (
          <button type="button" onClick={() => { setUniOzel(false); setF({ ...f, universite: "" }); }} className="mt-1.5 text-xs font-bold text-mavi-600 hover:underline">← Listeden seç</button>
        )}
        {uniOzel && <p className="mt-1 text-xs text-slate-500">Yazdığın ad ekibimize iletilir ve listeye eklenir. Kaydın beklemeden açılır.</p>}
      </div>
      <div className="sm:col-span-2">
        {bolumOzel ? (
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <label className="block text-sm font-bold">Bölüm / program <span className="font-normal text-slate-500">(tam adıyla yaz)</span>
              <input required minLength={3} maxLength={120} value={bolumOzel.ad} onChange={(e) => setBolumOzel({ ...bolumOzel, ad: e.target.value })} placeholder="ör. … Mühendisliği" className="giris-alani mt-1" />
            </label>
            <label className="block text-sm font-bold">Süre
              <select value={bolumOzel.duzey} onChange={(e) => { setBolumOzel({ ...bolumOzel, duzey: e.target.value as "lisans" | "onlisans" }); setF({ ...f, sinif: "" }); }} className="giris-alani mt-1">
                <option value="lisans">Lisans (4+ yıl)</option>
                <option value="onlisans">Önlisans (2 yıl)</option>
              </select>
            </label>
          </div>
        ) : (
        <AramaliSecim
          etiket={hoca ? "Ders vereceğin bölüm" : "Bölüm / program"}
          zorunlu
          deger={f.bolumId}
          degistir={(v) => setF({ ...f, bolumId: v, sinif: "" })}
          yerTutucu="Bölümünü yaz (ör. bilgisayar, hemşirelik, muhasebe)"
          secenekler={bolumSecenekleri}
          bosMesaj="Bulunamadı. Bölüm adının bir kısmını yazmayı dene."
          etiketYani={<button type="button" onClick={bolumListedeYok} className="text-xs font-bold text-mavi-600 hover:underline">Bölümüm listede yok</button>}
          bosEylem={{ ad: "Bölümüm listede yok, adını yazacağım", tikla: bolumListedeYok }}
        />
        )}
        {bolumOzel && (
          <button type="button" onClick={() => { setBolumOzel(null); setF({ ...f, bolumId: "", sinif: "" }); }} className="mt-1.5 text-xs font-bold text-mavi-600 hover:underline">← Listeden seç</button>
        )}
        {!hoca && seciliBolum && !seciliBolum.hazir && (
          <p className="mt-2 rounded-2xl bg-mavi-50 px-4 py-2.5 text-xs text-mavi-700">ℹ Bu bölümün ders içerikleri hazırlanıyor. Kayıt olabilirsin; içerikler eklendikçe hesabında görünecek.</p>
        )}
      </div>
      {hoca ? (<>
        <p className="rounded-2xl bg-mavi-50 px-4 py-2.5 text-xs text-mavi-700 sm:col-span-2">Hesabın açılınca seni hoca başvuru formuna götüreceğiz. Unvanını ve YÖK Akademik profilini orada gireceksin; ekibimiz onaylayınca canlı ders açabilirsin.</p>
        <p className="rounded-2xl bg-limon px-4 py-2.5 text-xs text-limon-koyu sm:col-span-2"><Ikon ad="uyari" boyut={14} className="mr-1 align-[-2px]" />Üniversite ve bölüm seçimi <b>sadece bir kez</b> yapılır ve sonradan değiştirilemez. Canlı derslerini bu bölümün öğrencilerine açarsın.</p>
      </>) : (<>
      <label className="block text-sm font-bold">Sınıf
        <select required value={f.sinif} onChange={d("sinif")} className="giris-alani mt-1">
          <option value="">Seç…</option>
          {Array.from({ length: enFazlaSinif(seciliBolum) }, (_, i) => i + 1).map((s) => <option key={s} value={s}>{s}. sınıf</option>)}
        </select>
      </label>
      <div />
      <p className="rounded-2xl bg-limon px-4 py-2.5 text-xs text-limon-koyu sm:col-span-2"><Ikon ad="uyari" boyut={14} className="mr-1 align-[-2px]" />Üniversite ve bölüm seçimi <b>sadece bir kez</b> yapılır ve sonradan değiştirilemez. Kampüs&apos;te kendi üniversitenin öğrencileriyle buluşursun; dersler bu bölümün listesinden seçilir.</p>
      </>)}

      <p className="mt-2 text-xs font-bold text-mavi-600 sm:col-span-2">Hesap bilgileri</p>
      <label className="block text-sm font-bold sm:col-span-2">E-posta
        <input type="email" spellCheck={false} autoCapitalize="none" autoComplete="email" required value={f.eposta} onChange={d("eposta")} className="giris-alani mt-1" />
      </label>
      <label className="block text-sm font-bold">Şifre <span className="font-normal text-slate-500">(en az 8 karakter)</span>
        <SifreAlani autoComplete="new-password" minLength={8} required value={f.sifre} onChange={d("sifre")} className="mt-1" />
      </label>
      <label className="block text-sm font-bold">Şifre (tekrar)
        <SifreAlani autoComplete="new-password" minLength={8} required value={f.sifre2} onChange={d("sifre2")} className="mt-1" />
      </label>

      <label className="flex items-start gap-3 text-sm sm:col-span-2">
        <input type="checkbox" checked={f.kvkk} onChange={d("kvkk")} className="mt-1 h-4 w-4 accent-mavi-500" />
        <span><Link href="/kvkk" target="_blank" className="font-bold text-mavi-600 underline">KVKK Aydınlatma Metni</Link>&apos;ni okudum, kabul ediyorum.</span>
      </label>

      <label className="flex items-start gap-3 text-sm text-slate-600 sm:col-span-2">
        <input type="checkbox" checked={f.epostaIzni} onChange={d("epostaIzni")} className="mt-1 h-4 w-4 accent-mavi-500" />
        <span>Kampanya, indirim ve yeni içerik duyurularını e-posta ile almak istiyorum. <span className="text-slate-400">(İsteğe bağlı, istediğin zaman Hesabım&apos;dan kapatabilirsin.)</span></span>
      </label>

      {hata && <div className="sm:col-span-2"><Uyari tur="hata">{hata}</Uyari></div>}
      <button disabled={bekle} className="btn-ana sm:col-span-2">{bekle ? "Kaydediliyor…" : hoca ? "Hesabı aç ve başvuruya geç" : "Üye ol"}</button>
      <p className="text-center text-sm text-slate-600 sm:col-span-2">Zaten hesabın var mı? <Link href="/giris" className="font-bold text-mavi-600 hover:underline">Giriş yap</Link></p>
    </form>
  );
}
