import Link from "next/link";
import { notFound } from "next/navigation";
import Yol from "@/components/Yol";
import { bolumDersleri, bolumGetir, mufredatliDersIdleri } from "@/lib/depo";
import { adminMi, bolumErisimi, erisimVarMi, profilGerekli, UCRETSIZ_HAFTA } from "@/lib/uyelik";
import { bolumIstekleri, DURUM_ADI, istekAnahtari } from "@/lib/icerikIstek";
import IstekDugmesi from "@/components/IstekDugmesi";
import DersIstekFormu from "@/components/DersIstekFormu";
import { ogrencininPlani, yariyilDonem, yariyilSinif } from "@/lib/okulMufredati";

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

  const [dersler, hazir, istekler, okul] = await Promise.all([
    bolumDersleri(bolum.id), mufredatliDersIdleri(), bolumIstekleri(bolum.id, oturum.kullaniciId),
    // Öğrencinin kendi üniversitesinin ders planı (yönetici genel listeyi görür)
    !adminMi(oturum) && oturum.profil.bolumId === bolum.id ? ogrencininPlani(oturum.profil) : Promise.resolve(null),
  ]);
  const istekHaritasi = new Map(istekler.map((i) => [i.anahtar, i]));
  const dersIstegi = (dersId: string, dersAdi: string) => istekHaritasi.get(istekAnahtari({ tur: "ders", bolumId: bolum.id, dersId, dersAdi }));
  // Ders listesinde olmayan, öğrencilerin adını yazarak istediği dersler
  // (okul planındaki dersler kendi satırlarında gösterildiği için burada tekrar edilmez)
  const plandakiAnahtarlar = new Set((okul?.dersler ?? []).map((d) => istekAnahtari({ tur: "ders", bolumId: bolum.id, dersAdi: d.ad })));
  const yazilanIstekler = istekler.filter((i) => i.tur === "ders" && !i.dersId && !plandakiAnahtarlar.has(i.anahtar));

  // İçeriği hazır dersler: uzun dönem listesinde aranmasın diye en üstte kısayol olarak gösterilir
  const hazirDersler = (okul ? okul.dersler.flatMap((d) => (d.ders ? [d.ders] : [])) : dersler)
    .filter((d, i, l) => hazir.has(d.id) && l.findIndex((x) => x.id === d.id) === i);

  const gruplar = new Map<string, typeof dersler>();
  for (const d of okul ? [] : dersler) {
    const anahtar = `${d.sinif}. Sınıf · ${d.donem}`;
    gruplar.set(anahtar, [...(gruplar.get(anahtar) ?? []), d]);
  }

  return (
    <div className="kapsayici pb-12 pt-6 sm:pt-12">
      {adminMi(oturum) && <Yol parcalar={[{ ad: "Dersler", href: "/dersler" }, { ad: bolum.ad }]} />}
      <p className="mt-3 text-sm font-semibold text-mavi-600">{bolum.duzey === "onlisans" ? "Önlisans · 2 yıllık program" : "Lisans programı"}</p>
      <h1 className="baslik text-3xl sm:text-4xl">{bolum.ad}</h1>
      {!erisimVarMi(oturum) && dersler.length > 0 && (
        <p className="mt-4 max-w-2xl rounded-2xl bg-nane/60 px-4 py-3 text-sm text-slate-700">
          🎁 Her dersin <b>{UCRETSIZ_HAFTA}. haftası ücretsiz.</b> Tüm haftalar için <a href="/uyelik" className="font-bold text-mavi-700 underline">üyelik</a>.
        </p>
      )}

      {dersler.length === 0 && (
        <div className="kart mt-8">
          <p className="text-4xl" aria-hidden>📚</p>
          <h2 className="baslik mt-2 text-2xl">Bu bölümün dersleri isteğe göre hazırlanıyor</h2>
          <p className="mt-1 max-w-2xl text-slate-600">
            İhtiyacın olan dersin adını yaz ve “Dersi iste”ye bas. İsteğin bize ulaşır; dersi konu anlatımı ve sorularıyla hazırlayıp buraya yükleriz, hazır olunca sana haber veririz.
          </p>
          <div className="mt-5 max-w-2xl"><DersIstekFormu /></div>
        </div>
      )}

      {okul && (
        <p className="mt-2 text-sm text-slate-600">
          <b className="text-slate-800">{okul.plan.universite}</b> ders planına göre ·{" "}
          <a href={okul.plan.kaynak} target="_blank" rel="noopener noreferrer" title={okul.plan.plan ?? undefined} className="font-semibold text-mavi-700 underline">resmi plan ↗</a>
        </p>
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
      {okul && [...new Set(okul.dersler.map((d) => d.yy))].sort((a, b) => a - b).map((yy) => {
        const zorunlu = okul.dersler.filter((d) => d.yy === yy && d.tur === "Z");
        const secmeli = okul.dersler.filter((d) => d.yy === yy && d.tur === "S");
        const kart = (d: (typeof okul.dersler)[number]) => {
          const ust = <span className="block text-xs font-semibold text-slate-600">{d.kod}{d.tur === "S" ? " · Seçmeli" : ""}</span>;
          if (d.ders) {
            const istek = dersIstegi(d.ders.id, d.ders.ad);
            return (
              <li key={`${d.kod}-${d.ad}`}>
                <Link href={`/dersler/${bolum.id}/${d.ders.id}`} className="kart flex h-full items-center justify-between gap-3 p-4 transition hover:shadow-kabarik">
                  <span>{ust}<span className="font-semibold">{d.ad}</span></span>
                  {hazir.has(d.ders.id) ? <span className="etiket shrink-0 bg-nane text-nane-koyu">Hazır</span>
                    : istek ? <span className="etiket shrink-0 bg-limon text-limon-koyu">{istek.benim ? "İstedin" : `${istek.destek} istek`}</span> : null}
                </Link>
              </li>
            );
          }
          // Sitede henüz karşılığı olmayan ders: adıyla istenebilir
          const istek = istekHaritasi.get(istekAnahtari({ tur: "ders", bolumId: bolum.id, dersAdi: d.ad }));
          return (
            <li key={`${d.kod}-${d.ad}`} className="kart flex h-full flex-col justify-between gap-3 p-4">
              <span>{ust}<span className="font-semibold">{d.ad}</span></span>
              {istek?.durum !== "yayinda" && <IstekDugmesi kucuk govde={{ tur: "ders", dersAdi: d.ad }} istendi={istek?.benim ?? false} destek={istek?.destek ?? 0} metin="Bu dersi iste" />}
            </li>
          );
        };
        return (
          <section key={yy} className="mt-10">
            <h2 className="baslik border-b-2 border-mavi-100 pb-2 text-xl">{yariyilSinif(yy)}. Sınıf · {yariyilDonem(yy)} <span className="text-base font-semibold text-slate-500">({yy}. yarıyıl)</span></h2>
            {zorunlu.length > 0 && <ul className="mt-4 grid gap-3 sm:grid-cols-2">{zorunlu.map(kart)}</ul>}
            {secmeli.length > 0 && (
              // Seçmeli dersler kalabalık olabilir: katlanmış gelir (yalnızca seçmeli varsa açık)
              <details className="mt-4" open={zorunlu.length === 0}>
                <summary className="cursor-pointer select-none font-semibold text-mavi-700">Seçmeli dersler ({secmeli.length})</summary>
                <ul className="mt-3 grid gap-3 sm:grid-cols-2">{secmeli.map(kart)}</ul>
              </details>
            )}
          </section>
        );
      })}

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

      {(dersler.length > 0 || yazilanIstekler.length > 0) && (
        <section className="mt-12" aria-labelledby="istekler-baslik">
          <h2 id="istekler-baslik" className="baslik border-b-2 border-mavi-100 pb-2 text-xl">{dersler.length ? "Aradığın ders listede yok mu?" : "Bölümünden istenen dersler"}</h2>
          {dersler.length > 0 && <div className="mt-4 max-w-2xl"><DersIstekFormu ornek="Seçmeli bir ders adı" /></div>}
          {yazilanIstekler.length > 0 && (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {yazilanIstekler.map((i) => (
                <li key={i.anahtar} className="kart flex flex-col gap-3 p-4">
                  <span className="flex items-start justify-between gap-2">
                    <span className="font-semibold">{i.dersAdi}</span>
                    <span className={`etiket shrink-0 ${i.durum === "yayinda" ? "bg-nane text-nane-koyu" : i.durum === "hazirlaniyor" ? "bg-lila text-lila-koyu" : "bg-limon text-limon-koyu"}`}>{DURUM_ADI[i.durum]}</span>
                  </span>
                  {i.durum !== "yayinda" && <IstekDugmesi kucuk govde={{ tur: "ders", dersAdi: i.dersAdi }} istendi={i.benim} destek={i.destek} metin="Ben de istiyorum" />}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
