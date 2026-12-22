import Link from "next/link";
import type { EksikKonu } from "@/lib/eksikKonu";

/** Zayıf konuların arkasındaki eksik ön koşul: önce buraya dön */
export default function EksikKonular({ liste }: { liste: EksikKonu[] }) {
  return (
    <section>
      <h2 className="baslik text-2xl">Takılmanın asıl nedeni</h2>
      <p className="mt-1 text-sm text-slate-600">Zorlandığın konular önceki konulara dayanır. Aşağıdaki eksikleri kapatmak sonrakileri de kolaylaştırır.</p>
      <ul className="mt-4 space-y-3">
        {liste.map((e) => (
          <li key={e.kok.konuHref} className="kart p-5">
            <p className="text-sm text-slate-600">
              <b className="font-semibold text-mavi-900">{e.takilinan.map((t) => t.baslik).join(", ")}</b>{" "}
              {e.takilinan.length > 1 ? "konularında" : "konusunda"} zorlanıyorsun.{" "}
              {e.tur === "eksik" ? `Bunun temelindeki konuda başarın %${e.kok.oran}:` : "Bunun dayandığı konudan henüz yeterince soru çözmedin, eksik orada olabilir:"}
            </p>
            <p className="mt-2 text-lg font-bold">{e.kok.baslik}</p>
            <p className="text-sm text-slate-500">{e.kok.dersAdi} · {e.kok.hafta}. hafta</p>
            {e.zincir.length > 2 && (
              <ol aria-label="Konuların sırası" className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
                {e.zincir.map((z, i) => (
                  <li key={`${z.dersAdi}${z.hafta}`} className="flex items-center gap-2">{i > 0 && <span aria-hidden>→</span>}<span>{z.baslik}{z.oran !== null && ` (%${z.oran})`}</span></li>
                ))}
              </ol>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {e.tur === "bilinmiyor" && e.kok.testHref
                ? <><Link href={e.kok.testHref} className="btn-ana px-4 py-1.5 text-sm">Kısa testle yokla</Link><Link href={e.kok.konuHref} className="btn-cerceve px-4 py-1.5 text-sm">Konuyu oku</Link></>
                : <><Link href={e.kok.konuHref} className="btn-ana px-4 py-1.5 text-sm">Bu konuya dön</Link>{e.kok.testHref && <Link href={e.kok.testHref} className="btn-cerceve px-4 py-1.5 text-sm">Kolay test çöz</Link>}</>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
