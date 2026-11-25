import Link from "next/link";
import { DURUM_ETIKET, type DersAnalizi, type HaftaDurumu } from "@/lib/asistan";

// Durum hem renk hem simgeyle gösterilir (renk tek başına anlam taşımaz)
const STIL: Record<HaftaDurumu, { sinif: string; simge: string }> = {
  guclu: { sinif: "bg-nane text-nane-koyu", simge: "✓" },
  gelisiyor: { sinif: "bg-limon text-limon-koyu", simge: "~" },
  zayif: { sinif: "bg-pembe text-pembe-koyu", simge: "!" },
  "veri-az": { sinif: "bg-mavi-100 text-mavi-700", simge: "·" },
  baslanmadi: { sinif: "bg-yuzey text-slate-400 ring-1 ring-inset ring-mavi-100", simge: "" },
};

export function DurumLejant() {
  return (
    <ul className="flex flex-wrap gap-3 text-xs text-slate-600">
      {(Object.keys(STIL) as HaftaDurumu[]).map((d) => (
        <li key={d} className="flex items-center gap-1.5"><span className={`grid h-5 w-5 place-items-center rounded-md text-[10px] font-bold ${STIL[d].sinif}`}>{STIL[d].simge}</span>{DURUM_ETIKET[d]}</li>
      ))}
    </ul>
  );
}

export default function HaftaIzgarasi({ ders }: { ders: DersAnalizi }) {
  return (
    <div className="kart">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <Link href={`/dersler/${ders.bolumId}/${ders.dersId}`} className="font-bold hover:text-mavi-600">{ders.kod} · {ders.ad}</Link>
        <span className="text-sm text-slate-500">{ders.cozulen} soru{ders.oran !== null ? ` · genel %${ders.oran}` : ""}</span>
      </div>
      <ol className="mt-4 grid grid-cols-7 gap-1.5">
        {ders.haftalar.map((h) => (
          <li key={h.hafta} className="group relative">
            <Link
              href={`/testler?ders=${ders.dersId}&haftalar=${h.hafta}`}
              aria-label={`${h.hafta}. hafta ${h.baslik}: ${DURUM_ETIKET[h.durum]}${h.oran !== null ? `, %${h.oran}` : ""}, ${h.cozulen} soru`}
              className={`flex aspect-square flex-col items-center justify-center rounded-xl text-xs font-bold transition hover:scale-105 ${STIL[h.durum].sinif}`}
            >
              <span>{h.hafta}</span>
              <span aria-hidden className="text-[10px] leading-none">{STIL[h.durum].simge}</span>
            </Link>
            <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden w-48 -translate-x-1/2 rounded-xl bg-[#1b3558] px-3 py-2 text-xs text-white group-hover:block">
              <b>{h.hafta}. {h.baslik}</b><br />
              {DURUM_ETIKET[h.durum]}{h.oran !== null ? ` · %${h.oran}` : ""} · {h.cozulen} soru · {h.goruntuleme} kez bakıldı
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-2 flex justify-between text-[11px] text-slate-400"><span>Vize: 1-7</span><span>Final: 8-14</span></p>
    </div>
  );
}
