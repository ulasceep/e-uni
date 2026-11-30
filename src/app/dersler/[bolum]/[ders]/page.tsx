import { notFound } from "next/navigation";
import Yol from "@/components/Yol";
import { bolumGetir, dersGetir, haftaSoruSayilari, mufredatGetir } from "@/lib/depo";
import { aiHazirMi } from "@/lib/ai";
import { adminMi, bolumErisimi, erisimVarMi, profilGerekli, UCRETSIZ_HAFTA } from "@/lib/uyelik";
import { okuldakiAdi } from "@/lib/okulMufredati";
import HaftaSecici from "./HaftaSecici";
import IstekDugmesi from "@/components/IstekDugmesi";
import { bolumIstekleri, istekAnahtari } from "@/lib/icerikIstek";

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
  // Öğrencinin okulunda bu dersin kodu ve adı (okul planı eklenmişse)
  const okulda = adminMi(oturum) ? null : okuldakiAdi(oturum.profil, ders.id);
  const [mufredat, sayilar, istekler] = await Promise.all([mufredatGetir(ders.id), haftaSoruSayilari(ders.id), bolumIstekleri(bolum.id, oturum.kullaniciId)]);
  const istek = istekler.find((i) => i.anahtar === istekAnahtari({ tur: "ders", bolumId: bolum.id, dersId: ders.id, dersAdi: ders.ad }));
  const soruluHaftalar = aiHazirMi() || !mufredat ? null : mufredat.haftalar.map((h) => h.hafta).filter((h) => (sayilar.get(h) ?? 0) > 0);

  return (
    <div className="kapsayici pb-12 pt-6 sm:pt-12">
      <Yol parcalar={[{ ad: bolum.ad, href: `/dersler/${bolum.id}` }, { ad: ders.ad }]} />
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          {okulda ? (
            <p className="text-sm font-semibold text-mavi-600">{okulda.kod} · {Math.ceil(okulda.yy / 2)}. Sınıf · {okulda.yy % 2 ? "Güz" : "Bahar"}{okulda.tur === "S" ? " · Seçmeli" : ""}</p>
          ) : (
            <p className="text-sm font-semibold text-mavi-600">{ders.kod} · {ders.sinif}. Sınıf · {ders.donem}</p>
          )}
          <h1 className="baslik text-3xl sm:text-4xl">{okulda?.ad ?? ders.ad}</h1>
          {okulda && okulda.ad !== ders.ad && <p className="mt-1 text-sm text-slate-600">Bu dersin içerikleri “{ders.ad}” konularına göre hazırlanmıştır.</p>}
        </div>
        {mufredat && adminMi(oturum) && (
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
            <h2 className="baslik text-2xl">Bu dersin içerikleri henüz hazırlanmadı</h2>
            <p className="mt-1 max-w-2xl text-slate-600">
              İhtiyacın varsa “Bu dersi iste”ye bas. İsteğin bize ulaşır; haftalık konu anlatımlarını, soruları ve örnek sınavları hazırlayıp yükleriz, hazır olunca sana haber veririz.
            </p>
            <div className="mt-5">
              <IstekDugmesi govde={{ tur: "ders", dersId: ders.id }} istendi={istek?.benim ?? false} destek={istek?.destek ?? 0} metin="📩 Bu dersi iste" />
            </div>
            <p className="mt-6 text-sm font-semibold text-mavi-700">Dersin konu başlıkları</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {ders.konuBasliklari.map((k) => <li key={k} className="rounded-full bg-mavi-100 px-3 py-1 text-sm text-mavi-800">{k}</li>)}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
