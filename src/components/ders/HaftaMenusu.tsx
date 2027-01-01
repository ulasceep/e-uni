import Link from "next/link";
import Ikon from "@/components/Ikon";
import Zengin from "@/components/Formul";
import type { Bitenler } from "./bitenler";

export type HaftaOzeti = { hafta: number; baslik: string; kilitli: boolean; konular: { id: string; ad: string }[]; altKonular: string[]; resim?: string };
export type DersOzeti = { id: string; ad: string; href: string; icerik: string; haftalar: HaftaOzeti[] };

/** Haftanın numarası, çevresinde biten konu oranı */
export function Halka({ h, biten }: { h: HaftaOzeti; biten: number }) {
  const oran = h.konular.length ? biten / h.konular.length : 0;
  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full" style={{ background: `conic-gradient(rgb(var(--nane-koyu)) ${oran * 360}deg, rgb(var(--mavi-200)) 0)` }}>
      <span className={`grid h-[26px] w-[26px] place-items-center rounded-full text-xs font-bold tabular-nums ${oran === 1 ? "bg-nane-koyu text-yuzey" : "bg-yuzey text-mavi-900"}`}>
        {oran === 1 ? <Ikon ad="onay" boyut={14} /> : h.hafta}
      </span>
    </span>
  );
}

/** Solda duran hafta listesi; açık haftanın konuları altında sıralanır. Telefonda kapalı gelen bir kutudur. */
export default function HaftaMenusu({ ders, bitti, hafta, konu }: { ders: DersOzeti; bitti: Bitenler; hafta?: number; konu?: string }) {
  const liste = (
    <nav aria-label="Haftalar ve konular">
      <Link href={ders.href} aria-current={hafta ? undefined : "page"} className={`block rounded-xl px-3 py-2 font-bold ${hafta ? "text-mavi-900 hover:bg-mavi-100" : "bg-marka-seftali/25 text-mavi-900"}`}>{ders.ad}</Link>
      <ol className="mt-2 space-y-0.5">
        {ders.haftalar.map((h) => {
          const acik = h.hafta === hafta, b = bitti[h.hafta] ?? [];
          return (
            <li key={h.hafta}>
              <Link href={`${ders.href}/hafta/${h.hafta}`} aria-current={acik ? "true" : undefined} className={`flex items-center gap-2.5 rounded-xl px-2 py-1.5 text-sm font-semibold leading-snug hover:bg-mavi-100 ${acik ? "text-mavi-900" : "text-slate-600"}`}>
                <Halka h={h} biten={h.konular.filter((k) => b.includes(k.id)).length} />
                <span className="min-w-0 flex-1">{h.baslik}</span>
                {h.kilitli && <><Ikon ad="kilit" boyut={14} className="text-slate-500" /><span className="sr-only">(üyelikle açılır)</span></>}
              </Link>
              {acik && h.konular.length > 0 && (
                <ol className="mb-2 ml-6 mt-1 space-y-0.5 border-l-2 border-mavi-200 pl-3">
                  {h.konular.map((k) => (
                    <li key={k.id}>
                      <a href={`#${k.id}`} aria-current={k.id === konu ? "step" : undefined} className={`flex items-start gap-1.5 rounded-lg px-2.5 py-1.5 text-sm leading-snug ${k.id === konu ? "bg-marka-seftali/25 font-semibold text-mavi-900" : "text-slate-600 hover:bg-mavi-100"}`}>
                        <span className="min-w-0 flex-1"><Zengin metin={k.ad} /></span>
                        {b.includes(k.id) && <><Ikon ad="onay" boyut={14} className="mt-0.5 text-nane-koyu" /><span className="sr-only">(bitti)</span></>}
                      </a>
                    </li>
                  ))}
                </ol>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
  return (
    <>
      <details className="group border-b border-mavi-100 bg-yuzey lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-bold sm:px-6 [&::-webkit-details-marker]:hidden">Haftalar ve konular<span aria-hidden className="text-slate-500 group-open:rotate-45">+</span></summary>
        <div className="max-h-[65vh] overflow-y-auto px-3 pb-4 sm:px-5">{liste}</div>
      </details>
      <aside className="hidden border-r border-mavi-100 bg-yuzey/70 lg:block">
        <div className="sticky top-[68px] max-h-[calc(100vh-68px)] overflow-y-auto overscroll-contain px-3 py-5">{liste}</div>
      </aside>
    </>
  );
}
