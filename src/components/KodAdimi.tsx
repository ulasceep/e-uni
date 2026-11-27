"use client";

import { useEffect, useRef, useState } from "react";
import { Uyari } from "@/components/FormKutusu";

/**
 * E-postaya gönderilen 6 haneli kodun girildiği adım (kayıt ve giriş ortak).
 * Kod 6 hane olunca kendiliğinden gönderilir; "Kodu tekrar gönder" geri sayımla açılır.
 */
export default function KodAdimi({ eposta, ilkBekleme, dogrula, yenidenGonder, geri, amac }: {
  eposta: string;
  ilkBekleme: number;
  amac: "kayit" | "giris";
  dogrula: (kod: string) => Promise<string | null>; // hata mesajı ya da null (başarılı)
  yenidenGonder: () => Promise<{ hata?: string; bekleme?: number }>;
  geri: () => void;
}) {
  const [kod, setKod] = useState("");
  const [hata, setHata] = useState("");
  const [bilgi, setBilgi] = useState("");
  const [bekle, setBekle] = useState(false);
  const [kalan, setKalan] = useState(ilkBekleme);
  const alan = useRef<HTMLInputElement>(null);
  const gonderiliyor = useRef(false);

  useEffect(() => { alan.current?.focus(); }, []);
  useEffect(() => {
    if (kalan <= 0) return;
    const t = setTimeout(() => setKalan((k) => k - 1), 1000);
    return () => clearTimeout(t);
  }, [kalan]);

  async function onayla(deger: string) {
    if (gonderiliyor.current || !/^\d{6}$/.test(deger)) return;
    gonderiliyor.current = true;
    setBekle(true); setHata(""); setBilgi("");
    const h = await dogrula(deger);
    gonderiliyor.current = false;
    if (h) { setHata(h); setBekle(false); setKod(""); alan.current?.focus(); }
  }

  async function yeniden() {
    setHata(""); setBilgi("");
    const r = await yenidenGonder();
    if (r.hata) return setHata(r.hata);
    setKalan(r.bekleme ?? 60);
    setBilgi("Yeni kodu gönderdik. Gelen kutunu (ve gereksiz/spam klasörünü) kontrol et.");
    setKod(""); alan.current?.focus();
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); onayla(kod); }} className="space-y-4">
      <div className="rounded-2xl bg-mavi-50 p-4 text-sm text-slate-700">
        <p className="font-bold text-mavi-900">E-postanı kontrol et</p>
        <p className="mt-1"><b translate="no">{eposta}</b> adresine 6 haneli bir kod gönderdik. {amac === "kayit" ? "Kodu yazınca hesabın açılacak." : "Kodu yazınca giriş yapacaksın."} Kod 10 dakika geçerli.</p>
      </div>
      <label className="block text-sm font-bold">Doğrulama kodu
        <input
          ref={alan} name="kod" inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6} required
          value={kod}
          onChange={(e) => { const v = e.target.value.replace(/\D/g, "").slice(0, 6); setKod(v); if (v.length === 6) onayla(v); }}
          className="giris-alani mt-1 text-center font-mono text-2xl tracking-[0.5em]"
          aria-describedby="kod-aciklama"
        />
      </label>
      <p id="kod-aciklama" className="sr-only">6 haneli kodu yaz; altıncı rakamda kendiliğinden onaylanır.</p>
      {hata && <Uyari tur="hata">{hata}</Uyari>}
      {bilgi && <Uyari tur="bilgi">{bilgi}</Uyari>}
      <button disabled={bekle || kod.length !== 6} className="btn-ana w-full">{bekle ? "Doğrulanıyor…" : amac === "kayit" ? "Kodu onayla ve üye ol" : "Kodu onayla ve giriş yap"}</button>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <button type="button" onClick={geri} className="font-semibold text-slate-600 hover:underline">← Bilgileri düzenle</button>
        <button type="button" onClick={yeniden} disabled={kalan > 0} className="font-semibold text-mavi-600 hover:underline disabled:cursor-not-allowed disabled:text-slate-500 disabled:no-underline">
          {kalan > 0 ? `Kodu tekrar gönder (${kalan} sn)` : "Kodu tekrar gönder"}
        </button>
      </div>
      <p className="text-xs text-slate-500">Kod gelmediyse e-posta adresini doğru yazdığından emin ol ve gereksiz (spam) klasörüne bak.</p>
    </form>
  );
}
