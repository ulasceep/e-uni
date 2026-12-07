"use client";

import { useEffect, useRef, useState } from "react";
import Ikon from "@/components/Ikon";

type Mesaj = { rol: "ogrenci" | "asistan"; metin: string };
const ORNEKLER = ["Vizeye 1 hafta kaldı, neye öncelik vermeliyim?", "En zayıf olduğum konu hangisi ve neden?", "Bana bu haftalık bir çalışma planı yap."];

export default function AsistanSohbet() {
  const [mesajlar, setMesajlar] = useState<Mesaj[]>([]);
  const [girdi, setGirdi] = useState("");
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState("");
  const [kalan, setKalan] = useState<number | null>(null);
  const alt = useRef<HTMLDivElement>(null);

  useEffect(() => { alt.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [mesajlar, bekle]);

  async function gonder(metin: string) {
    const t = metin.trim();
    if (!t || bekle) return;
    const yeni = [...mesajlar, { rol: "ogrenci" as const, metin: t }];
    setMesajlar(yeni);
    setGirdi("");
    setHata("");
    setBekle(true);
    const r = await fetch("/api/asistan", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ mesajlar: yeni.slice(-20) }) });
    const j = await r.json().catch(() => ({ hata: "Yanıt okunamadı." }));
    setBekle(false);
    if (!r.ok) {
      setHata(j.hata ?? "Bir sorun oluştu.");
      setMesajlar(mesajlar);
      setGirdi(t);
      return;
    }
    setMesajlar([...yeni, { rol: "asistan", metin: j.yanit }]);
    setKalan(j.kalan);
  }

  return (
    <div className="kart flex flex-col">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-mavi-50 text-mavi-600"><Ikon ad="mesaj" /></span>
        <div><p className="font-bold">Asistana sor</p><p className="text-xs text-slate-500">Verilerine bakarak cevap verir{kalan !== null ? ` · bugün ${kalan} hakkın kaldı` : ""}</p></div>
      </div>
      <div className="mt-4 max-h-96 min-h-32 space-y-3 overflow-y-auto" aria-live="polite">
        {mesajlar.length === 0 && (
          <div className="flex flex-wrap gap-2">
            {ORNEKLER.map((o) => <button key={o} onClick={() => gonder(o)} className="rounded-2xl bg-mavi-50 px-3 py-2 text-left text-sm text-mavi-700 hover:bg-mavi-100">{o}</button>)}
          </div>
        )}
        {mesajlar.map((m, i) => (
          <div key={i} className={`flex ${m.rol === "ogrenci" ? "justify-end" : ""}`}>
            <p className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm ${m.rol === "ogrenci" ? "bg-dugme text-white" : "bg-mavi-50 text-mavi-900"}`}>{m.metin}</p>
          </div>
        ))}
        {bekle && <p className="w-fit animate-pulse rounded-2xl bg-mavi-50 px-4 py-2.5 text-sm text-slate-500">Düşünüyor…</p>}
        <div ref={alt} />
      </div>
      {hata && <p role="alert" className="mt-3 rounded-2xl bg-pembe px-4 py-2 text-sm text-pembe-koyu">{hata}</p>}
      <form onSubmit={(e) => { e.preventDefault(); gonder(girdi); }} className="mt-4 flex gap-2">
        <input value={girdi} onChange={(e) => setGirdi(e.target.value)} maxLength={2000} placeholder="Bir şey sor…" className="giris-alani" aria-label="Asistana mesaj" />
        <button disabled={bekle || !girdi.trim()} className="btn-ana shrink-0 px-5">Gönder</button>
      </form>
    </div>
  );
}
