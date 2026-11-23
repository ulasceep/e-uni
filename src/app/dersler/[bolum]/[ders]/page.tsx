import { notFound } from "next/navigation";
import Yol from "@/components/Yol";
import { bolumGetir, dersGetir, mufredatGetir } from "@/lib/depo";
import HaftaSecici from "./HaftaSecici";

export const dynamic = "force-dynamic";

type P = { params: Promise<{ bolum: string; ders: string }> };

export async function generateMetadata({ params }: P) {
  const d = await dersGetir((await params).ders);
  return { title: d ? `${d.ad} · e-üni` : "Ders bulunamadı · e-üni" };
}

export default async function DersSayfasi({ params }: P) {
  const { bolum: bolumId, ders: dersId } = await params;
  const [bolum, ders] = await Promise.all([bolumGetir(bolumId), dersGetir(dersId)]);
  if (!bolum || !ders || ders.bolumId !== bolum.id) notFound();
  const mufredat = await mufredatGetir(ders.id);

  return (
    <div className="kapsayici py-12">
      <Yol parcalar={[{ ad: "Dersler", href: "/dersler" }, { ad: bolum.ad, href: `/dersler/${bolum.id}` }, { ad: ders.ad }]} />
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-altin-600">{ders.kod} · {ders.sinif}. Sınıf · {ders.donem}</p>
          <h1 className="font-serif text-4xl font-bold">{ders.ad}</h1>
        </div>
        {mufredat && (
          <p className="text-xs text-lacivert-400">
            {mufredat.kaynak === "ai" ? "AI ile oluşturuldu" : "Örnek müfredat"} · {new Date(mufredat.olusturulma).toLocaleDateString("tr-TR")}
          </p>
        )}
      </div>

      <div className="mt-8">
        {mufredat ? (
          <>
            <div className="mb-4 flex gap-4 text-xs text-lacivert-700">
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-lacivert-800" /> Vize dönemi</span>
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-altin-500" /> Final dönemi</span>
            </div>
            <HaftaSecici dersId={ders.id} haftalar={mufredat.haftalar} />
          </>
        ) : (
          <div className="kart">
            <p className="font-serif text-xl font-bold">Haftalık müfredat henüz hazırlanmadı</p>
            <p className="mt-1 text-lacivert-700">Yönetici bu dersin konu başlıklarından AI ile 14 haftalık müfredat oluşturduğunda burada görünecek.</p>
            <p className="mt-5 text-sm font-semibold text-lacivert-600">Dersin konu başlıkları</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {ders.konuBasliklari.map((k) => <li key={k} className="rounded-full bg-krem-100 px-3 py-1 text-sm">{k}</li>)}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
