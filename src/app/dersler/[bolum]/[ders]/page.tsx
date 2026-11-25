import { notFound } from "next/navigation";
import Yol from "@/components/Yol";
import { bolumGetir, dersGetir, haftaSoruSayilari, mufredatGetir } from "@/lib/depo";
import { aiHazirMi } from "@/lib/ai";
import { bolumErisimi, erisimVarMi, profilGerekli, UCRETSIZ_HAFTA } from "@/lib/uyelik";
import HaftaSecici from "./HaftaSecici";

export const dynamic = "force-dynamic";

type P = { params: Promise<{ bolum: string; ders: string }>; searchParams: Promise<{ hafta?: string }> };

export async function generateMetadata({ params }: P) {
  const d = await dersGetir((await params).ders);
  return { title: d ? `${d.ad} · e-üni` : "Ders bulunamadı · e-üni" };
}

export default async function DersSayfasi({ params, searchParams }: P) {
  const { bolum: bolumId, ders: dersId } = await params;
  const istenenHafta = Number((await searchParams).hafta) || undefined;
  const oturum = await profilGerekli(`/dersler/${bolumId}/${dersId}`);
  const [bolum, ders] = await Promise.all([bolumGetir(bolumId), dersGetir(dersId)]);
  if (!bolum || !ders || ders.bolumId !== bolum.id || !bolumErisimi(oturum, bolum.id)) notFound();
  const [mufredat, sayilar] = await Promise.all([mufredatGetir(ders.id), haftaSoruSayilari(ders.id)]);
  const soruluHaftalar = aiHazirMi() || !mufredat ? null : mufredat.haftalar.map((h) => h.hafta).filter((h) => (sayilar.get(h) ?? 0) > 0);

  return (
    <div className="kapsayici py-12">
      <Yol parcalar={[{ ad: bolum.ad, href: `/dersler/${bolum.id}` }, { ad: ders.ad }]} />
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-mavi-600">{ders.kod} · {ders.sinif}. Sınıf · {ders.donem}</p>
          <h1 className="baslik text-4xl">{ders.ad}</h1>
        </div>
        {mufredat && (
          <p className="text-xs text-slate-600">
            {mufredat.kaynak === "ai" ? "AI ile oluşturuldu" : mufredat.kaynak === "editor" ? "Editör tarafından hazırlandı" : "Örnek müfredat"} · {new Date(mufredat.olusturulma).toLocaleDateString("tr-TR")}
          </p>
        )}
      </div>

      <div className="mt-8">
        {mufredat ? (
          <>
            <div className="mb-4 flex gap-4 text-xs text-slate-600">
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-lila-koyu" /> Vize dönemi</span>
              <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-seftali-koyu" /> Final dönemi</span>
            </div>
            <HaftaSecici dersId={ders.id} dersHref={`/dersler/${bolum.id}/${ders.id}`} haftalar={mufredat.haftalar.map(({ not, ...h }) => ({ ...h, notVar: Boolean(not) }))} ilkAcik={mufredat.haftalar.some((h) => h.hafta === istenenHafta) ? istenenHafta : undefined} soruluHaftalar={soruluHaftalar} ucretsizHafta={erisimVarMi(oturum) ? null : UCRETSIZ_HAFTA} />
          </>
        ) : (
          <div className="kart">
            <p className="baslik text-xl">Haftalık müfredat henüz hazırlanmadı</p>
            <p className="mt-1 text-slate-600">Yönetici bu dersin konu başlıklarından AI ile 14 haftalık müfredat oluşturduğunda burada görünecek.</p>
            <p className="mt-5 text-sm font-semibold text-mavi-700">Dersin konu başlıkları</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {ders.konuBasliklari.map((k) => <li key={k} className="rounded-full bg-mavi-100 px-3 py-1 text-sm text-mavi-800">{k}</li>)}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
