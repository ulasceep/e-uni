import Link from "next/link";
import type { Metadata } from "next";
import Planlar from "@/components/Planlar";
import { bolumGetir } from "@/lib/depo";
import { satisAcikMi, SATIS_KAPALI_MESAJI } from "@/lib/satis";
import { oturumGetir } from "@/lib/uyelik";
import { aktifPaketler } from "@/lib/paketler";
import UyelikKarsilastirma from "@/components/ana/UyelikKarsilastirma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Üyelik ve fiyatlar · e-üni",
  description: "Ücretsiz hesap ile Premium üyelik karşılaştırması ve dönemlik/yıllık paket fiyatları. Her dersin ilk haftası ücretsiz.",
  alternates: { canonical: "/uyelik" },
};

const kazanimlar = [
  { ikon: "🗂", baslik: "Bölümüne özel içerik", metin: "Bölümünün dersleri hafta hafta müfredatıyla (dönemlik: seçtiğin 8 ders, yaz okulu: 4 ders, yıllık: tüm dersler).", renk: "bg-lila" },
  { ikon: "✎", baslik: "Sınırsız örnek sınav", metin: "Haftaları, zorluğu, süreyi sen seç; gerçek sınav gibi çöz.", renk: "bg-nane" },
  { ikon: "✦", baslik: "Kişisel asistan", metin: "Çözdüğün sorulara ve baktığın konulara göre zayıf yönlerini bulur, ne çalışman gerektiğini söyler.", renk: "bg-seftali" },
  { ikon: "📈", baslik: "İlerleme takibi", metin: "Hangi haftada zayıfsın, ders ders başarı grafiğin.", renk: "bg-limon" },
  { ikon: "❖", baslik: "e-üni Asistan ile kendi notların", metin: "Notunu, slaydını ya da defter fotoğrafını yükle; özet, ezber kartları ve örnek vize saniyeler içinde hazır (ayda 30 not).", renk: "bg-pembe" },
  { ikon: "🔒", baslik: "Güvenli & kişisel", metin: "Üyelik kişiye özel; satın alırken kimlik e-Devlet (NVİ) ile doğrulanır.", renk: "bg-mavi-100" },
];

export default async function UyelikSayfasi({ searchParams }: { searchParams: Promise<{ gerekli?: string }> }) {
  const { gerekli } = await searchParams;
  const [oturum, paketler] = await Promise.all([oturumGetir(), aktifPaketler()]);
  const bolum = oturum?.profil ? await bolumGetir(oturum.profil.bolumId) : undefined;
  // Yönetici her zaman satın alabilir (deneme için); öğrencide bölümün satış durumu geçerli
  const satisAcik = !bolum || oturum?.profil?.rol === "admin" || (await satisAcikMi(bolum.id)).acik;

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-b from-mavi-100 to-mavi-50">
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-lila blur-3xl" />
        <div className="kapsayici relative py-14 text-center">
          <span className="etiket bg-yuzey text-mavi-600 shadow-kart">Üyelik</span>
          <h1 className="baslik mx-auto mt-4 max-w-2xl text-4xl sm:text-5xl">Üye ol, sınavlara <span className="text-mavi-600">hazır</span> gir.</h1>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">Dönemlik paket seçtiğin 8 dersi, yıllık paket bölümünün tüm derslerini açar.</p>
          {gerekli && oturum && !oturum.uyelik.aktif && (
            <p className="mx-auto mt-6 max-w-md rounded-2xl bg-limon px-4 py-2.5 text-sm text-limon-koyu">Bu içeriğe erişmek için aktif bir üyelik gerekiyor.</p>
          )}
          {oturum?.uyelik.aktif && oturum.uyelik.bitis && (
            <p className="mx-auto mt-6 max-w-md rounded-2xl bg-nane px-4 py-2.5 text-sm text-nane-koyu">
              Üyeliğin <b>{new Date(oturum.uyelik.bitis).toLocaleDateString("tr-TR")}</b> tarihine kadar aktif. Yeni alım mevcut sürenin sonuna eklenir.
            </p>
          )}
        </div>
      </section>

      <section className="kapsayici max-w-4xl py-12">
        {bolum && <p className="mb-6 text-center text-sm text-slate-600">Üyeliğin <b>{bolum.ad}</b> bölümünü kapsar.</p>}
        {bolum && !satisAcik && (
          <p className="mx-auto mb-8 max-w-2xl rounded-2xl bg-limon px-5 py-3 text-sm text-limon-koyu">ℹ <b>{bolum.ad}</b>: {SATIS_KAPALI_MESAJI}</p>
        )}
        <Planlar paketler={paketler} kapali={!satisAcik} hedef={(id) => (oturum ? `/odeme?plan=${id}` : `/kayit`)} />
        {!oturum && <p className="mt-6 text-center text-sm text-slate-600">Zaten hesabın var mı? <Link href="/giris?sonra=/uyelik" className="font-bold text-mavi-600 hover:underline">Giriş yap</Link></p>}
      </section>

      <section className="kapsayici max-w-5xl py-8" aria-labelledby="karsilastirma-baslik">
        <h2 id="karsilastirma-baslik" className="baslik text-center text-3xl">Ücretsiz ve Premium karşılaştırması</h2>
        <div className="mt-8"><UyelikKarsilastirma /></div>
      </section>

      <section className="kapsayici py-8">
        <h2 className="baslik text-center text-3xl">Üyelikle neler kazanırsın?</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {kazanimlar.map((k) => (
            <div key={k.baslik} className="kart">
              <span className={`grid h-12 w-12 place-items-center rounded-2xl text-xl ${k.renk}`}>{k.ikon}</span>
              <p className="mt-4 font-bold">{k.baslik}</p>
              <p className="mt-1 text-sm text-slate-600">{k.metin}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="kapsayici max-w-3xl py-12">
        <h2 className="baslik text-center text-3xl">Sık sorulanlar</h2>
        <div className="mt-6 space-y-3">
          {[
            ["Bölümümü sonradan değiştirebilir miyim?", "Hayır. Bölüm kayıt sırasında bir kez seçilir ve üyeliğin o bölümün derslerini kapsar."],
            ["Neden T.C. Kimlik No istiyorsunuz?", "Kayıt için kimlik istemiyoruz. Üyelik satın alırken her kimliğe tek üyelik açılması için kimliğin NVİ üzerinden bir kez doğrulanır. Numaranın kendisi saklanmaz, yalnızca şifreli bir özeti tutulur."],
            ["Ödeme nasıl alınıyor?", "Ödemeler PayTR güvenli ödeme altyapısıyla kredi/banka kartıyla alınır; kart bilgilerin bize ulaşmaz."],
            ["Üyeliğim bitince ne olur?", "Geçmiş sınav sonuçlarını görmeye devam edersin; yeni sınav ve içerik için üyeliğini yenilemen gerekir."],
          ].map(([s, c]) => (
            <details key={s} className="kart group p-5">
              <summary className="cursor-pointer list-none font-bold">{s}<span className="float-right text-mavi-600 group-open:rotate-45 transition">+</span></summary>
              <p className="mt-2 text-sm text-slate-600">{c}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
