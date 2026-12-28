import { goster, siteAyarlari } from "@/lib/siteAyarlari";

export const dynamic = "force-dynamic";
export const metadata = { title: "İletişim · e-üni" };

export default async function Iletisim() {
  const a = await siteAyarlari();
  const satirlar: [string, React.ReactNode][] = [
    ["E-posta", a.eposta ? <a href={`mailto:${a.eposta}`} className="text-mavi-600 underline">{a.eposta}</a> : goster("", "e-posta")],
    ["Telefon", a.telefon ? <a href={`tel:${a.telefon.replace(/[^\d+]/g, "")}`} className="text-mavi-600 underline">{a.telefon}</a> : goster("", "telefon")],
    ["Unvan", goster(a.unvan, "Şirket unvanı")],
    ["Adres", goster(a.adres, "adres")],
    ["Vergi", `${goster(a.vergiDairesi, "vergi dairesi")} V.D. ${goster(a.vergiNo, "vergi no")}`],
    ...([["MERSİS", a.mersis], ["KEP", a.kep], ["ETBİS", a.etbis]] as [string, string][]).filter(([, d]) => d),
  ];
  return (
    <div className="kapsayici max-w-3xl py-12">
      <h1 className="baslik text-4xl">İletişim</h1>
      <dl className="kart mt-8 space-y-4">
        {satirlar.map(([ad, d]) => <div key={ad}><dt className="text-sm text-slate-500">{ad}</dt><dd className="font-semibold">{d}</dd></div>)}
      </dl>
    </div>
  );
}
