"use client";
import Link from "next/link";
import { useState } from "react";

/** KPSS kartı: tek fiyat, düzey (Ön Lisans / Lisans / Ortaöğretim) seçilip ilgili pakete gidilir */
export default function KpssSecici({ secenekler }: { secenekler: { ad: string; href: string }[] }) {
  const [secili, setSecili] = useState(0);
  return (
    <div className="mt-6">
      <div role="radiogroup" aria-label="KPSS düzeyi" className="grid grid-cols-3 gap-1 rounded-xl bg-mavi-50 p-1 text-xs font-semibold">
        {secenekler.map((s, i) => (
          <button key={s.href} type="button" role="radio" aria-checked={secili === i} onClick={() => setSecili(i)}
            className={`rounded-lg px-1 py-2 transition ${secili === i ? "bg-yuzey text-mavi-700 shadow-sm" : "text-slate-600 hover:text-mavi-700"}`}>
            {s.ad}
          </button>
        ))}
      </div>
      <Link href={secenekler[secili].href} className="btn-cerceve mt-3 w-full">Satın al</Link>
    </div>
  );
}
