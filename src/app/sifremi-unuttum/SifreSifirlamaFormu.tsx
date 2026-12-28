"use client";

import Link from "next/link";
import { useState } from "react";
import FormKutusu, { Uyari } from "@/components/FormKutusu";
import SifreAlani from "@/components/SifreAlani";

export default function SifremiUnuttum() {
  const [adim, setAdim] = useState<"eposta" | "kod" | "bitti">("eposta");
  const [eposta, setEposta] = useState("");
  const [kod, setKod] = useState("");
  const [sifre, setSifre] = useState("");
  const [hata, setHata] = useState("");
  const [bekle, setBekle] = useState(false);

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setBekle(true);
    setHata("");
    const ilk = adim === "eposta";
    const r = await fetch("/api/sifre-sifirla", { method: ilk ? "POST" : "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(ilk ? { eposta } : { eposta, kod, sifre }) }).catch(() => null);
    setBekle(false);
    if (r?.ok) return setAdim(ilk ? "kod" : "bitti");
    setHata((await r?.json().catch(() => null))?.hata ?? "Bağlantı kurulamadı, tekrar dene.");
  }

  if (adim === "bitti") return (
    <FormKutusu baslik="Şifremi unuttum">
      <div className="space-y-4"><Uyari tur="basari">Şifren güncellendi.</Uyari><Link href="/giris" className="btn-ana w-full">Giriş yap</Link></div>
    </FormKutusu>
  );
  return (
    <FormKutusu baslik="Şifremi unuttum" alt={adim === "eposta" ? "E-postana 6 haneli bir kod gönderelim." : "Bu e-posta kayıtlıysa kodu gönderdik. Gereksiz (spam) klasörüne de bak."}>
      <form onSubmit={gonder} className="space-y-4">
        {adim === "eposta" ? (
          <label className="block text-sm font-bold">E-posta
            <input type="email" spellCheck={false} autoCapitalize="none" autoComplete="email" name="email" required value={eposta} onChange={(e) => setEposta(e.target.value)} className="giris-alani mt-1" />
          </label>
        ) : (
          <>
            <label className="block text-sm font-bold">Kod
              <input name="kod" inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6} required autoFocus value={kod}
                onChange={(e) => setKod(e.target.value.replace(/\D/g, "").slice(0, 6))} className="giris-alani mt-1 text-center font-mono text-2xl tracking-[0.5em]" />
            </label>
            <label className="block text-sm font-bold">Yeni şifre
              <SifreAlani name="new-password" autoComplete="new-password" minLength={8} required value={sifre} onChange={(e) => setSifre(e.target.value)} className="mt-1" />
            </label>
          </>
        )}
        {hata && <Uyari tur="hata">{hata}</Uyari>}
        <button disabled={bekle} className="btn-ana w-full">{bekle ? "Bekle…" : adim === "eposta" ? "Kod gönder" : "Şifreyi kaydet"}</button>
        <p className="text-center text-sm">
          {adim === "kod" && <><button type="button" onClick={() => { setAdim("eposta"); setHata(""); setKod(""); }} className="font-bold text-mavi-600 hover:underline">Yeniden kod iste</button> · </>}
          <Link href="/giris" className="font-bold text-mavi-600 hover:underline">Girişe dön</Link>
        </p>
      </form>
    </FormKutusu>
  );
}
