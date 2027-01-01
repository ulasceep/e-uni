"use client";

import Link from "next/link";
import Ikon from "@/components/Ikon";
import Zengin from "@/components/Formul";
import { useBitenler, type Bitenler } from "./bitenler";
import HaftaMenusu, { type DersOzeti } from "./HaftaMenusu";
import DersResmi from "./DersResmi";

const KART = ["bg-[#a9d2ff] text-[#1b3558]", "bg-[#1b3558] text-white", "bg-[#f4a27f] text-[#1b3558]"];

/** Dersin ana sayfası: kaldığı yerden devam, ilerleme ve 14 haftanın konuları */
export default function DersHaritasi({ ders, ust, bitenler, cozulen, ortalama, ozetHref, uyari }: {
  ders: DersOzeti; ust: string; bitenler: Bitenler; cozulen: number; ortalama: number | null; ozetHref?: string; uyari?: React.ReactNode;
}) {
  const { bitti, son } = useBitenler(ders.id, bitenler);
  const bittiMi = (h: number, k: string) => (bitti[h] ?? []).includes(k);
  const tum = ders.haftalar.flatMap((h) => h.konular.map((k) => ({ h, k })));
  const acik = tum.filter((x) => !x.h.kilitli);
  const bitenSayisi = tum.filter((x) => bittiMi(x.h.hafta, x.k.id)).length;
  // Son açılan konudan başlayarak bitmemiş ilk konu
  const sira = Math.max(0, acik.findIndex((x) => x.h.hafta === son?.hafta && x.k.id === son.konu));
  const siradaki = [...acik.slice(sira), ...acik.slice(0, sira)].find((x) => !bittiMi(x.h.hafta, x.k.id)) ?? tum.find((x) => !bittiMi(x.h.hafta, x.k.id)) ?? acik[0];
  const basladi = bitenSayisi > 0 || Boolean(son);

  return (
    <div className="lg:grid lg:grid-cols-[290px_minmax(0,1fr)]">
      <HaftaMenusu ders={ders} bitti={bitti} />
      <div className="min-w-0">
        <section className="bg-[#1b3558] text-white">
          <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-10 sm:px-8 sm:py-14 md:grid-cols-[minmax(0,1fr)_320px]">
            <div>
              <p className="font-semibold text-[#c9e3ff]">{ust}</p>
              <h1 className="mt-2 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{ders.ad}</h1>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                {siradaki && (
                  <Link href={`${ders.href}/hafta/${siradaki.h.hafta}#${siradaki.k.id}`} className="inline-block max-w-full rounded-2xl bg-[#f4a27f] px-6 py-3.5 font-bold text-[#1b3558] transition-colors hover:bg-[#ffb797]">
                    {basladi ? <>Devam et: <Zengin metin={siradaki.k.ad} /></> : "İlk konuya başla"}
                  </Link>
                )}
                {ozetHref && <Link href={ozetHref} className="font-semibold underline underline-offset-4">Son 1 saat özeti</Link>}
              </div>
            </div>
            <DersResmi icerik={ders.icerik} className="hidden w-full rounded-3xl md:block" />
          </div>
        </section>
        <dl className="grid grid-cols-3 bg-[#f4a27f] text-[#1b3558]">
          {[[`${bitenSayisi} / ${tum.length}`, "konu bitti"], [String(cozulen), "soru çözüldü"], [ortalama === null ? "–" : `%${ortalama}`, "test ortalaması"]].map(([d, a]) => (
            <div key={a} className="flex flex-col-reverse justify-end px-4 py-4 sm:px-8 sm:py-5"><dt className="text-sm font-medium">{a}</dt><dd className="text-2xl font-extrabold tabular-nums sm:text-3xl">{d}</dd></div>
          ))}
        </dl>

        <div className="mx-auto max-w-5xl px-4 pb-14 sm:px-8">
          {uyari && <div className="mt-8">{uyari}</div>}
          {[["Vize konuları", ders.haftalar.filter((h) => h.hafta <= 7)], ["Final konuları", ders.haftalar.filter((h) => h.hafta > 7)]].map(([ad, haftalar]) => (
            <section key={ad as string} className="mt-10">
              <h2 className="baslik text-2xl">{ad as string}</h2>
              <ol className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {(haftalar as DersOzeti["haftalar"]).map((h) => {
                  const n = h.konular.filter((k) => bittiMi(h.hafta, k.id)).length, href = `${ders.href}/hafta/${h.hafta}`;
                  return (
                    <li key={h.hafta} id={`hafta-${h.hafta}`} className="flex flex-col overflow-hidden rounded-3xl border border-mavi-100 bg-yuzey shadow-kart">
                      <Link href={href} className={`flex min-h-[7.5rem] items-stretch gap-3 ${KART[(h.hafta - 1) % 3]}`}>
                        <span className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-5">
                          <span className="flex items-center gap-2 text-sm font-semibold">{h.hafta}. hafta{h.kilitli && <><Ikon ad="kilit" boyut={14} /><span className="sr-only">(üyelikle açılır)</span></>}</span>
                          <span className="text-lg font-bold leading-snug">{h.baslik}</span>
                        </span>
                        {h.resim && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={`/sekil/not/${h.resim}`} alt="" loading="lazy" decoding="async" className="my-3 mr-3 w-[42%] shrink-0 self-stretch rounded-xl bg-[#ffffff] object-contain p-1" />
                        )}
                      </Link>
                      <ul className="flex-1 space-y-0.5 p-3 text-sm">
                        {h.konular.length > 0 ? h.konular.map((k) => (
                          <li key={k.id}>
                            <Link href={`${href}#${k.id}`} className="flex items-start gap-2 rounded-lg px-2 py-1 text-slate-700 hover:bg-mavi-50 hover:text-mavi-700">
                              <span aria-hidden className={`mt-[3px] grid h-4 w-4 shrink-0 place-items-center rounded-full ${bittiMi(h.hafta, k.id) ? "bg-nane-koyu text-yuzey" : "border-2 border-mavi-200"}`}>{bittiMi(h.hafta, k.id) && <Ikon ad="onay" boyut={10} />}</span>
                              <span className="min-w-0"><Zengin metin={k.ad} /></span>
                            </Link>
                          </li>
                        )) : h.altKonular.map((a) => <li key={a} className="px-2 py-1 text-slate-600">{a}</li>)}
                      </ul>
                      {h.konular.length > 0 ? (
                        <div className="flex items-center gap-3 px-5 pb-4 text-xs font-semibold tabular-nums text-slate-600">
                          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-mavi-100"><span className="block h-full rounded-full bg-nane-koyu" style={{ width: `${(n / h.konular.length) * 100}%` }} /></span>
                          {n} / {h.konular.length}
                        </div>
                      ) : <p className="px-5 pb-4 text-xs font-semibold text-slate-500">Not hazırlanıyor</p>}
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
