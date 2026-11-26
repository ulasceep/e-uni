"use client";

import Link from "next/link";
import { useState } from "react";
import { Uyari } from "@/components/FormKutusu";

export default function GirisFormu({ sonra, hata: ilkHata }: { sonra: string; hata?: string }) {
  const [eposta, setEposta] = useState("");
  const [sifre, setSifre] = useState("");
  const [hata, setHata] = useState(ilkHata ?? "");
  const [bekle, setBekle] = useState(false);

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setBekle(true);
    setHata("");
    const r = await fetch("/api/giris", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ eposta, sifre }) });
    if (r.ok) {
      window.location.assign(sonra); // tam yenileme: menü oturumu görsün
      return;
    }
    setHata((await r.json().catch(() => ({}))).hata ?? "Giriş yapılamadı.");
    setBekle(false);
  }

  return (
    <form onSubmit={gonder} className="space-y-4">
      <label className="block text-sm font-bold">E-posta
        <input type="email" spellCheck={false} autoCapitalize="none" autoComplete="email" required value={eposta} onChange={(e) => setEposta(e.target.value)} className="giris-alani mt-1" />
      </label>
      <label className="block text-sm font-bold">Şifre
        <input type="password" autoComplete="current-password" required value={sifre} onChange={(e) => setSifre(e.target.value)} className="giris-alani mt-1" />
      </label>
      <div className="text-right text-sm"><Link href="/sifremi-unuttum" className="font-semibold text-mavi-600 hover:underline">Şifremi unuttum</Link></div>
      {hata && <Uyari tur="hata">{hata}</Uyari>}
      <button disabled={bekle} className="btn-ana w-full">{bekle ? "Giriş yapılıyor…" : "Giriş Yap"}</button>
      <p className="text-center text-sm text-slate-600">Hesabın yok mu? <Link href="/kayit" className="font-bold text-mavi-600 hover:underline">Üye ol</Link></p>
    </form>
  );
}
