"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type D = { id: string; ad: string; sinif: number; donem: "Güz" | "Bahar"; hazir: boolean };

/** Bölüm kataloğundan ders seçimi: sınıf/dönem grupları, grup başına "tümü", altta sabit kaydet çubuğu */
export default function DersSecici({ bolumId, dersler, baslangic }: { bolumId: string; dersler: D[]; baslangic: string[] }) {
  const router = useRouter();
  const [secili, setSecili] = useState(() => new Set(baslangic));
  const [durum, setDurum] = useState<"" | "kaydediliyor" | "hata">("");
  const gruplar = useMemo(() => {
    const m = new Map<string, D[]>();
    for (const d of dersler) m.set(`${d.sinif}. Sınıf · ${d.donem}`, [...(m.get(`${d.sinif}. Sınıf · ${d.donem}`) ?? []), d]);
    return [...m.entries()];
  }, [dersler]);

  const degistir = (id: string) => setSecili((s) => { const y = new Set(s); if (y.has(id)) y.delete(id); else y.add(id); return y; });
  const grubuDegistir = (l: D[], ac: boolean) => setSecili((s) => { const y = new Set(s); for (const d of l) { if (ac) y.add(d.id); else y.delete(d.id); } return y; });

  async function kaydet() {
    setDurum("kaydediliyor");
    const r = await fetch("/api/ders-secimi", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ dersler: [...secili] }) });
    if (!r.ok) return setDurum("hata");
    router.push(`/dersler/${bolumId}`); router.refresh();
  }

  return (
    <>
      <div className="mt-6 space-y-8">
        {gruplar.map(([grup, l]) => {
          const hepsi = l.every((d) => secili.has(d.id));
          return (
            <fieldset key={grup}>
              <div className="flex items-center justify-between gap-3 border-b-2 border-mavi-100 pb-2">
                <legend className="baslik text-lg">{grup}</legend>
                <button type="button" onClick={() => grubuDegistir(l, !hepsi)} className="text-sm font-bold text-mavi-600 hover:underline">
                  {hepsi ? "Hiçbirini seçme" : "Tümünü seç"}
                </button>
              </div>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {l.map((d) => (
                  <li key={d.id}>
                    <label className={`kart flex cursor-pointer items-center gap-3 p-3.5 transition ${secili.has(d.id) ? "border-mavi-300 ring-2 ring-mavi-200" : ""}`}>
                      <input type="checkbox" checked={secili.has(d.id)} onChange={() => degistir(d.id)} className="h-5 w-5 shrink-0 accent-mavi-600" />
                      <span className="min-w-0 flex-1 font-semibold">{d.ad}</span>
                      {d.hazir && <span className="etiket shrink-0 bg-nane text-nane-koyu">Hazır</span>}
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          );
        })}
      </div>
      <p className="mt-8 text-sm text-slate-600">Aldığın ders listede yok mu? <Link href={`/dersler/${bolumId}#istekler-baslik`} className="font-bold text-mavi-700 underline">Dersi iste</Link>, hazırlayıp ekleyelim.</p>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-mavi-100 bg-yuzey/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
        <div className="kapsayici flex max-w-3xl items-center justify-between gap-3 py-3">
          <p className="text-sm"><b>{secili.size}</b> ders seçili{durum === "hata" && <span className="ml-2 font-semibold text-pembe-koyu">Kaydedilemedi, tekrar dene.</span>}</p>
          <button type="button" onClick={kaydet} disabled={durum === "kaydediliyor"} className="btn-ana">{durum === "kaydediliyor" ? "Kaydediliyor…" : "Kaydet"}</button>
        </div>
      </div>
    </>
  );
}
