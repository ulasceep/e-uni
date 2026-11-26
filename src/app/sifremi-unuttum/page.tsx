"use client";

import Link from "next/link";
import { useState } from "react";
import FormKutusu, { Uyari } from "@/components/FormKutusu";

export default function SifremiUnuttum() {
  const [eposta, setEposta] = useState("");
  const [durum, setDurum] = useState<{ tur: "hata" | "basari"; m: string } | null>(null);
  const [bekle, setBekle] = useState(false);

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setBekle(true);
    const r = await fetch("/api/sifre-sifirla", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ eposta }) });
    setBekle(false);
    setDurum(r.ok ? { tur: "basari", m: "Bu e-posta kayıtlıysa şifre sıfırlama bağlantısı gönderildi." } : { tur: "hata", m: (await r.json().catch(() => ({}))).hata ?? "Gönderilemedi." });
  }

  return (
    <FormKutusu baslik="Şifremi unuttum" alt="E-postana bir sıfırlama bağlantısı gönderelim.">
      <form onSubmit={gonder} className="space-y-4">
        <label className="block text-sm font-bold">E-posta
          <input type="email" spellCheck={false} autoCapitalize="none" autoComplete="email" name="email" required value={eposta} onChange={(e) => setEposta(e.target.value)} className="giris-alani mt-1" />
        </label>
        {durum && <Uyari tur={durum.tur}>{durum.m}</Uyari>}
        <button disabled={bekle} className="btn-ana w-full">{bekle ? "Gönderiliyor…" : "Bağlantı gönder"}</button>
        <p className="text-center text-sm"><Link href="/giris" className="font-bold text-mavi-600 hover:underline">Girişe dön</Link></p>
      </form>
    </FormKutusu>
  );
}
