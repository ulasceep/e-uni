"use client";

import { useState } from "react";
import { HAZIRLIK_YOLLARI, ODEME_SINIRLARI } from "@/lib/anket";

/** Listeye katıldıktan sonra gösterilen iki soruluk, isimsiz anket */
export default function BeklemeAnketi() {
  const [yollar, setYollar] = useState<string[]>([]);
  const [odeme, setOdeme] = useState("");
  const [durum, setDurum] = useState<"" | "gonderiliyor" | "tamam">("");
  const [hata, setHata] = useState("");

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setHata("");
    if (!odeme) return setHata("Ödeme sorusunda bir seçenek işaretle.");
    setDurum("gonderiliyor");
    const r = await fetch("/api/anket", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tur: "bekleme", yollar, odeme }) }).catch(() => null);
    if (r?.ok) return setDurum("tamam");
    setHata("Gönderilemedi, tekrar dene.");
    setDurum("");
  }

  if (durum === "tamam") return <p role="status" className="mt-5 border-t border-mavi-100 pt-5 text-sm font-semibold text-nane-koyu">Teşekkürler, cevabın fiyatı ve öncelikleri belirlerken kullanılacak.</p>;
  const secenek = "flex cursor-pointer items-center gap-2.5 rounded-xl px-2 py-1.5 text-sm hover:bg-mavi-50";
  return (
    <form onSubmit={gonder} className="mt-5 space-y-5 border-t border-mavi-100 pt-5">
      <p className="text-sm text-slate-600"><b className="text-mavi-900">İki kısa soru</b> · Cevapların e-posta adresinle eşleştirilmez.</p>
      <fieldset>
        <legend className="text-sm font-bold">Şu an sınavlara neyle hazırlanıyorsun?</legend>
        <div className="mt-2 grid gap-0.5 sm:grid-cols-2">
          {Object.entries(HAZIRLIK_YOLLARI).map(([k, ad]) => (
            <label key={k} className={secenek}>
              <input type="checkbox" checked={yollar.includes(k)} onChange={(e) => setYollar((l) => (e.target.checked ? [...l, k] : l.filter((x) => x !== k)))} className="h-4 w-4 accent-mavi-500" />{ad}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-sm font-bold">Bütün derslerin için bir döneme en fazla ne kadar ödersin?</legend>
        <div className="mt-2 grid gap-0.5 sm:grid-cols-2">
          {Object.entries(ODEME_SINIRLARI).map(([k, ad]) => (
            <label key={k} className={secenek}>
              <input type="radio" name="odeme" checked={odeme === k} onChange={() => setOdeme(k)} className="h-4 w-4 accent-mavi-500" />{ad}
            </label>
          ))}
        </div>
      </fieldset>
      <button type="submit" disabled={durum === "gonderiliyor"} className="btn-cerceve w-full">{durum === "gonderiliyor" ? "Gönderiliyor…" : "Cevapları gönder"}</button>
      {hata && <p role="alert" className="text-sm text-pembe-koyu">{hata}</p>}
    </form>
  );
}
