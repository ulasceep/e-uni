"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Uyari } from "@/components/FormKutusu";
import KodAdimi from "@/components/KodAdimi";
import AramaliSecim from "@/components/AramaliSecim";
import { kaynakAl } from "@/lib/kaynakIstemci";
import { enFazlaSinif } from "@/lib/sinif";



type BolumSecenegi = { id: string; ad: string; duzey: "lisans" | "onlisans"; hazir: boolean };
const GRUP_AD = { turkiye: "", kktc: "KKTC", yurtdisi: "Yurt dışı" } as const;

export default function KayitFormu({ bolumler, universiteler }: {
  bolumler: BolumSecenegi[]; universiteler: { ad: string; grup: "turkiye" | "kktc" | "yurtdisi" }[];
}) {
  const yil = new Date().getFullYear();
  const [f, setF] = useState({ tc: "", ad: "", soyad: "", dogumYili: "", dogumGun: "", dogumAy: "", eposta: "", sifre: "", sifre2: "", universite: "", bolumId: "", sinif: "", kvkk: false, epostaIzni: false });
  // Yabancı uyruklu öğrenciler yabancı kimlik numarası (99…) ve tam doğum tarihiyle doğrulanır
  const [yabanci, setYabanci] = useState(false);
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
    if (yabanci ? !/^99[0-9]{9}$/.test(f.tc) : !/^[1-9][0-9]{10}$/.test(f.tc)) return setHata(yabanci ? "Yabancı kimlik numarası 99 ile başlayan 11 haneli bir numara olmalı." : "T.C. Kimlik No 11 haneli olmalı.");
    if (yabanci && (!f.dogumGun || !f.dogumAy)) return setHata("Doğum gününü ve ayını seç.");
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
        tc: f.tc, ad: f.ad, soyad: f.soyad, dogumYili: Number(f.dogumYili), eposta: f.eposta, sifre: f.sifre,
        kaynak: kaynakAl() ?? undefined, epostaIzni: f.epostaIzni,
        yabanci, ...(yabanci ? { dogumGun: Number(f.dogumGun), dogumAy: Number(f.dogumAy) } : {}),
        universite: f.universite.trim(), universiteOzel: uniOzel, sinif: Number(f.sinif), kvkk: f.kvkk,
        bolumId: bolumOzel ? `diger-${bolumOzel.duzey}` : f.bolumId, bolumOzelAd: bolumOzel?.ad.trim(),
        ...(kod ? { kod } : {}),
      }),
    });
    const j = await r.json().catch(() => ({ hata: "Sunucu yanıtı okunamadı." }));
    return { r, j };
  }

  function sonuc(j: { durum?: string; eposta?: string; bekleme?: number }) {
    if (j.durum === "kod") setKodAdimi({ maskeli: j.eposta ?? f.eposta, bekleme: j.bekleme ?? 60 });
    else if (j.durum === "giris") window.location.assign("/uyelik");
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
        <p className="text-5xl">📬</p>
        <p className="text-lg font-bold">Neredeyse bitti!</p>
        <p className="text-slate-600"><b>{f.eposta}</b> adresine bir doğrulama bağlantısı gönderdik. Bağlantıya tıklayınca hesabın açılacak.</p>
        <Link href="/giris" className="btn-cerceve">Giriş sayfasına git</Link>
      </div>
    );
  }

  return (
    <form onSubmit={gonder} className="grid gap-4 sm:grid-cols-2">
      <p className="text-xs font-bold uppercase tracking-wider text-mavi-600 sm:col-span-2">Kimlik bilgileri</p>
      <div className="sm:col-span-2">
        <label className="block text-sm font-bold">{yabanci ? "Yabancı Kimlik No" : "T.C. Kimlik No"}
          <input inputMode="numeric" autoComplete="off" maxLength={11} required value={f.tc} placeholder={yabanci ? "99 ile başlar" : undefined}
            onChange={(e) => setF({ ...f, tc: e.target.value.replace(/\D/g, "") })} className="giris-alani mt-1 tracking-widest" />
        </label>
        <label className="mt-2 flex items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" checked={yabanci} onChange={(e) => { setYabanci(e.target.checked); setF({ ...f, tc: "" }); }} className="h-4 w-4 accent-mavi-500" />
          T.C. vatandaşı değilim (yabancı uyruklu öğrenciyim)
        </label>
        <div className="mt-3 flex gap-3 rounded-2xl bg-nane/60 px-4 py-3 text-xs text-slate-700">
          <span aria-hidden className="text-lg leading-none">🔒</span>
          <span>
            <b className="text-nane-koyu">Numaran saklanmaz.</b> Yalnızca kimliğinin gerçek olduğunu doğrulamak için e-Devlet&apos;in (NVİ) resmi servisine
            gönderilir. Sistemimizde numaranın kendisi değil, geri çevrilemeyen şifreli bir izi tutulur; amaç her öğrenciye tek hesap açılmasıdır.
            Kimlik bilgilerin hiçbir yerde gösterilmez ve kimseyle paylaşılmaz.
          </span>
        </div>
      </div>
      <label className="block text-sm font-bold">Ad <span className="font-normal text-slate-500">(kimlikteki gibi)</span>
        <input autoComplete="given-name" required value={f.ad} onChange={d("ad")} className="giris-alani mt-1" />
      </label>
      <label className="block text-sm font-bold">Soyad
        <input autoComplete="family-name" required value={f.soyad} onChange={d("soyad")} className="giris-alani mt-1" />
      </label>
      {yabanci ? (
        <div className="grid grid-cols-3 gap-2 sm:col-span-2">
          <div>
            <label htmlFor="dogum-gun" className="block text-sm font-bold">Doğum günü</label>
            <select id="dogum-gun" required value={f.dogumGun} onChange={d("dogumGun")} className="giris-alani mt-1">
              <option value="">Gün</option>
              {Array.from({ length: 31 }, (_, i) => i + 1).map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="dogum-ay" className="block text-sm font-bold">Ay</label>
            <select id="dogum-ay" required value={f.dogumAy} onChange={d("dogumAy")} className="giris-alani mt-1">
              <option value="">Ay seç</option>
              {["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"].map((a, i) => <option key={a} value={i + 1}>{a}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="dogum-yil" className="block text-sm font-bold">Yıl</label>
            <input id="dogum-yil" type="number" inputMode="numeric" min={yil - 80} max={yil - 15} required value={f.dogumYili} onChange={d("dogumYili")} className="giris-alani mt-1" />
          </div>
        </div>
      ) : (
        <>
          <label className="block text-sm font-bold">Doğum yılı
            <input type="number" inputMode="numeric" min={yil - 80} max={yil - 15} required value={f.dogumYili} onChange={d("dogumYili")} className="giris-alani mt-1" />
          </label>
          <div />
        </>
      )}

      <p className="mt-2 text-xs font-bold uppercase tracking-wider text-mavi-600 sm:col-span-2">Okul bilgileri</p>
      <div className="sm:col-span-2">
        {uniOzel ? (
          <label className="block text-sm font-bold">Üniversite <span className="font-normal text-slate-500">(tam adıyla yaz)</span>
            <input required minLength={5} maxLength={120} value={f.universite} onChange={d("universite")} placeholder="ör. … Üniversitesi" className="giris-alani mt-1" />
          </label>
        ) : (
          <AramaliSecim
            etiket="Üniversite"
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
          etiket="Bölüm / program"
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
        {seciliBolum && !seciliBolum.hazir && (
          <p className="mt-2 rounded-2xl bg-mavi-50 px-4 py-2.5 text-xs text-mavi-700">ℹ Bu bölümün ders içerikleri hazırlanıyor. Kayıt olabilirsin; içerikler eklendikçe hesabında görünecek.</p>
        )}
      </div>
      <label className="block text-sm font-bold">Sınıf
        <select required value={f.sinif} onChange={d("sinif")} className="giris-alani mt-1">
          <option value="">Seç…</option>
          {Array.from({ length: enFazlaSinif(seciliBolum) }, (_, i) => i + 1).map((s) => <option key={s} value={s}>{s}. sınıf</option>)}
        </select>
      </label>
      <div />
      <p className="rounded-2xl bg-limon px-4 py-2.5 text-xs text-limon-koyu sm:col-span-2">⚠ Üniversite ve bölüm seçimi <b>sadece bir kez</b> yapılır ve sonradan değiştirilemez. Kampüs&apos;te kendi üniversitenin öğrencileriyle buluşursun; üyeliğin seçtiğin bölümün tüm derslerini kapsar.</p>

      <p className="mt-2 text-xs font-bold uppercase tracking-wider text-mavi-600 sm:col-span-2">Hesap bilgileri</p>
      <label className="block text-sm font-bold sm:col-span-2">E-posta
        <input type="email" spellCheck={false} autoCapitalize="none" autoComplete="email" required value={f.eposta} onChange={d("eposta")} className="giris-alani mt-1" />
      </label>
      <label className="block text-sm font-bold">Şifre <span className="font-normal text-slate-500">(en az 8 karakter)</span>
        <input type="password" autoComplete="new-password" minLength={8} required value={f.sifre} onChange={d("sifre")} className="giris-alani mt-1" />
      </label>
      <label className="block text-sm font-bold">Şifre (tekrar)
        <input type="password" autoComplete="new-password" minLength={8} required value={f.sifre2} onChange={d("sifre2")} className="giris-alani mt-1" />
      </label>

      <label className="flex items-start gap-3 text-sm sm:col-span-2">
        <input type="checkbox" checked={f.kvkk} onChange={d("kvkk")} className="mt-1 h-4 w-4 accent-mavi-500" />
        <span><Link href="/kvkk" target="_blank" className="font-bold text-mavi-600 underline">KVKK Aydınlatma Metni</Link>&apos;ni okudum; kimlik bilgilerimin doğrulama amacıyla NVİ&apos;ye iletilmesini ve işlenmesini kabul ediyorum.</span>
      </label>

      <label className="flex items-start gap-3 text-sm text-slate-600 sm:col-span-2">
        <input type="checkbox" checked={f.epostaIzni} onChange={d("epostaIzni")} className="mt-1 h-4 w-4 accent-mavi-500" />
        <span>Kampanya, indirim ve yeni içerik duyurularını e-posta ile almak istiyorum. <span className="text-slate-400">(İsteğe bağlı, istediğin zaman Hesabım&apos;dan kapatabilirsin.)</span></span>
      </label>

      {hata && <div className="sm:col-span-2"><Uyari tur="hata">{hata}</Uyari></div>}
      <button disabled={bekle} className="btn-ana sm:col-span-2">{bekle ? "Kimlik doğrulanıyor…" : "Üye ol"}</button>
      <p className="text-center text-sm text-slate-600 sm:col-span-2">Zaten hesabın var mı? <Link href="/giris" className="font-bold text-mavi-600 hover:underline">Giriş yap</Link></p>
    </form>
  );
}
