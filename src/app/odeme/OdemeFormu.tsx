"use client";

import Link from "next/link";
import { useState } from "react";
import { Uyari } from "@/components/FormKutusu";

export default function OdemeFormu({ plan, hazir }: { plan: "donem" | "yil"; hazir: boolean }) {
  const [telefon, setTelefon] = useState("");
  const [adres, setAdres] = useState("");
  const [sozlesme, setSozlesme] = useState(false);
  const [token, setToken] = useState("");
  const [hata, setHata] = useState("");
  const [bekle, setBekle] = useState(false);

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setHata("");
    setBekle(true);
    const r = await fetch("/api/odeme/baslat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ plan, telefon: telefon.replace(/[\s()-]/g, ""), adres, sozlesme }),
    });
    const j = await r.json().catch(() => ({ hata: "Sunucu yanıtı okunamadı." }));
    setBekle(false);
    if (!r.ok) return setHata(j.hata ?? "Ödeme başlatılamadı.");
    setToken(j.token);
  }

  if (!hazir) {
    return (
      <div className="kart">
        <Uyari tur="bilgi">Online ödeme çok yakında aktif olacak. Şimdilik havale/EFT ile ödeme yapıp destek ekibimize yazarak üyeliğini açtırabilirsin.</Uyari>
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
      <p className="font-bold">Fatura bilgileri</p>
      <label className="block text-sm font-bold">Cep telefonu
        <input type="tel" autoComplete="tel" required placeholder="05xx xxx xx xx" value={telefon} onChange={(e) => setTelefon(e.target.value)} className="giris-alani mt-1" />
      </label>
      <label className="block text-sm font-bold">Fatura adresi
        <textarea autoComplete="street-address" required minLength={10} rows={3} value={adres} onChange={(e) => setAdres(e.target.value)} className="giris-alani mt-1" />
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" checked={sozlesme} onChange={(e) => setSozlesme(e.target.checked)} className="mt-1 h-4 w-4 accent-mavi-500" />
        <span><Link href="/sozlesme" target="_blank" className="font-bold text-mavi-600 underline">Mesafeli Satış Sözleşmesi</Link>&apos;ni ve ön bilgilendirme formunu okudum, onaylıyorum.</span>
      </label>
      {hata && <Uyari tur="hata">{hata}</Uyari>}
      <button disabled={bekle || !sozlesme} className="btn-ana w-full">{bekle ? "Hazırlanıyor…" : "Güvenli ödemeye geç 🔒"}</button>
      <p className="text-center text-xs text-slate-500">Kart bilgilerin PayTR güvenli ödeme sayfasında girilir, bize ulaşmaz.</p>
    </form>
  );
}
