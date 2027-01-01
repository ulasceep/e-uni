import Link from "next/link";
import { Suspense } from "react";
import Ikon from "@/components/Ikon";
import { notFound, redirect } from "next/navigation";
import NotGosterici, { notSayfalari } from "@/components/NotGosterici";
import SayfaliNot from "./SayfaliNot";
import DersVideolari from "@/components/DersVideosu";
import { bolumGetir, dersGetir, dersSorulari, haftaSoruSayilari, mufredatGetir } from "@/lib/depo";
import { aiHazirMi } from "@/lib/ai";
import { haftaOnaylari } from "@/lib/haftaOnayi";
import { bolumErisimi, profilGerekli, erisimVarMi } from "@/lib/uyelik";
import { dersErisimi, dersHaftaErisimi, paketDersleriKilitli } from "@/lib/dersErisimi";
import { TakildimSaglayici } from "@/components/CanliTahta";
import { onkosulKonulari } from "@/lib/eksikKonu";
import OkumaKaydi from "./OkumaKaydi";
import SonKontrol from "./SonKontrol";
import { bitenKonular, dersOzeti } from "@/lib/dersOzeti";
import { haftaKonulari } from "@/lib/konuSorulari";
import IstekDugmesi from "@/components/IstekDugmesi";
import { bolumIstekleri, istekAnahtari } from "@/lib/icerikIstek";

export const dynamic = "force-dynamic";

type P = { params: Promise<{ bolum: string; ders: string; hafta: string }> };

export async function generateMetadata({ params }: P) {
  const { ders: dersId, hafta } = await params;
  const [d, m] = await Promise.all([dersGetir(dersId), mufredatGetir(dersId)]);
  const h = m?.haftalar.find((x) => x.hafta === Number(hafta));
  return { title: d && h ? `${h.baslik} · ${d.ad} · e-üni` : "Ders notu · e-üni", robots: { index: false } };
}

export default async function DersNotu({ params }: P) {
  const { bolum: bolumId, ders: dersId, hafta: haftaMetni } = await params;
  const no = Number(haftaMetni);
  const oturum = await profilGerekli(`/dersler/${bolumId}/${dersId}/hafta/${haftaMetni}`);
  const [bolum, ders, mufredat, sayilar] = await Promise.all([bolumGetir(bolumId), dersGetir(dersId), mufredatGetir(dersId), haftaSoruSayilari(dersId)]);
  if (!bolum || !ders || ders.bolumId !== bolum.id || !bolumErisimi(oturum, bolum.id) || !mufredat) notFound();
  const hafta = mufredat.haftalar.find((h) => h.hafta === no);
  if (!hafta) notFound();
  // Üyeliği olmayan (ya da dersi dönemlik paketinde olmayan) öğrenci yalnızca ücretsiz deneme haftasını okuyabilir.
  // Paketi olan öğrenci satın alma sayfasına değil, ders seçimine (seçimi bitmişse ders sayfasına) döner.
  if (!(await dersHaftaErisimi(oturum, dersId, no))) {
    if (!erisimVarMi(oturum)) redirect("/uyelik?gerekli=1");
    redirect((await paketDersleriKilitli(oturum)) ? `/dersler/${bolumId}/${dersId}` : "/dersler/sec");
  }
  const onaylar = hafta.not ? await haftaOnaylari(ders.id, no, hafta.not) : [];
  const onaylayan = onaylar.flatMap((o) => (o.ad ? [o.ad] : [])).join("; ");
  const sonraki = mufredat.haftalar.find((h) => h.hafta === no + 1);
  const testVar = aiHazirMi() || (sayilar.get(no) ?? 0) > 0;
  const [tamErisim, bitenler, sorular] = await Promise.all([dersErisimi(oturum, ders.id), bitenKonular(oturum.kullaniciId, ders.id), hafta.not ? dersSorulari(ders.id, [no]) : []]);
  const { konular, kontrol } = haftaKonulari(hafta.not ? notSayfalari(hafta.not) : [], sorular);
  const dersHref = `/dersler/${bolum.id}/${ders.id}`;
  const videoYok = !hafta.videolar?.length;
  const videoIstegi = videoYok
    ? (await bolumIstekleri(bolum.id, oturum.kullaniciId)).find((i) => i.anahtar === istekAnahtari({ tur: "video", bolumId: bolum.id, dersId: ders.id, dersAdi: ders.ad, hafta: no }))
    : undefined;

  const onkosullar = hafta.not ? await onkosulKonulari(oturum, ders, no) : [];

  const testHref = testVar ? `/testler?ders=${ders.id}&haftalar=${no}&zorluk=kolay` : undefined;
  const alt = (
    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
      {videoYok && <IstekDugmesi kucuk govde={{ tur: "video", dersId: ders.id, hafta: no }} istendi={videoIstegi?.benim ?? false} destek={videoIstegi?.destek ?? 0} metin="Video iste" />}
      {hafta.not && <Link href={`/icerik-ilkeleri?adres=${encodeURIComponent(`${ders.ad}, ${no}. hafta`)}#bildir`} className="text-xs font-semibold text-slate-500 hover:text-mavi-700 hover:underline">Hata bildir</Link>}
    </div>
  );

  return (
    <>
      <OkumaKaydi dersId={ders.id} hafta={no} />
      {/* Uzun notun parçaları sonradan iner; sınır olmazsa React sayfayı tarayıcıda baştan çizer */}
      <Suspense>
        <TakildimSaglayici dersId={ders.id} hafta={no} onkosullar={onkosullar}>
          <SayfaliNot
            kayit={ders.id}
            hafta={no}
            haftaBaslik={hafta.baslik}
            ders={dersOzeti(ders, mufredat, tamErisim)}
            bitenler={bitenler}
            hesapta
            konular={konular.map((k) => ({ id: k.id, ad: k.baslik, icerik: <NotGosterici md={k.md} />, sorular: k.sorular }))}
            rozet={onaylar.length > 0 && (
              <p className="mt-4 flex items-start gap-1.5 text-sm text-[#daf5ea]">
                <Ikon ad="onay" boyut={16} className="mt-0.5 shrink-0" />
                <span><b className="font-semibold">Bu notu akademisyen kontrol etti</b>{onaylayan && `: ${onaylayan}`}</span>
              </p>
            )}
            // Video notun başında: önce izle, sonra oku
            bas={hafta.videolar && hafta.videolar.length > 0 && <div className="mb-8 border-b border-mavi-100 pb-8"><DersVideolari videolar={hafta.videolar} /></div>}
            son={kontrol.length === 3 && <SonKontrol dersId={ders.id} sorular={kontrol} />}
            alt={alt}
            bos={<>
              <p className="text-lg font-bold">Bu haftanın ders notu hazırlanıyor</p>
              <ul className="mt-4 list-disc space-y-1 pl-6 text-slate-700">{hafta.altKonular.map((a) => <li key={a}>{a}</li>)}</ul>
            </>}
            testHref={testHref}
            sonrakiHafta={sonraki && { href: `${dersHref}/hafta/${sonraki.hafta}`, baslik: `${sonraki.hafta}. ${sonraki.baslik}` }}
          />
        </TakildimSaglayici>
      </Suspense>
    </>
  );
}
