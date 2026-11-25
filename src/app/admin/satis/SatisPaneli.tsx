"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type Satir = { id: string; ad: string; duzey: "lisans" | "onlisans"; icerik: "tam" | "kismi" | "yok"; ayar: "otomatik" | "acik" | "kapali"; acik: boolean; ogrenci: number };
const sade = (s: string) => s.toLocaleLowerCase("tr-TR").replace(/[çğıöşü]/g, (c) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" })[c] ?? c);
const AYAR_AD = { otomatik: "Otomatik", acik: "Açık", kapali: "Kapalı" } as const;

export default function SatisPaneli({ satirlar }: { satirlar: readonly Satir[] }) {
  const router = useRouter();
  const [ara, setAra] = useState("");
  const [filtre, setFiltre] = useState<"hepsi" | "acik" | "ogrencili" | "elle">("ogrencili");
  const [bekle, setBekle] = useState("");
  const [hata, setHata] = useState("");

  const liste = useMemo(() => {
    const q = sade(ara.trim());
    return satirlar
      .filter((s) => (filtre === "acik" ? s.acik : filtre === "ogrencili" ? s.ogrenci > 0 : filtre === "elle" ? s.ayar !== "otomatik" : true))
      .filter((s) => !q || sade(s.ad).includes(q))
      .sort((a, b) => b.ogrenci - a.ogrenci || a.ad.localeCompare(b.ad, "tr"))
      .slice(0, 150);
  }, [satirlar, ara, filtre]);
  const acikSayi = satirlar.filter((s) => s.acik).length;

  const ayarla = async (bolumId: string, ayar: Satir["ayar"]) => {
    setBekle(bolumId); setHata("");
    const r = await fetch("/api/admin/satis", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ bolumId, ayar }) });
    if (!r.ok) setHata((await r.json().catch(() => null))?.hata ?? "Kaydedilemedi.");
    router.refresh();
    setBekle("");
  };

  return (
    <div className="space-y-5">
      <div className="kart">
        <p className="font-bold">Bölüm bazında üyelik satışı</p>
        <p className="mt-1 text-sm text-slate-600">
          <b>Otomatik</b>: bölümde baştan sona (14 haftası) hazır en az bir ders varsa satış açılır; içerik yoksa ya da yalnızca kısmi ders varsa kapalı kalır.
          İstersen bir bölümü elle <b>Açık</b> ya da <b>Kapalı</b> yapabilirsin. Şu an <b>{acikSayi}</b> bölümde satış açık.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <input value={ara} onChange={(e) => setAra(e.target.value)} placeholder="Bölüm ara…" className="giris-alani max-w-xs py-2" aria-label="Bölüm ara" />
          {([["ogrencili", "Öğrencisi olanlar"], ["acik", "Satışı açık"], ["elle", "Elle ayarlanan"], ["hepsi", "Tümü"]] as const).map(([k, ad]) => (
            <button key={k} type="button" onClick={() => setFiltre(k)} className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${filtre === k ? "bg-mavi-500 text-white" : "bg-mavi-50 text-slate-600"}`}>{ad}</button>
          ))}
        </div>
        {hata && <p role="alert" className="mt-3 text-sm text-pembe-koyu">{hata}</p>}
      </div>
      <div className="kart overflow-x-auto p-0">
        <table className="w-full min-w-[640px] text-sm">
          <thead><tr className="border-b border-mavi-100 text-left text-xs uppercase tracking-wide text-slate-500">
            <th className="px-4 py-3">Bölüm</th><th className="px-4 py-3">Öğrenci</th><th className="px-4 py-3">İçerik</th><th className="px-4 py-3">Satış</th><th className="px-4 py-3">Ayar</th>
          </tr></thead>
          <tbody>
            {liste.map((s) => (
              <tr key={s.id} className="border-b border-mavi-50 last:border-0">
                <td className="px-4 py-2.5 font-semibold">{s.ad}<span className="ml-2 text-xs font-normal text-slate-400">{s.duzey === "onlisans" ? "önlisans" : "lisans"}</span></td>
                <td className="px-4 py-2.5 tabular-nums">{s.ogrenci}</td>
                <td className="px-4 py-2.5">{s.icerik === "tam" ? <span className="etiket bg-nane text-nane-koyu">Tam ders var</span> : s.icerik === "kismi" ? <span className="etiket bg-limon text-limon-koyu">Kısmi</span> : <span className="etiket bg-mavi-50 text-slate-500">Yok</span>}</td>
                <td className="px-4 py-2.5">{s.acik ? <span className="etiket bg-nane text-nane-koyu">Açık</span> : <span className="etiket bg-pembe text-pembe-koyu">Kapalı</span>}</td>
                <td className="px-4 py-2.5">
                  <div role="radiogroup" aria-label={`${s.ad} satış ayarı`} className="inline-flex rounded-full bg-mavi-50 p-0.5">
                    {(["otomatik", "acik", "kapali"] as const).map((a) => (
                      <button key={a} type="button" role="radio" aria-checked={s.ayar === a} disabled={bekle === s.id} onClick={() => s.ayar !== a && ayarla(s.id, a)}
                        className={`rounded-full px-3 py-1 text-xs font-bold transition ${s.ayar === a ? "bg-yuzey text-mavi-800 shadow-kart" : "text-slate-500 hover:text-mavi-700"}`}>
                        {AYAR_AD[a]}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
            {liste.length === 0 && <tr><td colSpan={5} className="px-4 py-6 text-center text-slate-500">Bu filtreye uyan bölüm yok.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
