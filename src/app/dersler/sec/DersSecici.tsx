"use client";

import Link from "next/link";
import HazirEtiketi, { type HazirHafta } from "@/components/HazirEtiketi";
import Ikon from "@/components/Ikon";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type D = { id: string; ad: string; sinif: number; donem: "Güz" | "Bahar"; hazir?: HazirHafta };
type Mod = "serbest" | "donemlik" | "kilitli";

const katla = (s: string) => s.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");

/**
 * Bölüm kataloğundan ders seçimi: sınıf/dönem grupları, arama, grup başına "tümü".
 * serbest: istediği kadar, istediği zaman · donemlik: en fazla `sinir` hazır ders, onaylanınca kilitlenir · kilitli: yalnızca görüntüleme
 * sabit: daha önce kilitlenmiş dersler (donemlik modda boş yerlere ekleme yapılırken kaldırılamaz)
 */
export default function DersSecici({ bolumId, dersler, baslangic, mod, sinir, donemNotu, sabit = [] }: {
  bolumId: string; dersler: D[]; baslangic: string[]; mod: Mod; sinir: number; donemNotu: string; sabit?: string[];
}) {
  const router = useRouter();
  const [secili, setSecili] = useState(() => new Set(baslangic));
  const [arama, setArama] = useState("");
  const [onay, setOnay] = useState(false);
  const [durum, setDurum] = useState<{ tur: "" | "kaydediliyor" | "hata"; metin?: string }>({ tur: "" });
  const kilitli = mod === "kilitli";
  const dolu = mod === "donemlik" && secili.size >= sinir;

  const gruplar = useMemo(() => {
    const a = katla(arama.trim());
    const l = [...dersler]
      .filter((d) => (kilitli ? secili.has(d.id) : true) && (!a || katla(d.ad).includes(a)))
      .sort((x, y) => x.sinif - y.sinif || (x.donem === y.donem ? 0 : x.donem === "Güz" ? -1 : 1) || x.ad.localeCompare(y.ad, "tr"));
    const m = new Map<string, D[]>();
    for (const d of l) m.set(`${d.sinif}. Sınıf · ${d.donem}`, [...(m.get(`${d.sinif}. Sınıf · ${d.donem}`) ?? []), d]);
    return [...m.entries()];
  }, [dersler, arama, kilitli, secili]);

  const degistir = (id: string) => setSecili((s) => {
    const y = new Set(s);
    if (sabit.includes(id)) return s;
    if (y.has(id)) y.delete(id); else if (!(mod === "donemlik" && y.size >= sinir)) y.add(id);
    return y;
  });
  const grubuDegistir = (l: D[], ac: boolean) => setSecili((s) => { const y = new Set(s); for (const d of l) { if (ac) y.add(d.id); else y.delete(d.id); } return y; });

  async function kaydet() {
    setDurum({ tur: "kaydediliyor" });
    const r = await fetch("/api/ders-secimi", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ dersler: [...secili] }) });
    if (!r.ok) return setDurum({ tur: "hata", metin: (await r.json().catch(() => ({}))).hata ?? "Kaydedilemedi, tekrar dene." });
    router.push(`/dersler/${bolumId}`); router.refresh();
  }

  return (
    <>
      {!kilitli && (
        <div className="mt-6">
          <label className="sr-only" htmlFor="ders-ara">Ders ara</label>
          <input id="ders-ara" type="search" value={arama} onChange={(e) => setArama(e.target.value)} placeholder="Ders ara (ör. lineer, termodinamik)" className="giris-alani" />
          <p className="mt-2 text-xs text-slate-500">{donemNotu}</p>
        </div>
      )}

      <div className="mt-6 space-y-8">
        {gruplar.length === 0 && <p className="text-slate-600">“{arama}” ile eşleşen ders yok.</p>}
        {gruplar.map(([grup, l]) => {
          const hepsi = l.every((d) => secili.has(d.id));
          return (
            <fieldset key={grup}>
              <div className="flex items-center justify-between gap-3 border-b-2 border-mavi-100 pb-2">
                <legend className="baslik text-lg">{grup}</legend>
                {mod === "serbest" && (
                  <button type="button" onClick={() => grubuDegistir(l, !hepsi)} className="text-sm font-bold text-mavi-600 hover:underline">
                    {hepsi ? "Hiçbirini seçme" : "Tümünü seç"}
                  </button>
                )}
              </div>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {l.map((d) => {
                  const kilitliDers = sabit.includes(d.id);
                  const hazirDegil = mod === "donemlik" && !d.hazir && !secili.has(d.id);
                  const pasif = !kilitli && ((dolu && !secili.has(d.id)) || hazirDegil || kilitliDers);
                  return (
                    <li key={d.id}>
                      <label className={`kart flex items-center gap-3 p-3.5 transition ${kilitli ? "" : "cursor-pointer"} ${secili.has(d.id) ? "border-mavi-300 ring-2 ring-mavi-200" : ""} ${pasif ? "opacity-50" : ""}`}>
                        {!kilitli && !kilitliDers && <input type="checkbox" checked={secili.has(d.id)} disabled={pasif} onChange={() => degistir(d.id)} className="h-5 w-5 shrink-0 accent-mavi-600" />}
                        {(kilitli || kilitliDers) && <Ikon ad="kilit" className="text-slate-500" />}
                        <span className="min-w-0 flex-1 font-semibold">{d.ad}</span>
                        {d.hazir ? <HazirEtiketi {...d.hazir} />
                          : mod === "donemlik" && <span className="shrink-0 text-xs font-semibold text-slate-500">Hazırlanıyor</span>}
                      </label>
                    </li>
                  );
                })}
              </ul>
            </fieldset>
          );
        })}
      </div>

      {!kilitli && (
        <p className="mt-8 text-sm text-slate-600">Aldığın ders listede yok mu? <Link href={`/dersler/${bolumId}#istekler-baslik`} className="font-bold text-mavi-700 underline">Dersi iste</Link>, hazırlayıp ekleyelim.</p>
      )}

      {!kilitli && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-mavi-100 bg-yuzey/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
          <div className="kapsayici flex max-w-3xl items-center justify-between gap-3 py-3">
            <p className="text-sm">
              <b>{secili.size}</b>{mod === "donemlik" ? ` / ${sinir}` : ""} ders seçili
              {durum.tur === "hata" && <span className="ml-2 font-semibold text-pembe-koyu">{durum.metin}</span>}
            </p>
            <button type="button" disabled={durum.tur === "kaydediliyor" || (mod === "donemlik" && secili.size <= sabit.length)}
              onClick={() => (mod === "donemlik" ? setOnay(true) : kaydet())} className="btn-ana">
              {durum.tur === "kaydediliyor" ? "Kaydediliyor…" : mod === "donemlik" ? "Onayla" : "Kaydet"}
            </button>
          </div>
        </div>
      )}

      {onay && (
        <div role="dialog" aria-modal="true" aria-labelledby="onay-baslik" className="fixed inset-0 z-50 grid place-items-center bg-mavi-900/40 p-4" onClick={() => setOnay(false)}>
          <div className="kart w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <h2 id="onay-baslik" className="baslik text-xl">Derslerin kesinleşsin mi?</h2>
            <p className="mt-2 text-sm text-slate-600">Paketin şu <b>{secili.size} dersi</b> açacak. Onayladıktan sonra <b>paket süresince değiştirilemez</b>.</p>
            <ul className="mt-3 max-h-48 list-disc overflow-y-auto pl-5 text-sm">
              {dersler.filter((d) => secili.has(d.id)).map((d) => <li key={d.id}>{d.ad}{d.hazir && d.hazir.hazir < d.hazir.toplam && <b> ({d.hazir.hazir}/{d.hazir.toplam} hafta hazır)</b>}</li>)}
            </ul>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" className="btn-cerceve" onClick={() => setOnay(false)}>Vazgeç</button>
              <button type="button" className="btn-ana" onClick={() => { setOnay(false); kaydet(); }}>Onaylıyorum</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
