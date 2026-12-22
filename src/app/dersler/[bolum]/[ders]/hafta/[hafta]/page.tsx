import Link from "next/link";
import Ikon from "@/components/Ikon";
import { notFound, redirect } from "next/navigation";
import Yol from "@/components/Yol";
import NotGosterici, { notBasliklari, notSayfalari } from "@/components/NotGosterici";
import SayfaliNot, { type AraSoru } from "./SayfaliNot";
import DersVideolari from "@/components/DersVideosu";
import { bolumGetir, dersGetir, dersSorulari, haftaSoruSayilari, mufredatGetir } from "@/lib/depo";
import { aiHazirMi } from "@/lib/ai";
import { haftaOnaylari } from "@/lib/haftaOnayi";
import { bolumErisimi, profilGerekli, erisimVarMi } from "@/lib/uyelik";
import { dersHaftaErisimi, paketDersleriKilitli } from "@/lib/dersErisimi";
import OkumaKaydi from "./OkumaKaydi";
import SonKontrol, { type KontrolSorusu } from "./SonKontrol";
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
  const onceki = mufredat.haftalar.find((h) => h.hafta === no - 1);
  const sonraki = mufredat.haftalar.find((h) => h.hafta === no + 1);
  const testVar = aiHazirMi() || (sayilar.get(no) ?? 0) > 0;
  const basliklar = hafta.not ? notBasliklari(hafta.not) : [];
  const sayfalar = hafta.not ? notSayfalari(hafta.not) : [];
  // Sayfalar arasına serpiştirilen "Anladın mı?" soruları: haftanın kolay test soruları (her 3 sayfada bir)
  // Not sonunda da 3 soruluk "Anladın mı?" kontrolü: ara sorulardan sonra kalan kolay (yetmezse orta) sorular
  const araSoruSayisi = Math.floor((sayfalar.length - 1) / 3);
  const SIRA = { kolay: 0, orta: 1, zor: 2 } as const;
  const havuz = hafta.not
    ? (await dersSorulari(ders.id, [no]))
        .filter((s) => s.zorluk !== "zor" && s.tip !== "klasik")
        .sort((x, y) => SIRA[x.zorluk] - SIRA[y.zorluk] || (x.id < y.id ? -1 : 1))
    : [];
  const araSorular: AraSoru[] = havuz.filter((s) => s.zorluk === "kolay").slice(0, araSoruSayisi)
    .map((s) => ({ metin: s.metin, siklar: s.siklar, dogru: s.dogru, aciklama: s.aciklama }));
  const kontrolSorulari: KontrolSorusu[] = havuz.slice(araSorular.length, araSorular.length + 3)
    .map((s) => ({ id: s.id, metin: s.metin, siklar: s.siklar, dogru: s.dogru, aciklama: s.aciklama }));
  const dersHref = `/dersler/${bolum.id}/${ders.id}`;
  const haftaHref = (h: number) => `${dersHref}/hafta/${h}`;
  const videoYok = !hafta.videolar?.length;
  const videoIstegi = videoYok
    ? (await bolumIstekleri(bolum.id, oturum.kullaniciId)).find((i) => i.anahtar === istekAnahtari({ tur: "video", bolumId: bolum.id, dersId: ders.id, dersAdi: ders.ad, hafta: no }))
    : undefined;

  // Okuma sonu: teste geçiş (sayfalı okumada yalnızca son sayfada görünür)
  const okumaSonu = (
            <>
            {kontrolSorulari.length === 3 && <SonKontrol dersId={ders.id} sorular={kontrolSorulari} />}
            <div className="mt-10 rounded-3xl bg-[#1b3558] p-6 text-white">
              <p className="text-lg font-bold">Konuyu bitirdin mi?</p>
              <p className="mt-1 text-sm text-white/85">{testVar ? "Öğrendiklerini bu haftanın sorularıyla hemen test et." : "Bu haftanın soruları çok yakında eklenecek."}</p>
              {testVar && <Link href={`/testler?ders=${ders.id}&haftalar=${no}&zorluk=kolay`} className="mt-4 inline-flex items-center gap-2 rounded-full bg-yuzey px-6 py-2.5 font-semibold text-[#1b3558] transition-colors hover:bg-mavi-50">Bu haftanın testini çöz →</Link>}
            </div>
            </>
          );

  return (
    <div className="kapsayici py-10">
      <OkumaKaydi dersId={ders.id} hafta={no} />
      <Yol parcalar={[{ ad: bolum.ad, href: `/dersler/${bolum.id}` }, { ad: ders.ad, href: dersHref }, { ad: `${no}. hafta` }]} />
      <div className="mt-4 flex items-start gap-4">
        <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-xl font-bold ${no <= 7 ? "bg-mavi-100 text-mavi-700" : "bg-seftali text-seftali-koyu"}`}>{no}</span>
        <div className="min-w-0">
          <p className="text-sm font-bold text-mavi-600">{ders.kod} · {no}. hafta · Ders notu</p>
          <h1 className="baslik text-3xl sm:text-4xl">{hafta.baslik}</h1>
          {onaylar.length > 0 && (
            <p className="mt-2 flex items-start gap-1.5 text-sm text-nane-koyu">
              <Ikon ad="onay" boyut={16} className="mt-0.5 shrink-0" />
              <span><b className="font-semibold">Bu notu akademisyen kontrol etti</b>{onaylayan && `: ${onaylayan}`}</span>
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_300px]">
        <article className="kart min-w-0 p-6 sm:p-10">
          {/* Video notun başında: önce izle, sonra oku */}
          {hafta.videolar && hafta.videolar.length > 0 && <div className="mb-8 border-b border-mavi-100 pb-8"><DersVideolari videolar={hafta.videolar} /></div>}
          {videoYok && (
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-mavi-50 px-4 py-3">
              <p className="text-sm text-slate-700"><b className="text-mavi-900">Bu konunun videosu yok.</b> İstersen konu anlatım videosunu hazırlayalım.</p>
              <IstekDugmesi kucuk govde={{ tur: "video", dersId: ders.id, hafta: no }} istendi={videoIstegi?.benim ?? false} destek={videoIstegi?.destek ?? 0} metin="Videosunu iste" />
            </div>
          )}
          {hafta.not ? (
            <SayfaliNot
              anahtar={`${ders.id}:${no}`}
              sayfalar={sayfalar.map((sf) => <NotGosterici key={sf.baslik} md={sf.md} />)}
              basliklar={sayfalar.map((sf) => sf.baslik)}
              idler={sayfalar.map((sf) => sf.idler)}
              sorular={araSorular}
              son={okumaSonu}
              sonrakiHafta={sonraki && { href: haftaHref(sonraki.hafta), baslik: `${sonraki.hafta}. ${sonraki.baslik}` }}
            />
          ) : (
            <>
              <div className="py-6 text-center">
                <Ikon ad="belge" boyut={32} className="mx-auto text-mavi-600" />
                <p className="mt-2 text-lg font-bold">Bu haftanın ders notu hazırlanıyor</p>
                <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">Şimdilik konu başlıklarına göz atabilir{testVar ? ", haftanın testini çözebilirsin." : "sin."}</p>
                <ul className="mx-auto mt-5 max-w-md list-disc space-y-1 pl-6 text-left text-slate-700">{hafta.altKonular.map((a) => <li key={a}>{a}</li>)}</ul>
              </div>
              {okumaSonu}
            </>
          )}

          {!hafta.not && <nav className="mt-8 grid gap-3 sm:grid-cols-2" aria-label="Haftalar arası geçiş">
            {onceki ? (
              <Link href={haftaHref(onceki.hafta)} className="rounded-2xl border border-mavi-100 p-4 transition hover:border-mavi-300 hover:bg-mavi-50">
                <span className="text-xs font-bold text-slate-500">← Önceki hafta</span>
                <span className="mt-0.5 block font-bold">{onceki.hafta}. {onceki.baslik}</span>
              </Link>
            ) : <span />}
            {sonraki && (
              <Link href={haftaHref(sonraki.hafta)} className="rounded-2xl border border-mavi-100 p-4 text-right transition hover:border-mavi-300 hover:bg-mavi-50">
                <span className="text-xs font-bold text-slate-500">Sonraki hafta →</span>
                <span className="mt-0.5 block font-bold">{sonraki.hafta}. {sonraki.baslik}</span>
              </Link>
            )}
          </nav>}
        </article>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          {basliklar.length > 0 && (
            <div className="kart">
              <p className="text-sm font-bold">Bu notta</p>
              <ol className="mt-2 space-y-1.5 text-sm">
                {basliklar.map((b) => <li key={b.id}><a href={`#${b.id}`} className="text-slate-600 hover:text-mavi-700 hover:underline">{b.metin}</a></li>)}
              </ol>
            </div>
          )}
          <div className="kart">
            <p className="text-sm font-bold">Öğrenme hedefleri</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">{hafta.ogrenmeHedefleri.map((o) => <li key={o}>{o}</li>)}</ul>
            {testVar && <Link href={`/testler?ders=${ders.id}&haftalar=${no}&zorluk=kolay`} className="btn-ana mt-4 w-full text-sm">Testi çöz</Link>}
            <Link href={dersHref} className="btn-cerceve mt-2 w-full text-sm">Tüm haftalar</Link>
            {hafta.not && <Link href={`/icerik-ilkeleri?adres=${encodeURIComponent(`${ders.ad}, ${no}. hafta`)}#bildir`} className="mt-4 block text-center text-xs font-semibold text-slate-500 hover:text-mavi-700 hover:underline">Bu notta hata var</Link>}
          </div>
        </aside>
      </div>
    </div>
  );
}
