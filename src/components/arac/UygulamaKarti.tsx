"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Ikon from "@/components/Ikon";
import type { AracYeri } from "@/lib/arac/yerler";
import { oku, useArac } from "./AracPenceresi";

/** Uygulamalar sayfasındaki kart: üstte konu, altta aracın adı; dokununca araç açılır. `kilit`: üyelik ya da ders seçimi adresi. */
export default function UygulamaKarti({ yer, konu, hafta, kilit }: { yer: AracYeri; konu?: string; hafta?: number; kilit?: string }) {
  const { ac, acik, pencere } = useArac(yer);
  const [biten, setBiten] = useState(0);
  useEffect(() => { if (!acik) setBiten(oku<number[]>(`arac:${yer.anahtar}`)?.length ?? 0); }, [acik, yer.anahtar]);
  const sinif = "kart flex h-full w-full items-center gap-3 p-4 text-left transition hover:shadow-kabarik";
  const ic = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{konu ?? yer.ad}</span>
        <span className="text-sm text-slate-600">{[hafta && `${hafta}. hafta`, konu && yer.ad].filter(Boolean).join(" · ")}</span>
      </span>
      {kilit ? <Ikon ad="kilit" boyut={18} className="shrink-0 text-slate-500" />
        : biten > 0 && <span className="etiket shrink-0 bg-nane text-nane-koyu"><Ikon ad="onay" boyut={14} className="mr-1 inline align-[-2px]" />{biten}<span className="sr-only"> görev bitti</span></span>}
    </>
  );
  if (kilit) return <Link href={kilit} className={sinif}>{ic}<span className="sr-only">Kilitli</span></Link>;
  return <><button type="button" className={sinif} onClick={ac}>{ic}</button>{pencere}</>;
}
