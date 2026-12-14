import { notFound } from "next/navigation";
import Yol from "@/components/Yol";
import { bolumGetir, dersGetir, mufredatGetir } from "@/lib/depo";
import { adminMi, bolumErisimi, profilGerekli, UCRETSIZ_HAFTA } from "@/lib/uyelik";
import { dersErisimi, paketDersleriKilitli } from "@/lib/dersErisimi";
import Link from "next/link";
import HaftaSecici from "./HaftaSecici";
import IstekDugmesi from "@/components/IstekDugmesi";
import { bolumIstekleri, istekAnahtari } from "@/lib/icerikIstek";
import { analizEt } from "@/lib/asistan";
import { sql } from "@/lib/db";

/** Öğrencinin bu dersteki haftalık ilerlemesi: notu açtığı haftalar ve test başarısı */
async function haftaIlerlemesi(kullaniciId: string, dersId: string) {
  const [okunan, analiz] = await Promise.all([
    sql()<{ hafta: number }[]>`select hafta from konu_goruntulemeler where kullanici_id = ${kullaniciId} and ders_id = ${dersId} and tur = 'not'`.catch(() => []),
    analizEt(kullaniciId).catch(() => null),
  ]);
  const okunanlar = new Set(okunan.map((r) => r.hafta));
  const test = new Map((analiz?.dersler.find((d) => d.dersId === dersId)?.haftalar ?? []).map((h) => [h.hafta, { oran: h.oran, cozulen: h.cozulen }]));
  return (hafta: number) => ({ okundu: okunanlar.has(hafta), oran: test.get(hafta)?.oran ?? null, cozulen: test.get(hafta)?.cozulen ?? 0 });
}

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
  const [mufredat, istekler, tamErisim, ilerleme] = await Promise.all([mufredatGetir(ders.id), bolumIstekleri(bolum.id, oturum.kullaniciId), dersErisimi(oturum, ders.id), haftaIlerlemesi(oturum.kullaniciId, ders.id)]);
  // Dönemlik üye ama bu ders paketinde değil (ya da paket dersleri henüz seçilmedi)
  const paketDisi = !tamErisim && oturum.uyelik.kapsam === "secili";
  const paketSecildi = paketDisi && (await paketDersleriKilitli(oturum));
  const istek = istekler.find((i) => i.anahtar === istekAnahtari({ tur: "ders", bolumId: bolum.id, dersId: ders.id, dersAdi: ders.ad }));

  return (
    <div className="kapsayici pb-12 pt-6 sm:pt-12">
      <Yol parcalar={[{ ad: bolum.ad, href: `/dersler/${bolum.id}` }, { ad: ders.ad }]} />
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-mavi-600">{ders.sinif}. Sınıf · {ders.donem}</p>
          <h1 className="baslik text-3xl sm:text-4xl">{ders.ad}</h1>
        </div>
        {mufredat && adminMi(oturum) && (
          <p className="text-xs text-slate-600">
            {mufredat.kaynak === "ai" ? "AI ile oluşturuldu" : mufredat.kaynak === "editor" ? "Editör tarafından hazırlandı" : "Örnek müfredat"} · {new Date(mufredat.olusturulma).toLocaleDateString("tr-TR")}
          </p>
        )}
      </div>

      {paketDisi && (
        <div className="mt-6 flex max-w-3xl flex-col gap-3 rounded-2xl border-2 border-marka-seftali/40 bg-seftali/50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-700">
            {paketSecildi
              ? <>Bu ders <b>paketindeki {oturum.uyelik.dersSiniri} dersten biri değil</b>; yalnızca {UCRETSIZ_HAFTA}. haftası açık. Bölümünün tüm dersleri için yıllık pakete geçebilirsin.</>
              : <>Paketin <b>seçeceğin {oturum.uyelik.dersSiniri} dersi</b> açar. Derslerini seçip onaylayınca bu dersler tamamen açılır.</>}
          </p>
          <Link href={paketSecildi ? "/uyelik" : "/dersler/sec"} className="btn-ana shrink-0 py-2 text-sm">{paketSecildi ? "Paketleri incele" : "Derslerimi seç"}</Link>
        </div>
      )}

      <div className="mt-8">
        {mufredat ? (
          <>
            <HaftaSecici dersId={ders.id} dersHref={`/dersler/${bolum.id}/${ders.id}`} haftalar={mufredat.haftalar.map(({ not, ...h }) => ({ ...h, notVar: Boolean(not), ...ilerleme(h.hafta) }))} ilkAcik={mufredat.haftalar.some((h) => h.hafta === istenenHafta) ? istenenHafta : undefined} ucretsizHafta={tamErisim ? null : UCRETSIZ_HAFTA} />
          </>
        ) : (
          <div className="kart">
            <h2 className="baslik text-2xl">Bu dersin içerikleri henüz hazırlanmadı</h2>
            <p className="mt-1 max-w-2xl text-slate-600">
              İhtiyacın varsa “Bu dersi iste”ye bas. İsteğin bize ulaşır; haftalık konu anlatımlarını, soruları ve örnek sınavları hazırlayıp yükleriz, hazır olunca sana haber veririz.
            </p>
            <div className="mt-5">
              <IstekDugmesi govde={{ tur: "ders", dersId: ders.id }} istendi={istek?.benim ?? false} destek={istek?.destek ?? 0} metin="Bu dersi iste" />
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
