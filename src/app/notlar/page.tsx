import Link from "next/link";
import type { Metadata } from "next";
import { mufredatGetir, mufredatliDersIdleri, tumBolumler, tumDersler } from "@/lib/depo";
import { bolumErisimi, haftaErisimi, profilGerekli } from "@/lib/uyelik";
import AltMenu, { DERS_MENUSU } from "@/components/AltMenu";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Ders notları · e-üni", robots: { index: false } };

export default async function Notlar() {
  const oturum = await profilGerekli("/notlar");
  const [dersler, bolumler, hazir] = await Promise.all([tumDersler(), tumBolumler(), mufredatliDersIdleri()]);
  const erisilen = dersler.filter((d) => hazir.has(d.id) && bolumErisimi(oturum, d.bolumId));
  const liste = (
    await Promise.all(
      erisilen.map(async (d) => {
        const m = await mufredatGetir(d.id);
        const notlu = (m?.haftalar ?? []).filter((h) => h.not);
        return { d, notlu: notlu.map((h) => ({ hafta: h.hafta, baslik: h.baslik })) };
      }),
    )
  )
    .filter((x) => x.notlu.length)
    .sort((a, b) => a.d.sinif - b.d.sinif || a.d.kod.localeCompare(b.d.kod));
  const bolumAdi = new Map(bolumler.map((b) => [b.id, b.ad]));
  const cokBolum = new Set(liste.map((x) => x.d.bolumId)).size > 1;

  return (
    <div className="kapsayici py-12">
      <AltMenu ogeler={DERS_MENUSU} aktif="/notlar" />
      <span className="etiket bg-nane text-nane-koyu">📖 Ders notları</span>
      <h1 className="baslik mt-4 text-4xl">Konu anlatımları</h1>
      <p className="mt-2 max-w-2xl text-slate-600">Her haftanın konusunu tanımlar, çözümlü örnekler ve özetlerle oku; ardından o haftanın testini çöz.</p>

      {liste.length === 0 ? (
        <div className="kart mt-8 text-center">
          <p className="text-4xl">📝</p>
          <p className="mt-2 text-lg font-bold">Ders notları hazırlanıyor</p>
          <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">Notlar eklendikçe burada ve ders sayfalarında görünecek.</p>
          <Link href="/dersler" className="btn-ana mt-4">Derslere göz at</Link>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {liste.map(({ d, notlu }) => (
            <li key={d.id} className="kart">
              <p className="text-xs font-bold text-mavi-600">{d.kod}{cokBolum ? ` · ${bolumAdi.get(d.bolumId)}` : ""}</p>
              <Link href={`/dersler/${d.bolumId}/${d.id}`} className="mt-0.5 block text-lg font-extrabold hover:text-mavi-700">{d.ad}</Link>
              <p className="text-sm text-slate-500">{notlu.length}/14 haftanın notu hazır</p>
              <ul className="mt-3 space-y-1.5">
                {notlu.map((h) => (
                  <li key={h.hafta}>
                    <Link href={haftaErisimi(oturum, h.hafta) ? `/dersler/${d.bolumId}/${d.id}/hafta/${h.hafta}` : "/uyelik"} className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-mavi-50">
                      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl text-xs font-extrabold ${h.hafta <= 7 ? "bg-lila text-lila-koyu" : "bg-seftali text-seftali-koyu"}`}>{h.hafta}</span>
                      <span className="font-semibold">{h.baslik}</span>
                      <span className="ml-auto text-sm font-bold text-mavi-600">{haftaErisimi(oturum, h.hafta) ? "Oku →" : "🔒"}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
