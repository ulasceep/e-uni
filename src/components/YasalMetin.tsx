import { Suspense } from "react";
import type { Bolum } from "@/lib/sozlesme";

/** Yasal metin sayfalarının ortak düzeni: başlık + bölümler (birden çok paragraf madde imiyle) */
export default function YasalMetin({ baslik, bolumler }: { baslik: string; bolumler: Bolum[] }) {
  return (
    <Suspense>{/* Yavaş bağlantıda sayfanın baştan çizilmesini önler (#418) */}
    <div className="kapsayici max-w-3xl py-12">
      <h1 className="baslik text-4xl">{baslik}</h1>
      {bolumler.map(([b, p]) => (
        <section key={b} className="mt-8">
          <h2 className="baslik text-xl">{b}</h2>
          {p.length > 1 ? <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">{p.map((x) => <li key={x}>{x}</li>)}</ul> : <p className="mt-2 whitespace-pre-line text-slate-700">{p[0]}</p>}
        </section>
      ))}
    </div>
    </Suspense>
  );
}
