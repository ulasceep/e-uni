"use client";

import { useState } from "react";

/** Ders notu hatası ya da telif bildirimi */
export default function BildirimFormu({ adres }: { adres: string }) {
  const [f, setF] = useState({ tur: "hata", adres, aciklama: "", ad: "", eposta: "" });
  const [durum, setDurum] = useState<"" | "gonderiliyor" | "tamam">("");
  const [hata, setHata] = useState("");
  const telif = f.tur === "telif";
  const yaz = (alan: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [alan]: e.target.value }));

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setHata("");
    setDurum("gonderiliyor");
    const r = await fetch("/api/icerik-bildirimi", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(f) }).catch(() => null);
    if (r?.ok) return setDurum("tamam");
    setHata((await r?.json().catch(() => null))?.hata ?? "Gönderilemedi, tekrar dene.");
    setDurum("");
  }

  if (durum === "tamam") return <p role="status" className="kart mt-5 font-semibold text-nane-koyu">Bildirimin ekibe ulaştı.{f.eposta ? " Sonucu e-posta adresine yazacağız." : ""}</p>;
  return (
    <form onSubmit={gonder} className="kart mt-5 space-y-4">
      <fieldset>
        <legend className="text-sm font-semibold">Neyi bildiriyorsun?</legend>
        <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {([["hata", "Ders notunda ya da soruda hata"], ["telif", "Telif hakkı ihlali"]] as const).map(([k, ad]) => (
            <label key={k} className="flex items-center gap-2"><input type="radio" name="tur" checked={f.tur === k} onChange={() => setF((x) => ({ ...x, tur: k }))} className="h-4 w-4 accent-mavi-500" />{ad}</label>
          ))}
        </div>
      </fieldset>
      <label className="block text-sm font-semibold">Ders ve hafta ya da sayfa adresi
        <input value={f.adres} onChange={yaz("adres")} maxLength={300} placeholder="Matematik I, 3. hafta" className="giris-alani mt-1" />
      </label>
      <label className="block text-sm font-semibold">{telif ? "Hangi eserin, nerede kullanıldığını yaz" : "Hata ne, doğrusu ne olmalı?"}
        <textarea value={f.aciklama} onChange={yaz("aciklama")} required minLength={10} maxLength={2000} rows={4} className="giris-alani mt-1" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold">Ad soyad {!telif && <span className="font-normal text-slate-500">(isteğe bağlı)</span>}
          <input value={f.ad} onChange={yaz("ad")} required={telif} maxLength={120} autoComplete="name" className="giris-alani mt-1" />
        </label>
        <label className="block text-sm font-semibold">E-posta {!telif && <span className="font-normal text-slate-500">(isteğe bağlı)</span>}
          <input type="email" value={f.eposta} onChange={yaz("eposta")} required={telif} maxLength={200} autoComplete="email" className="giris-alani mt-1" />
        </label>
      </div>
      <button type="submit" disabled={durum === "gonderiliyor"} className="btn-ana">{durum === "gonderiliyor" ? "Gönderiliyor…" : "Bildirimi gönder"}</button>
      {hata && <p role="alert" className="text-sm text-pembe-koyu">{hata}</p>}
    </form>
  );
}
