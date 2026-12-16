import Link from "next/link";
import Ikon from "@/components/Ikon";
import { notFound } from "next/navigation";
import Yol from "@/components/Yol";
import AltMenu, { DERS_MENUSU } from "@/components/AltMenu";
import { bolumDersleri, bolumGetir, mufredatliDersIdleri } from "@/lib/depo";
import { adminMi, bolumErisimi, erisimVarMi, profilGerekli, UCRETSIZ_HAFTA } from "@/lib/uyelik";
import { bolumIstekleri, DURUM_ADI, istekAnahtari } from "@/lib/icerikIstek";
import IstekDugmesi from "@/components/IstekDugmesi";
import DersIstekFormu from "@/components/DersIstekFormu";
import { dersSecimi, okulDonemleri, onerilenDersIdleri } from "@/lib/okulMufredati";
import { paketDersleriKilitli } from "@/lib/dersErisimi";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ bolum: string }> }) {
  const b = await bolumGetir((await params).bolum);
  return { title: b ? `${b.ad} · e-üni` : "Bölüm bulunamadı · e-üni" };
}

export default async function BolumSayfasi({ params }: { params: Promise<{ bolum: string }> }) {
  const { bolum: bolumId } = await params;
  const oturum = await profilGerekli(`/dersler/${bolumId}`);
  const bolum = await bolumGetir(bolumId);
  if (!bolum || !bolumErisimi(oturum, bolum.id)) notFound();

  const admin = adminMi(oturum);
  const [katalog, hazir, istekler, secim] = await Promise.all([
    bolumDersleri(bolum.id), mufredatliDersIdleri(), bolumIstekleri(bolum.id, oturum.kullaniciId),
    admin ? Promise.resolve(null) : dersSecimi(oturum.kullaniciId),
  ]);
  const donemlik = !admin && oturum.uyelik.kapsam === "secili";
  const paketKilitli = donemlik && (await paketDersleriKilitli(oturum));
  // Okul planı olan öğrencide dersler okulun dönemlerine göre gruplanır (yalnızca sıralama; liste öğrencinin seçimi)
  const okulYy = admin ? new Map<string, number>() : okulDonemleri(oturum.profil, katalog);
  // Öğrenci kendi seçtiği dersleri görür; henüz seçmediyse okul planından önerilenleri (yönetici tüm kataloğu)
  const secili = new Set(admin ? katalog.map((d) => d.id) : secim ?? onerilenDersIdleri(oturum.profil, katalog));
  const dersler = katalog.filter((d) => secili.has(d.id)).map((d) => {
    const yy = okulYy.get(d.id);
    return yy ? { ...d, sinif: Math.ceil(yy / 2), donem: (yy % 2 ? "Güz" : "Bahar") as "Güz" | "Bahar" } : d;
  }).sort((a, b) => a.sinif - b.sinif || (a.donem === b.donem ? 0 : a.donem === "Güz" ? -1 : 1));
  const secimYok = !admin && secim === null && katalog.length > 0;
  const istekHaritasi = new Map(istekler.map((i) => [i.anahtar, i]));
  const dersIstegi = (dersId: string, dersAdi: string) => istekHaritasi.get(istekAnahtari({ tur: "ders", bolumId: bolum.id, dersId, dersAdi }));
  // Katalogda olmayan, öğrencilerin adını yazarak istediği dersler
  const yazilanIstekler = istekler.filter((i) => i.tur === "ders" && !i.dersId);

  // İçeriği hazır dersler: uzun dönem listesinde aranmasın diye en üstte kısayol olarak gösterilir
  const hazirDersler = dersler.filter((d) => hazir.has(d.id));

  const gruplar = new Map<string, typeof dersler>();
  for (const d of dersler) {
    const anahtar = `${d.sinif}. Sınıf · ${d.donem}`;
    gruplar.set(anahtar, [...(gruplar.get(anahtar) ?? []), d]);
  }

  return (
    <div className="kapsayici pb-12 pt-6 sm:pt-12">
      {adminMi(oturum) && <Yol parcalar={[{ ad: "Dersler", href: "/dersler" }, { ad: bolum.ad }]} />}
      <AltMenu ogeler={admin ? [] : DERS_MENUSU} aktif="/dersler">
      <p className="mt-3 text-sm font-semibold text-mavi-600">{bolum.duzey === "onlisans" ? "Önlisans · 2 yıllık program" : "Lisans programı"}</p>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="baslik text-3xl sm:text-4xl">{bolum.ad}</h1>
        {!admin && katalog.length > 0 && !secimYok && !(donemlik && !paketKilitli) && <Link href="/dersler/sec" className="btn-cerceve py-2 text-sm">{paketKilitli ? "Paket derslerim" : "Derslerimi düzenle"}</Link>}
      </div>
      {donemlik && !paketKilitli && katalog.length > 0 && (
        <div className="mt-4 flex max-w-2xl flex-col gap-3 rounded-2xl border-2 border-marka-seftali/40 bg-seftali/50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-700"><b>Paketinin {oturum.uyelik.dersSiniri} dersini seç.</b> Bu dönem aldığın dersleri seçip onayladığında o dersler tamamen açılır.</p>
          <Link href="/dersler/sec" className="btn-ana shrink-0 py-2 text-sm">Derslerimi seç</Link>
        </div>
      )}
      {secimYok && !donemlik && (
        <div className="mt-4 flex max-w-2xl flex-col gap-3 rounded-2xl border-2 border-marka-seftali/40 bg-seftali/50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-700"><b>Derslerini seç.</b> Şimdilik okulunun planına göre önerdiğimiz dersleri görüyorsun; aldığın dersleri işaretle, liste tam sana göre olsun.</p>
          <Link href="/dersler/sec" className="btn-ana shrink-0 py-2 text-sm">Derslerimi seç</Link>
        </div>
      )}
      {!erisimVarMi(oturum) && dersler.length > 0 && (
        <p className="mt-4 max-w-2xl rounded-2xl bg-nane/60 px-4 py-3 text-sm text-slate-700">
          <Ikon ad="hediye" boyut={16} className="mr-1 align-[-3px] text-nane-koyu" />Her dersin <b>{UCRETSIZ_HAFTA}. haftası ücretsiz.</b> Tüm haftalar için <a href="/uyelik" className="font-bold text-mavi-700 underline">üyelik</a>.
        </p>
      )}

      {(bolum.id === "hemsirelik" || bolum.id === "ebelik") && (
        <Link href="/alistirma/doz-hesaplama" className="mt-4 flex max-w-2xl items-center justify-between gap-3 rounded-2xl border border-mavi-100 bg-yuzey p-4 transition hover:border-mavi-300 hover:bg-mavi-50">
          <span>
            <b className="block text-mavi-900">İlaç dozu hesaplama alıştırması</b>
            <span className="text-sm text-slate-600">Damla hızı, pompa, tablet, mg/kg, flakon: sınırsız soru, adım adım çözüm</span>
          </span>
          <span aria-hidden className="font-bold text-mavi-700">→</span>
        </Link>
      )}

      {katalog.length === 0 && (
        <div className="kart mt-8">
          <Ikon ad="kitap" boyut={32} className="text-mavi-600" />
          <h2 className="baslik mt-2 text-2xl">Bu bölümün dersleri isteğe göre hazırlanıyor</h2>
          <p className="mt-1 max-w-2xl text-slate-600">
            İhtiyacın olan dersin adını yaz ve “Dersi iste”ye bas. İsteğin bize ulaşır; dersi konu anlatımı ve sorularıyla hazırlayıp buraya yükleriz, hazır olunca sana haber veririz.
          </p>
          <div className="mt-5 max-w-2xl"><DersIstekFormu /></div>
        </div>
      )}

      {hazirDersler.length > 0 && (
        <section className="mt-6" aria-labelledby="hazir-baslik">
          <h2 id="hazir-baslik" className="text-sm font-bold text-slate-600">Çalışmaya hazır dersler</h2>
          <ul className="mt-2 flex gap-2 overflow-x-auto pb-1">
            {hazirDersler.map((d) => (
              <li key={d.id} className="shrink-0">
                <Link href={`/dersler/${bolum.id}/${d.id}`} className="flex items-center gap-2 rounded-2xl bg-dugme px-4 py-2.5 font-bold text-white shadow-kabarik transition hover:bg-dugme-koyu">
                  {d.ad} <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {[...gruplar.entries()].map(([grup, liste]) => (
        <section key={grup} className="mt-10">
          <h2 className="baslik border-b-2 border-mavi-100 pb-2 text-xl">{grup}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {liste.map((d) => (
              <li key={d.id}>
                <Link href={`/dersler/${bolum.id}/${d.id}`} className="kart flex items-center justify-between gap-3 p-4 transition hover:shadow-kabarik">
                  <span>
                    <span className="block text-xs font-semibold text-slate-600">{d.kod}</span>
                    <span className="font-semibold">{d.ad}</span>
                  </span>
                  {hazir.has(d.id) ? (
                    <span className="etiket shrink-0 bg-nane text-nane-koyu">Hazır</span>
                  ) : dersIstegi(d.id, d.ad) ? (
                    <span className="etiket shrink-0 bg-limon text-limon-koyu">{dersIstegi(d.id, d.ad)!.benim ? "İstedin" : `${dersIstegi(d.id, d.ad)!.destek} istek`}</span>
                  ) : adminMi(oturum) ? (
                    // Henüz içeriği olmayan ders: yalnızca yönetici görür
                    <span className="etiket shrink-0 bg-mavi-50 text-mavi-700">İçerik yok</span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {!admin && katalog.length > 0 && dersler.length === 0 && !secimYok && (
        <div className="kart mt-8 text-center">
          <p className="font-bold">Henüz ders seçmedin.</p>
          <Link href="/dersler/sec" className="btn-ana mt-4">Derslerimi seç</Link>
        </div>
      )}

      {(katalog.length > 0 || yazilanIstekler.length > 0) && (
        <section className="mt-12" aria-labelledby="istekler-baslik">
          <h2 id="istekler-baslik" className="baslik border-b-2 border-mavi-100 pb-2 text-xl">{katalog.length ? "Aradığın ders listede yok mu?" : "Bölümünden istenen dersler"}</h2>
          {katalog.length > 0 && <div className="mt-4 max-w-2xl"><DersIstekFormu ornek="Seçmeli bir ders adı" /></div>}
          {yazilanIstekler.length > 0 && (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {yazilanIstekler.map((i) => (
                <li key={i.anahtar} className="kart flex flex-col gap-3 p-4">
                  <span className="flex items-start justify-between gap-2">
                    <span className="font-semibold">{i.dersAdi}</span>
                    <span className={`etiket shrink-0 ${i.durum === "yayinda" ? "bg-nane text-nane-koyu" : i.durum === "hazirlaniyor" ? "bg-mavi-100 text-mavi-700" : "bg-limon text-limon-koyu"}`}>{DURUM_ADI[i.durum]}</span>
                  </span>
                  {i.durum !== "yayinda" && <IstekDugmesi kucuk govde={{ tur: "ders", dersAdi: i.dersAdi }} istendi={i.benim} destek={i.destek} metin="Ben de istiyorum" />}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
      </AltMenu>
    </div>
  );
}
