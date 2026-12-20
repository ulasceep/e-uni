"use client";

import Link from "next/link";
import { useState } from "react";
import { Uyari } from "@/components/FormKutusu";
import KodAdimi from "@/components/KodAdimi";
import SifreAlani from "@/components/SifreAlani";

const JSON_BASLIK = { "content-type": "application/json" };

export default function GirisFormu({ sonra, hata: ilkHata }: { sonra: string; hata?: string }) {
  const [eposta, setEposta] = useState("");
  const [sifre, setSifre] = useState("");
  const [hata, setHata] = useState(ilkHata ?? "");
  const [bekle, setBekle] = useState(false);
  // E-posta doğrulaması açıksa şifreden sonra koda geçilir
  const [kodAdimi, setKodAdimi] = useState<null | { maskeli: string; bekleme: number }>(null);

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setBekle(true);
    setHata("");
    const r = await fetch("/api/giris", { method: "POST", headers: JSON_BASLIK, body: JSON.stringify({ eposta, sifre }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.durum === "kod") {
      setSifre(""); // şifre artık gerekmiyor; tarayıcı belleğinde tutulmaz
      setKodAdimi({ maskeli: j.eposta, bekleme: j.bekleme ?? 60 });
      setBekle(false);
      return;
    }
    if (r.ok) {
      window.location.assign(sonra); // tam yenileme: menü oturumu görsün
      return;
    }
    setHata(j.hata ?? "Giriş yapılamadı.");
    setBekle(false);
  }

  if (kodAdimi) {
    return (
      <KodAdimi
        amac="giris" eposta={kodAdimi.maskeli} ilkBekleme={kodAdimi.bekleme}
        dogrula={async (kod) => {
          const r = await fetch("/api/giris/dogrula", { method: "POST", headers: JSON_BASLIK, body: JSON.stringify({ eposta, kod }) });
          if (r.ok) { window.location.assign(sonra); return null; }
          const j = await r.json().catch(() => ({}));
          if (r.status === 410 || r.status === 429) { setKodAdimi(null); setHata(j.hata ?? "Yeniden giriş yap."); return null; }
          return j.hata ?? "Kod doğrulanamadı.";
        }}
        yenidenGonder={async () => {
          const r = await fetch("/api/giris/yeniden", { method: "POST", headers: JSON_BASLIK, body: JSON.stringify({ eposta }) });
          const j = await r.json().catch(() => ({}));
          if (r.status === 410) { setKodAdimi(null); setHata(j.hata); return {}; }
          return r.ok ? { bekleme: j.bekleme } : { hata: j.hata ?? "Kod gönderilemedi." };
        }}
        geri={() => { setKodAdimi(null); setHata(""); }}
      />
    );
  }

  return (
    <form onSubmit={gonder} className="space-y-4">
      <label className="block text-sm font-bold">E-posta
        <input type="email" name="email" spellCheck={false} autoCapitalize="none" autoComplete="email" required value={eposta} onChange={(e) => setEposta(e.target.value)} className="giris-alani mt-1" />
      </label>
      <label className="block text-sm font-bold">Şifre
        <SifreAlani name="password" autoComplete="current-password" required value={sifre} onChange={(e) => setSifre(e.target.value)} className="mt-1" />
      </label>
      <div className="text-right text-sm"><Link href="/sifremi-unuttum" className="font-semibold text-mavi-600 hover:underline">Şifremi unuttum</Link></div>
      {hata && <Uyari tur="hata">{hata}</Uyari>}
      <button disabled={bekle} className="btn-ana w-full">{bekle ? "Kontrol ediliyor…" : "Giriş Yap"}</button>
      <p className="text-center text-sm text-slate-600">Hesabın yok mu? <Link href="/kayit" className="font-bold text-mavi-600 hover:underline">Üye ol</Link></p>
    </form>
  );
}
