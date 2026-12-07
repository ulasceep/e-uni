"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Satir = {
  id: string; tur: "ders" | "video"; dersAdi: string; hafta: number | null; bolumAdi: string; dersHref: string | null;
  durum: "bekliyor" | "hazirlaniyor" | "yayinda" | "reddedildi"; destek: number; tarih: string; universiteler: string[];
};
const DURUMLAR = [
  { id: "bekliyor", ad: "Bekliyor", renk: "bg-limon text-limon-koyu" },
  { id: "hazirlaniyor", ad: "Hazırlanıyor", renk: "bg-mavi-100 text-mavi-700" },
  { id: "yayinda", ad: "Yayında", renk: "bg-nane text-nane-koyu" },
  { id: "reddedildi", ad: "Reddedildi", renk: "bg-pembe text-pembe-koyu" },
] as const;

export default function IstekListesi({ satirlar }: { satirlar: Satir[] }) {
  const router = useRouter();
  const [bekle, setBekle] = useState("");
  const [filtre, setFiltre] = useState<"acik" | "hepsi">("acik");
  const gorunen = satirlar.filter((s) => filtre === "hepsi" || s.durum === "bekliyor" || s.durum === "hazirlaniyor");

  async function degistir(id: string, durum: Satir["durum"]) {
    setBekle(id);
    await fetch("/api/admin/istek", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, durum }) });
    router.refresh();
    setBekle("");
  }

  return (
    <div className="kart">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-bold">{gorunen.length} istek</p>
        <div role="radiogroup" aria-label="Gösterilen istekler" className="flex gap-1 rounded-full bg-mavi-50 p-1 text-sm font-bold">
          {([["acik", "Açık olanlar"], ["hepsi", "Hepsi"]] as const).map(([id, ad]) => (
            <button key={id} type="button" role="radio" aria-checked={filtre === id} onClick={() => setFiltre(id)}
              className={`rounded-full px-3 py-1.5 ${filtre === id ? "bg-dugme text-white" : "text-slate-600"}`}>{ad}</button>
          ))}
        </div>
      </div>
      {gorunen.length === 0 ? (
        <p className="mt-4 text-sm text-slate-600">Açık istek yok. ✓</p>
      ) : (
        <ul className="mt-4 divide-y divide-mavi-100">
          {gorunen.map((s) => {
            const d = DURUMLAR.find((x) => x.id === s.durum)!;
            return (
              <li key={s.id} className="flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2">
                    <span className={`etiket ${s.tur === "ders" ? "bg-mavi-100 text-mavi-700" : "bg-seftali text-seftali-koyu"}`}>{s.tur === "ders" ? "Ders" : "Video"}</span>
                    <span className={`etiket ${d.renk}`}>{d.ad}</span>
                    <b className="min-w-0">{s.dersAdi}{s.hafta ? ` · ${s.hafta}. hafta` : ""}</b>
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {s.bolumAdi} · <b className="text-slate-800">{s.destek} öğrenci</b> · {s.tarih}
                    {s.universiteler.length > 0 && ` · ${s.universiteler.slice(0, 3).join(", ")}${s.universiteler.length > 3 ? "…" : ""}`}
                    {s.dersHref && <> · <a href={s.dersHref} className="font-semibold text-mavi-700 underline">sayfayı aç</a></>}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {DURUMLAR.filter((x) => x.id !== s.durum).map((x) => (
                    <button key={x.id} type="button" disabled={bekle === s.id} onClick={() => degistir(s.id, x.id)} className="btn-cerceve px-3 py-1 text-xs">
                      {x.id === "yayinda" ? "✓ Yayında (öğrencilere haber ver)" : x.ad}
                    </button>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
