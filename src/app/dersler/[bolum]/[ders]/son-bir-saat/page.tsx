import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Yol from "@/components/Yol";
import NotGosterici from "@/components/NotGosterici";
import YazdirDugmesi from "./YazdirDugmesi";
import { bolumGetir, dersGetir, mufredatGetir } from "@/lib/depo";
import { bolumErisimi, profilGerekli } from "@/lib/uyelik";
import { dersHaftaErisimi } from "@/lib/dersErisimi";
import { sonBirSaatParcalari } from "@/lib/sonBirSaat";

export const dynamic = "force-dynamic";

type P = { params: Promise<{ bolum: string; ders: string }>; searchParams: Promise<{ aralik?: string }> };

const ARALIKLAR = {
  vize: { ad: "Vize (1-7. hafta)", ilk: 1, son: 7 },
  final: { ad: "Final (8-14. hafta)", ilk: 8, son: 14 },
  tum: { ad: "Tüm haftalar", ilk: 1, son: 99 },
} as const;
type Aralik = keyof typeof ARALIKLAR;

export async function generateMetadata({ params }: P) {
  const d = await dersGetir((await params).ders);
  return { title: d ? `Son 1 saat · ${d.ad} · e-üni` : "Son 1 saat · e-üni", robots: { index: false } };
}

/** Sınavdan önceki son tekrar: seçilen haftaların özetleri, sınav uyarıları ve akılda tutma ipuçları tek sayfada */
export default async function SonBirSaat({ params, searchParams }: P) {
  const { bolum: bolumId, ders: dersId } = await params;
  const istenen = (await searchParams).aralik;
  const aralik: Aralik = istenen === "final" || istenen === "tum" ? istenen : "vize";
  const oturum = await profilGerekli(`/dersler/${bolumId}/${dersId}/son-bir-saat`);
  const [bolum, ders, mufredat] = await Promise.all([bolumGetir(bolumId), dersGetir(dersId), mufredatGetir(dersId)]);
  if (!bolum || !ders || ders.bolumId !== bolum.id || !bolumErisimi(oturum, bolum.id) || !mufredat) notFound();

  const { ilk, son } = ARALIKLAR[aralik];
  const secili = mufredat.haftalar.filter((h) => h.hafta >= ilk && h.hafta <= son);
  const haftalar = await Promise.all(secili.map(async (h) => {
    const acik = await dersHaftaErisimi(oturum, ders.id, h.hafta);
    const p = acik && h.not ? sonBirSaatParcalari(h.not) : null;
    return { hafta: h.hafta, baslik: h.baslik, acik, md: p && (p.kutular.length || p.bolumler.length) ? [...p.bolumler, ...p.kutular].join("\n\n") : null };
  }));
  const kilitli = haftalar.filter((h) => !h.acik).length;
  const dolu = haftalar.filter((h) => h.md);
  const dersHref = `/dersler/${bolum.id}/${ders.id}`;

  return (
    <Suspense>{/* Yavaş bağlantıda sayfanın baştan çizilmesini önler (#418) */}
    <div className="kapsayici py-10">
      <div className="yazdirmada-gizle"><Yol parcalar={[{ ad: bolum.ad, href: `/dersler/${bolum.id}` }, { ad: ders.ad, href: dersHref }, { ad: "Son 1 saat" }]} /></div>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-mavi-600">{ders.ad} · {ARALIKLAR[aralik].ad}</p>
          <h1 className="baslik text-3xl sm:text-4xl">Sınavdan önceki son 1 saat</h1>
          <p className="mt-2 max-w-2xl text-slate-600">Son tekrar için özetler ve sık yapılan hatalar.</p>
        </div>
        <YazdirDugmesi />
      </div>

      <nav className="yazdirmada-gizle mt-6 flex flex-wrap gap-2" aria-label="Hafta aralığı">
        {(Object.keys(ARALIKLAR) as Aralik[]).map((a) => (
          <Link key={a} href={`?aralik=${a}`} aria-current={a === aralik ? "page" : undefined}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${a === aralik ? "bg-dugme text-white" : "bg-mavi-50 text-mavi-800 hover:bg-mavi-100"}`}>
            {ARALIKLAR[a].ad}
          </Link>
        ))}
      </nav>

      {kilitli > 0 && (
        <p className="yazdirmada-gizle mt-6 max-w-3xl rounded-2xl bg-seftali/60 px-4 py-3 text-sm text-slate-700">
          {kilitli} haftanın notu paketinde açık olmadığı için burada yok. <Link href="/uyelik" className="font-semibold text-mavi-700 underline">Paketleri incele</Link>
        </p>
      )}

      {dolu.length === 0 ? (
        <div className="kart mt-8 text-center">
          <p className="text-lg font-bold">Bu aralık için henüz özet yok</p>
          <p className="mt-1 text-sm text-slate-600">Haftaların notları eklendikçe özetleri burada toplanacak.</p>
          <Link href={dersHref} className="btn-cerceve mt-4 text-sm">Derse dön</Link>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {dolu.map((h) => (
            <section key={h.hafta} className="kart p-6 sm:p-8">
              <h2 className="flex items-center gap-3 text-xl font-bold">
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-base ${h.hafta <= 7 ? "bg-mavi-100 text-mavi-700" : "bg-seftali text-seftali-koyu"}`}>{h.hafta}</span>
                <Link href={`${dersHref}/hafta/${h.hafta}`} className="hover:text-mavi-700 hover:underline">{h.baslik}</Link>
              </h2>
              <div className="mt-4"><NotGosterici md={h.md!} /></div>
            </section>
          ))}
        </div>
      )}
    </div>
    </Suspense>
  );
}
