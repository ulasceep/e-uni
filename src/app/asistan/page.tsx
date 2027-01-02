import { Suspense } from "react";
import type { Metadata } from "next";
import AsistanSohbet from "@/components/asistan/AsistanSohbet";
import HaftaIzgarasi, { DurumLejant } from "@/components/asistan/HaftaIzgarasi";
import EksikKonular from "@/components/asistan/EksikKonular";
import OneriKartlari from "@/components/asistan/OneriKartlari";
import { aiHazirMi } from "@/lib/ai";
import { analizEt } from "@/lib/asistan";
import { eksikKonular } from "@/lib/eksikKonu";
import type { SoruTipi, Zorluk } from "@/lib/tipler";
import { uyelikGerekli } from "@/lib/uyelik";
import AltMenu, { ASISTAN_MENUSU } from "@/components/AltMenu";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Asistanım · e-üni" };

const ZORLUK: [Zorluk, string][] = [["kolay", "Kolay"], ["orta", "Orta"], ["zor", "Zor"]];
const TIP: [SoruTipi, string][] = [["coktan", "Çoktan seçmeli"], ["dy", "Doğru/Yanlış"], ["klasik", "Klasik"]];

function OranSatiri({ ad, oran, cozulen }: { ad: string; oran: number | null; cozulen: number }) {
  return (
    <li className="text-sm">
      <div className="flex justify-between gap-2"><span>{ad}</span><span className="tabular-nums text-slate-500">{oran === null ? "—" : `%${oran}`} · {cozulen}</span></div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-mavi-50">
        {oran !== null && <div className="h-full rounded-full bg-mavi-500" style={{ width: `${Math.max(oran, 3)}%` }} />}
      </div>
    </li>
  );
}

export default async function AsistanSayfasi() {
  const oturum = await uyelikGerekli("/asistan");
  const a = await analizEt(oturum.kullaniciId);
  const eksikler = await eksikKonular(a, oturum);
  const kartlar = [
    { ad: "Çözülen soru", deger: a.toplamSoru, alt: `Son 7 gün: ${a.son7Gun}` },
    { ad: "Genel başarı", deger: a.genelOran === null ? "—" : `%${a.genelOran}`, alt: "" },
    { ad: "Çalışma serisi", deger: `${a.seri} gün`, alt: "" },
  ];

  return (
    <Suspense>{/* Yavaş bağlantıda sayfanın baştan çizilmesini önler (#418) */}
    <div className="kapsayici py-12">
      <AltMenu ogeler={ASISTAN_MENUSU} aktif="/asistan">
      <h1 className="baslik text-4xl">Durumun</h1>

      <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-4">
        {kartlar.map((k) => (
          <div key={k.ad} className="kart p-4 sm:p-6">
            <p className="text-xs font-bold text-slate-500 sm:text-sm">{k.ad}</p>
            <p className="mt-1 text-2xl font-bold tabular-nums sm:text-3xl">{k.deger}</p>
            {k.alt && <p className="text-xs text-slate-500">{k.alt}</p>}
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
        <section>
          {eksikler.length > 0 && <div className="mb-10"><EksikKonular liste={eksikler} /></div>}
          <h2 className="baslik text-2xl">Öneriler</h2>
          <div className="mt-4"><OneriKartlari oneriler={a.oneriler} sinir={3} /></div>
        </section>
        <aside className="space-y-6">
          {aiHazirMi() ? <AsistanSohbet /> : (
            <div className="kart text-sm text-slate-600"><p className="font-bold text-mavi-900">Asistana sor</p><p className="mt-1">Yakında açılıyor.</p></div>
          )}
          <details className="kart">
            <summary className="cursor-pointer font-bold">Zorluk ve soru tipi</summary>
            <p className="mt-4 text-sm font-bold">Zorluğa göre</p>
            <ul className="mt-3 space-y-3">{ZORLUK.map(([z, ad]) => <OranSatiri key={z} ad={ad} {...a.zorluk[z]} />)}</ul>
            <p className="mt-5 text-sm font-bold">Soru tipine göre</p>
            <ul className="mt-3 space-y-3">{TIP.map(([t, ad]) => <OranSatiri key={t} ad={ad} {...a.tip[t]} />)}</ul>
          </details>
        </aside>
      </div>

      {a.dersler.length > 0 && (
        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="baslik text-2xl">Hafta hafta</h2>
            <DurumLejant />
          </div>
          <div className="mt-4 grid gap-5 md:grid-cols-2">{a.dersler.map((d) => <HaftaIzgarasi key={d.dersId} ders={d} />)}</div>
        </section>
      )}
      </AltMenu>
    </div>
    </Suspense>
  );
}
