import { notFound } from "next/navigation";
import Ikon from "@/components/Ikon";
import Yol from "@/components/Yol";
import { bolumGetir, dersGetir, mufredatGetir } from "@/lib/depo";
import { bolumErisimi, profilGerekli, UCRETSIZ_HAFTA } from "@/lib/uyelik";
import { dersErisimi, paketDersleriKilitli } from "@/lib/dersErisimi";
import Link from "next/link";
import DersHaritasi from "@/components/ders/DersHaritasi";
import IstekDugmesi from "@/components/IstekDugmesi";
import { bolumIstekleri, istekAnahtari } from "@/lib/icerikIstek";
import { analizEt } from "@/lib/asistan";
import { bitenKonular, dersOzeti } from "@/lib/dersOzeti";

export const dynamic = "force-dynamic";

type P = { params: Promise<{ bolum: string; ders: string }> };

export async function generateMetadata({ params }: P) {
  const d = await dersGetir((await params).ders);
  return { title: d ? `${d.ad} · e-üni` : "Ders bulunamadı · e-üni" };
}

export default async function DersSayfasi({ params }: P) {
  const { bolum: bolumId, ders: dersId } = await params;
  const oturum = await profilGerekli(`/dersler/${bolumId}/${dersId}`);
  const [bolum, ders] = await Promise.all([bolumGetir(bolumId), dersGetir(dersId)]);
  if (!bolum || !ders || ders.bolumId !== bolum.id || !bolumErisimi(oturum, bolum.id)) notFound();
  // Öğrencinin okulunda bu dersin kodu ve adı (okul planı eklenmişse)
  const [mufredat, istekler, tamErisim, bitenler, analiz] = await Promise.all([mufredatGetir(ders.id), bolumIstekleri(bolum.id, oturum.kullaniciId), dersErisimi(oturum, ders.id), bitenKonular(oturum.kullaniciId, ders.id), analizEt(oturum.kullaniciId).catch(() => null)]);
  // Dönemlik üye ama bu ders paketinde değil (ya da paket dersleri henüz seçilmedi)
  const paketDisi = !tamErisim && oturum.uyelik.kapsam === "secili";
  const paketSecildi = paketDisi && (await paketDersleriKilitli(oturum));
  const istek = istekler.find((i) => i.anahtar === istekAnahtari({ tur: "ders", bolumId: bolum.id, dersId: ders.id, dersAdi: ders.ad }));

  const ust = `${ders.sinif}. sınıf · ${ders.donem}`;

  if (mufredat) {
    const cozulenler = (analiz?.dersler.find((d) => d.dersId === ders.id)?.haftalar ?? []).filter((h) => h.cozulen > 0);
    const cozulen = cozulenler.reduce((t, h) => t + h.cozulen, 0);
    return (
      <DersHaritasi ders={dersOzeti(ders, mufredat, tamErisim)} ust={ust} bitenler={bitenler}
        cozulen={cozulen} ortalama={cozulen ? Math.round(cozulenler.reduce((t, h) => t + (h.oran ?? 0) * h.cozulen, 0) / cozulen) : null}
        ozetHref={mufredat.haftalar.some((h) => h.not) ? `/dersler/${bolum.id}/${ders.id}/son-bir-saat` : undefined}
        uyari={paketDisi ? (
          <div className="flex flex-col gap-3 rounded-2xl border-2 border-marka-seftali/40 bg-seftali/50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-700">
              {paketSecildi
                ? <>Bu ders paketinde yok; yalnızca {UCRETSIZ_HAFTA}. haftası açık.</>
                : <>Paketinin {oturum.uyelik.dersSiniri} dersini seç; hepsi tamamen açılır.</>}
            </p>
            <Link href={paketSecildi ? "/uyelik" : "/dersler/sec"} className="btn-ana shrink-0 py-2 text-sm">{paketSecildi ? "Paketleri incele" : "Derslerimi seç"}</Link>
          </div>
        ) : !tamErisim ? (
          <p className="rounded-2xl bg-nane/60 p-3 text-sm text-slate-700">
            <Ikon ad="hediye" boyut={16} className="mr-1 align-[-3px] text-nane-koyu" /><b>{UCRETSIZ_HAFTA}. hafta ücretsiz.</b> <Link href="/uyelik" className="font-bold text-mavi-700 underline">Hepsini aç</Link>
          </p>
        ) : undefined} />
    );
  }

  return (
    <div className="kapsayici pb-12 pt-6 sm:pt-12">
      <Yol parcalar={[{ ad: bolum.ad, href: `/dersler/${bolum.id}` }, { ad: ders.ad }]} />
      <p className="mt-3 text-sm font-semibold text-mavi-600">{ust}</p>
      <h1 className="baslik text-3xl sm:text-4xl">{ders.ad}</h1>
      <div className="kart mt-8">
        <h2 className="baslik text-2xl">Bu ders henüz hazır değil</h2>
        <p className="mt-1 text-slate-600">İste, hazır olunca haber verelim.</p>
        <div className="mt-5">
          <IstekDugmesi govde={{ tur: "ders", dersId: ders.id }} istendi={istek?.benim ?? false} destek={istek?.destek ?? 0} metin="Bu dersi iste" />
        </div>
        <p className="mt-6 text-sm font-semibold text-mavi-700">Konular</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {ders.konuBasliklari.map((k) => <li key={k} className="rounded-full bg-mavi-100 px-3 py-1 text-sm text-mavi-800">{k}</li>)}
        </ul>
      </div>
    </div>
  );
}
