import Link from "next/link";
import AltMenu, { DERS_MENUSU } from "@/components/AltMenu";
import Ikon from "@/components/Ikon";
import type { Metadata } from "next";
import Yol from "@/components/Yol";
import { bolumGetir, dersGetir, haftaSoruSayilari, mufredatGetir, mufredatliDersIdleri, tumBolumler, tumDersler } from "@/lib/depo";
import { adminMi, bolumErisimi, profilGerekli, UCRETSIZ_HAFTA } from "@/lib/uyelik";
import { dersErisimi } from "@/lib/dersErisimi";
import { ogrencininDersleri } from "@/lib/okulMufredati";
import { aiHazirMi } from "@/lib/ai";
import { tarzGetir } from "@/lib/hocaTarzi";
import SinavKurulum from "./SinavKurulum";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Testler · e-üni" };

type P = { searchParams: Promise<{ ders?: string; haftalar?: string; zorluk?: string }> };

export default async function TestlerSayfasi({ searchParams }: P) {
  const { ders: dersId, haftalar, zorluk } = await searchParams;
  const oturum = await profilGerekli("/testler");
  const bulunan = dersId ? await dersGetir(dersId) : undefined;
  const ders = bulunan && bolumErisimi(oturum, bulunan.bolumId) ? bulunan : undefined;
  // Dersin tamamı açık değilse (üyelik yok ya da ders dönemlik paketinde değil) yalnızca deneme haftası
  const ucretsiz = ders ? !(await dersErisimi(oturum, ders.id)) : false;
  const [mufredat, sayilar, bolum] = ders
    ? await Promise.all([mufredatGetir(ders.id), haftaSoruSayilari(ders.id), bolumGetir(ders.bolumId)])
    : [undefined, undefined, undefined];

  if (ders && mufredat && sayilar) {
    const tarz = await tarzGetir(oturum.kullaniciId, ders.id, oturum.profil.universite);
    // AI yoksa yalnızca soru havuzu dolu haftalar seçilebilir
    // Ücretsiz denemede yalnızca deneme haftası (ve yalnızca hazır sorular; yapay zeka kullanılmaz)
    const soruluHaftalar = aiHazirMi() && !ucretsiz ? null : mufredat.haftalar.map((h) => h.hafta)
      .filter((h) => (sayilar.get(h) ?? 0) > 0 && (!ucretsiz || h === UCRETSIZ_HAFTA));
    const secili = (haftalar ?? "")
      .split(",")
      .map(Number)
      .filter((h) => mufredat.haftalar.some((m) => m.hafta === h) && (!soruluHaftalar || soruluHaftalar.includes(h)));
    return (
      <div className="kapsayici py-12">
        <Yol parcalar={[{ ad: "Testler", href: "/testler" }, { ad: bolum?.ad ?? "", href: `/dersler/${ders.bolumId}` }, { ad: ders.ad, href: `/dersler/${ders.bolumId}/${ders.id}` }, { ad: "Sınav oluştur" }]} />
        <p className="mt-3 text-sm font-bold text-mavi-600">{ders.kod}</p>
        <h1 className="baslik text-4xl">{ders.ad} · Örnek Sınav</h1>
        <p className="mt-2 text-slate-600">Kapsamı ve ayarları seç, gerçek sınav gibi süreli çöz.</p>
        {ucretsiz && (
          <p className="mt-4 max-w-2xl rounded-2xl bg-nane/60 px-4 py-3 text-sm text-slate-700">
            {oturum.uyelik.kapsam === "secili"
              ? <>Bu ders paketinde değil: {UCRETSIZ_HAFTA}. haftadan günde 3 sınav oluşturabilirsin. Tüm dersler için <Link href="/uyelik" className="font-bold text-mavi-700 underline">yıllık paket</Link>.</>
              : <><Ikon ad="hediye" boyut={16} className="mr-1 align-[-3px] text-nane-koyu" />Ücretsiz denemedesin: {UCRETSIZ_HAFTA}. haftadan günde 3 sınav oluşturabilirsin. Tüm haftalar ve sınırsız sınav için <Link href="/uyelik" className="font-bold text-mavi-700 underline">üyelik</Link>.</>}
          </p>
        )}
        <SinavKurulum tarz={tarz} dersId={ders.id} haftalar={mufredat.haftalar.map((h) => ({ hafta: h.hafta, baslik: h.baslik }))} baslangicSecimi={secili} baslangicZorluk={zorluk && ["kolay", "orta", "zor", "karisik"].includes(zorluk) ? zorluk : "orta"} aiHazir={aiHazirMi() && !ucretsiz} soruluHaftalar={soruluHaftalar} ucretsizHafta={ucretsiz ? UCRETSIZ_HAFTA : null} />
      </div>
    );
  }

  // Ders seçilmemişse: müfredatı hazır dersleri listele
  const [bolumler, dersler] = await Promise.all([tumBolumler(), tumDersler()]);
  const hazirIdler = await mufredatliDersIdleri();
  const erisilen = adminMi(oturum) ? dersler : await ogrencininDersleri(oturum.profil, dersler.filter((d) => d.bolumId === oturum.profil.bolumId));
  const hazirDersler = erisilen.filter((d) => hazirIdler.has(d.id) && bolumErisimi(oturum, d.bolumId));

  return (
    <div className="kapsayici py-12">
      <AltMenu ogeler={DERS_MENUSU} aktif="/testler">
      <p className="text-sm font-semibold text-seftali-koyu">Örnek vize ve final</p>
      <h1 className="baslik mt-2 text-4xl">Hangi dersten sınav olacaksın?</h1>
      <p className="mt-2 text-slate-600">Haftalık müfredatı hazır olan dersler aşağıda. Diğer dersler yakında eklenecek.</p>

      {ders && !mufredat && (
        <p className="mt-6 rounded-2xl bg-limon px-4 py-3 text-sm text-limon-koyu">
          <b>{ders.ad}</b> dersinin müfredatı henüz hazır değil, bu yüzden sınav oluşturulamıyor.
        </p>
      )}

      {hazirDersler.length === 0 ? (
        <p className="mt-8 text-slate-600">Şu an müfredatı hazır ders yok.</p>
      ) : (
        bolumler
          .filter((b) => hazirDersler.some((d) => d.bolumId === b.id))
          .map((b) => (
            <section key={b.id} className="mt-8">
              <h2 className="baslik text-xl">{b.ad}</h2>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {hazirDersler
                  .filter((d) => d.bolumId === b.id)
                  .map((d) => (
                    <li key={d.id}>
                      <Link href={`/testler?ders=${d.id}`} className="kart block p-4 transition-colors hover:border-mavi-300">
                        <span className="block text-xs font-bold text-mavi-600">{d.kod}</span>
                        <span className="font-bold">{d.ad}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          ))
      )}
      </AltMenu>
    </div>
  );
}
