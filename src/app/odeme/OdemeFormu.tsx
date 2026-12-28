"use client";

import Link from "next/link";
import Ikon from "@/components/Ikon";
import { useState } from "react";
import { Uyari } from "@/components/FormKutusu";
import type { Bolum } from "@/lib/sozlesme";

const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

/** kimlikGerekli: ilk satın alma; T.C. Kimlik (NVİ) doğrulaması burada yapılır (kayıtta istenmez). canli: paket yerine canlı ders kaydı */
const tl = (kurus: number) => (kurus / 100).toLocaleString("tr-TR", { maximumFractionDigits: 2 }) + " ₺";

export default function OdemeFormu({ plan, canli, hazir, kimlikGerekli, ad, soyad, fiyatKurus, davetKurus = 0, onBilgi }: { plan?: string; canli?: string; hazir: boolean; kimlikGerekli: boolean; ad: string; soyad: string; fiyatKurus: number; davetKurus?: number; onBilgi: Bolum[] }) {
  const yil = new Date().getFullYear();
  const [k, setK] = useState({ tc: "", ad, soyad, dogumYili: "", dogumGun: "", dogumAy: "" });
  const [yabanci, setYabanci] = useState(false);
  const [cayma, setCayma] = useState(false);
  const [telefon, setTelefon] = useState("");
  const [adres, setAdres] = useState("");
  const [sozlesme, setSozlesme] = useState(false);
  const [token, setToken] = useState("");
  const [hata, setHata] = useState("");
  const [bekle, setBekle] = useState(false);
  const [kodGirdi, setKodGirdi] = useState("");
  const [indirim, setIndirim] = useState<{ kod: string; indirimKurus: number; odenecekKurus: number } | null>(null);
  const [kodHata, setKodHata] = useState("");
  const odenecek = indirim?.odenecekKurus ?? fiyatKurus - davetKurus;

  async function koduUygula() {
    setKodHata("");
    if (!kodGirdi.trim()) return;
    const r = await fetch("/api/odeme/kod", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ plan, kod: kodGirdi }) }).catch(() => null);
    const j = await r?.json().catch(() => null);
    if (!r?.ok || !j) { setIndirim(null); return setKodHata(j?.hata ?? "Kod kontrol edilemedi."); }
    setIndirim(j);
  }

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setHata("");
    if (kimlikGerekli && (yabanci ? !/^99[0-9]{9}$/.test(k.tc) : !/^[1-9][0-9]{10}$/.test(k.tc))) {
      return setHata(yabanci ? "Yabancı kimlik numarası 99 ile başlayan 11 haneli bir numara olmalı." : "T.C. Kimlik No 11 haneli olmalı.");
    }
    setBekle(true);
    const r = await fetch("/api/odeme/baslat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...(canli ? { canli } : { plan }), telefon: telefon.replace(/[\s()-]/g, ""), adres, sozlesme, cayma, kod: indirim?.kod,
        ...(kimlikGerekli ? { kimlik: {
          tc: k.tc, ad: k.ad, soyad: k.soyad, dogumYili: Number(k.dogumYili), yabanci,
          ...(yabanci ? { dogumGun: Number(k.dogumGun), dogumAy: Number(k.dogumAy) } : {}),
        } } : {}),
      }),
    });
    const j = await r.json().catch(() => ({ hata: "Sunucu yanıtı okunamadı." }));
    setBekle(false);
    if (!r.ok) return setHata(j.hata ?? "Ödeme başlatılamadı.");
    setToken(j.token);
  }

  if (!hazir) {
    return (
      <div className="kart">
        <Uyari tur="bilgi">Online ödeme çok yakında açılacak.</Uyari>
      </div>
    );
  }

  if (token) {
    return (
      <div className="kart p-2">
        <iframe src={`https://www.paytr.com/odeme/guvenli/${token}`} title="PayTR güvenli ödeme" className="h-[640px] w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <form onSubmit={gonder} className="kart space-y-4">
      {kimlikGerekli && (
        <fieldset className="space-y-4 border-b border-mavi-100 pb-5">
          <legend className="font-bold">Kimlik doğrulaması <span className="font-normal text-slate-500">(yalnızca ilk satın almada)</span></legend>
          <label className="block text-sm font-bold">{yabanci ? "Yabancı Kimlik No" : "T.C. Kimlik No"}
            <input inputMode="numeric" autoComplete="off" maxLength={11} required value={k.tc} placeholder={yabanci ? "99 ile başlar" : undefined}
              onChange={(e) => setK({ ...k, tc: e.target.value.replace(/\D/g, "") })} className="giris-alani mt-1 tracking-widest" />
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" checked={yabanci} onChange={(e) => { setYabanci(e.target.checked); setK({ ...k, tc: "" }); }} className="h-4 w-4 accent-mavi-500" />
            T.C. vatandaşı değilim (yabancı uyruklu öğrenciyim)
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-bold">Ad <span className="font-normal text-slate-500">(kimlikteki gibi)</span>
              <input autoComplete="given-name" required value={k.ad} onChange={(e) => setK({ ...k, ad: e.target.value })} className="giris-alani mt-1" />
            </label>
            <label className="block text-sm font-bold">Soyad
              <input autoComplete="family-name" required value={k.soyad} onChange={(e) => setK({ ...k, soyad: e.target.value })} className="giris-alani mt-1" />
            </label>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {yabanci && (
              <>
                <label className="block text-sm font-bold">Doğum günü
                  <select required value={k.dogumGun} onChange={(e) => setK({ ...k, dogumGun: e.target.value })} className="giris-alani mt-1">
                    <option value="">Gün</option>
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                </label>
                <label className="block text-sm font-bold">Ay
                  <select required value={k.dogumAy} onChange={(e) => setK({ ...k, dogumAy: e.target.value })} className="giris-alani mt-1">
                    <option value="">Ay seç</option>
                    {AYLAR.map((a, i) => <option key={a} value={i + 1}>{a}</option>)}
                  </select>
                </label>
              </>
            )}
            <label className={`block text-sm font-bold ${yabanci ? "" : "col-span-3 sm:col-span-1"}`}>Doğum yılı
              <input type="number" inputMode="numeric" min={yil - 80} max={yil - 15} required value={k.dogumYili} onChange={(e) => setK({ ...k, dogumYili: e.target.value })} className="giris-alani mt-1" />
            </label>
          </div>
          <p className="flex gap-3 rounded-2xl bg-nane/60 px-4 py-3 text-xs text-slate-700">
            <Ikon ad="kilit" className="text-nane-koyu" />
            <span>
              <b className="text-nane-koyu">Numaran saklanmaz.</b> Yalnızca Nüfus ve Vatandaşlık İşleri&apos;nin (NVİ) resmî servisinde doğrulanır; sistemimizde numaranın
              kendisi değil, gizli anahtarla üretilen bir özeti tutulur. Amaç her kimliğe tek üyelik açılmasıdır.
            </span>
          </p>
        </fieldset>
      )}
      <p className="font-bold">Fatura bilgileri</p>
      <label className="block text-sm font-bold">Cep telefonu
        <input type="tel" autoComplete="tel" required placeholder="05xx xxx xx xx" value={telefon} onChange={(e) => setTelefon(e.target.value)} className="giris-alani mt-1" />
      </label>
      <label className="block text-sm font-bold">Fatura adresi
        <textarea autoComplete="street-address" required minLength={10} rows={3} value={adres} onChange={(e) => setAdres(e.target.value)} className="giris-alani mt-1" />
      </label>
      {!canli && <div className="border-t border-mavi-100 pt-4">
        <label htmlFor="indirim-kodu" className="block text-sm font-bold">İndirim kodu <span className="font-normal text-slate-500">(varsa)</span></label>
        <div className="mt-1 flex gap-2">
          <input id="indirim-kodu" value={kodGirdi} onChange={(e) => { setKodGirdi(e.target.value); if (indirim) setIndirim(null); }}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); koduUygula(); } }}
            autoComplete="off" autoCapitalize="characters" maxLength={40} className="giris-alani" />
          <button type="button" onClick={koduUygula} disabled={!kodGirdi.trim()} className="btn-cerceve shrink-0 text-sm disabled:opacity-50">Uygula</button>
        </div>
        {kodHata && <p className="mt-1 text-sm text-seftali-koyu" role="alert">{kodHata}</p>}
        {(indirim || davetKurus > 0) && (
          <dl className="mt-3 space-y-1 rounded-2xl bg-nane/60 px-4 py-3 text-sm" role="status">
            <div className="flex justify-between"><dt>Paket fiyatı</dt><dd className="tabular-nums">{tl(fiyatKurus)}</dd></div>
            <div className="flex justify-between text-nane-koyu"><dt>{indirim ? `İndirim (${indirim.kod})` : "Arkadaş daveti indirimi"}</dt><dd className="tabular-nums">−{tl(indirim?.indirimKurus ?? davetKurus)}</dd></div>
            <div className="flex justify-between font-bold"><dt>Ödenecek</dt><dd className="tabular-nums">{tl(odenecek)}</dd></div>
          </dl>
        )}
        {!indirim && davetKurus > 0 && <p className="mt-1 text-xs text-slate-500">Bir indirim kodu uygularsan davet indirimi yerine o geçerli olur.</p>}
      </div>}
      <section className="border-t border-mavi-100 pt-4">
        <h2 className="font-bold">Ön bilgilendirme formu</h2>
        <dl className="mt-2 space-y-2 text-slate-700">
          {[...onBilgi, ["Ödenecek toplam tutar", [`${tl(odenecek)} (KDV dahil)`]] as Bolum].map(([ad, p]) => (
            <div key={ad}><dt className="text-sm text-slate-500">{ad}</dt><dd>{p[0]}</dd></div>
          ))}
        </dl>
      </section>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" checked={sozlesme} onChange={(e) => setSozlesme(e.target.checked)} className="mt-1 h-4 w-4 accent-mavi-500" />
        <span><Link href="/sozlesme" target="_blank" className="font-bold text-mavi-600 underline">Mesafeli Satış Sözleşmesi</Link>&apos;ni ve yukarıdaki ön bilgilendirme formunu okudum, onaylıyorum.</span>
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" checked={cayma} onChange={(e) => setCayma(e.target.checked)} className="mt-1 h-4 w-4 accent-mavi-500" />
        {canli
          ? <span>Ders belirtilen saatte başladığında <b>cayma hakkımın sona ereceğini</b> biliyorum. Ders başlamadan önce vazgeçersem ya da ders iptal edilirse ücretin iade edileceğini biliyorum.</span>
          : <span>Üyeliğimin ödemeden hemen sonra açılmasını istiyorum. Dijital içerik hemen sunulduğu için <b>cayma hakkımın sona ereceğini</b> biliyor ve kabul ediyorum.</span>}
      </label>
      {hata && <Uyari tur="hata">{hata}</Uyari>}
      <button disabled={bekle || !sozlesme || !cayma} className="btn-ana w-full">{bekle ? (kimlikGerekli ? "Kimlik doğrulanıyor…" : "Hazırlanıyor…") : `Siparişi onayla ve öde (${tl(odenecek)})`}</button>
      <p className="text-center text-xs text-slate-500">Bu sipariş ödeme yükümlülüğü doğurur. Kart bilgilerin PayTR güvenli ödeme sayfasında girilir, bize ulaşmaz.</p>
    </form>
  );
}
