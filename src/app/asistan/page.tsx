import type { Metadata } from "next";
import Ikon from "@/components/Ikon";
import Link from "next/link";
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
    { ad: "Genel başarı", deger: a.genelOran === null ? "—" : `%${a.genelOran}`, alt: "Puanlanan tüm sorular" },
    { ad: "Çalışma serisi", deger: `${a.seri} gün`, alt: a.seri ? "Seriyi sürdür" : "Bugün bir sınav çöz" },
  ];

  return (
    <div className="kapsayici py-12">
      <AltMenu ogeler={ASISTAN_MENUSU} aktif="/asistan">
      <p className="text-sm font-semibold text-seftali-koyu">Kişisel asistan</p>
      <h1 className="baslik mt-2 text-4xl">Merhaba {oturum.profil.ad}, işte durumun</h1>
      <p className="mt-1 text-slate-600">Çözdüğün sorulara ve baktığın konulara göre güçlü ve zayıf yönlerini çıkardım.</p>

      <Link href="/asistan/notlar" className="kart mt-6 flex flex-wrap items-center gap-4 p-5 transition-colors hover:border-mavi-300">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-mavi-50 text-mavi-600"><Ikon ad="belge" boyut={24} /></span>
        <span className="min-w-0 flex-1">
          <span className="block font-bold text-mavi-900">Yeni: Notlarını yükle, sınava hazır hale gelsin</span>
          <span className="block text-sm text-slate-600">PDF, slayt ya da defter fotoğrafından özet, ezber kartları ve örnek vize.</span>
        </span>
        <span className="btn-ana shrink-0 py-2 text-sm">Not yükle →</span>
      </Link>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {kartlar.map((k) => (
          <div key={k.ad} className="kart">
            <p className="text-sm font-bold text-slate-500">{k.ad}</p>
            <p className="mt-1 text-3xl font-bold tabular-nums">{k.deger}</p>
            <p className="text-xs text-slate-500">{k.alt}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
        <section>
          {eksikler.length > 0 && <div className="mb-10"><EksikKonular liste={eksikler} /></div>}
          <h2 className="baslik text-2xl">Sana önerilerim</h2>
          <div className="mt-4"><OneriKartlari oneriler={a.oneriler} sinir={6} /></div>
        </section>
        <aside className="space-y-6">
          {aiHazirMi() ? <AsistanSohbet /> : (
            <div className="kart text-sm text-slate-600"><p className="font-bold text-mavi-900">Asistana sor</p><p className="mt-1">Sohbet özelliği yakında açılacak. Öneriler ve analizler şimdiden çalışıyor.</p></div>
          )}
          <div className="kart">
            <p className="font-bold">Zorluğa göre</p>
            <ul className="mt-3 space-y-3">{ZORLUK.map(([z, ad]) => <OranSatiri key={z} ad={ad} {...a.zorluk[z]} />)}</ul>
            <p className="mt-5 font-bold">Soru tipine göre</p>
            <ul className="mt-3 space-y-3">{TIP.map(([t, ad]) => <OranSatiri key={t} ad={ad} {...a.tip[t]} />)}</ul>
            <p className="mt-3 text-xs text-slate-400">Başarı oranı · çözülen soru sayısı</p>
          </div>
        </aside>
      </div>

      {a.dersler.length > 0 && (
        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="baslik text-2xl">Hafta hafta durumun</h2>
            <DurumLejant />
          </div>
          <p className="mt-1 text-sm text-slate-500">Bir haftaya tıklayınca o haftadan sınav oluşturabilirsin.</p>
          <div className="mt-4 grid gap-5 md:grid-cols-2">{a.dersler.map((d) => <HaftaIzgarasi key={d.dersId} ders={d} />)}</div>
        </section>
      )}
      </AltMenu>
    </div>
  );
}
