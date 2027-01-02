import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import Planlar from "@/components/Planlar";
import { bolumGetir, hazirDersSayilari } from "@/lib/depo";
import { satisAcikMi, SATIS_KAPALI_MESAJI } from "@/lib/satis";
import { GUNLUK_UCRETSIZ_SINAV, UCRETSIZ_HAFTA, oturumGetir } from "@/lib/uyelik";
import { aktifPaketler } from "@/lib/paketler";
import UyelikKarsilastirma from "@/components/ana/UyelikKarsilastirma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Üyelik ve fiyatlar · e-üni",
  description: "Ücretsiz hesap ile Premium üyelik karşılaştırması ve dönemlik/yıllık paket fiyatları. Her dersin ilk haftası ücretsiz.",
  alternates: { canonical: "/uyelik" },
};

export default async function UyelikSayfasi({ searchParams }: { searchParams: Promise<{ gerekli?: string }> }) {
  const { gerekli } = await searchParams;
  const [oturum, paketler] = await Promise.all([oturumGetir(), aktifPaketler()]);
  const bolum = oturum?.profil ? await bolumGetir(oturum.profil.bolumId) : undefined;
  const hazirDers = bolum ? ((await hazirDersSayilari()).get(bolum.id) ?? 0) : 0;
  // Yönetici her zaman satın alabilir (deneme için); öğrencide bölümün satış durumu geçerli
  const satisAcik = !bolum || oturum?.profil?.rol === "admin" || (await satisAcikMi(bolum.id)).acik;

  return (
    <Suspense>{/* Yavaş bağlantıda sayfanın baştan çizilmesini önler (#418) */}
    <div>
      <section>
        <div className="kapsayici py-14 text-center">
          <h1 className="baslik mx-auto max-w-2xl text-4xl sm:text-5xl">Üye ol, sınavlara <span className="fosfor">hazır</span> gir</h1>
          {gerekli && oturum && !oturum.uyelik.aktif && (
            <p className="mx-auto mt-6 max-w-md rounded-2xl bg-limon px-4 py-2.5 text-sm text-limon-koyu">Bu içeriğe erişmek için aktif bir üyelik gerekiyor.</p>
          )}
          {/* Üyeliği olmayan öğrenciye ücretsiz deneme hatırlatılır (panel yerine bu sayfayı görür) */}
          {oturum?.profil && !oturum.uyelik.aktif && oturum.profil.rol !== "admin" && (
            <div className="mx-auto mt-6 flex max-w-xl flex-col items-center gap-3 rounded-3xl border border-mavi-100 bg-yuzey px-5 py-4 text-sm sm:flex-row sm:text-left">
              <p className="flex-1 text-slate-600"><b className="text-slate-800">Ücretsiz deneme açık:</b> derslerinin {UCRETSIZ_HAFTA}. haftasını okuyabilir, günde {GUNLUK_UCRETSIZ_SINAV} test çözebilirsin.</p>
              <Link href={`/dersler/${oturum.profil.bolumId}`} className="btn-cerceve shrink-0 text-sm">Derslerime git</Link>
            </div>
          )}
          {oturum?.uyelik.aktif && oturum.uyelik.bitis && (
            <p className="mx-auto mt-6 max-w-md rounded-2xl bg-nane px-4 py-2.5 text-sm text-nane-koyu">
              Üyeliğin <b>{new Date(oturum.uyelik.bitis).toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" })}</b> tarihine kadar aktif. Yeni alım mevcut sürenin sonuna eklenir.
            </p>
          )}
        </div>
      </section>

      <section className="kapsayici max-w-5xl py-12">
        {bolum && <p className="mb-6 text-center text-sm text-slate-600"><b>{bolum.ad}</b> bölümünde şu an <Link href="/dersler/sec" className="font-bold text-mavi-600 hover:underline">{hazirDers} ders hazır</Link>.</p>}
        {bolum && !satisAcik && (
          <p className="mx-auto mb-8 max-w-2xl rounded-2xl bg-limon px-5 py-3 text-sm text-limon-koyu">ℹ <b>{bolum.ad}</b>: {SATIS_KAPALI_MESAJI}</p>
        )}
        <Planlar paketler={paketler} kapali={!satisAcik} hedef={(id) => (oturum ? `/odeme?plan=${id}` : `/kayit`)} />
        {!oturum && <p className="mt-6 text-center text-sm text-slate-600">Zaten hesabın var mı? <Link href="/giris?sonra=/uyelik" className="font-bold text-mavi-600 hover:underline">Giriş yap</Link></p>}
      </section>

      <section className="kapsayici max-w-5xl py-8" aria-labelledby="karsilastirma-baslik">
        <h2 id="karsilastirma-baslik" className="baslik text-center text-3xl">Ücretsiz mi, Premium mu?</h2>
        <div className="mt-8"><UyelikKarsilastirma /></div>
      </section>

      <section className="kapsayici max-w-3xl py-12">
        <h2 className="baslik text-center text-3xl">Sık sorulanlar</h2>
        <div className="mt-6 space-y-3">
          {[
            ["Bölümümü sonradan değiştirebilir miyim?", "Hayır. Bölüm kayıt sırasında bir kez seçilir ve üyeliğin o bölümün derslerini kapsar."],
            ["Neden T.C. Kimlik No istiyorsunuz?", "Her kimliğe tek üyelik açılsın diye, yalnızca satın alırken NVİ üzerinden bir kez doğrulanır. Numaran saklanmaz, şifreli bir özeti tutulur."],
            ["Ödeme nasıl alınıyor?", "PayTR ile, kredi ya da banka kartıyla. Kart bilgilerin bize ulaşmaz."],
            ["Üyeliğim bitince ne olur?", "Eski sonuçlarını görürsün; yeni sınav ve içerik için yenilemen gerekir."],
          ].map(([s, c]) => (
            <details key={s} className="kart group p-5">
              <summary className="cursor-pointer list-none font-bold">{s}<span className="float-right text-mavi-600 group-open:rotate-45 transition">+</span></summary>
              <p className="mt-2 text-sm text-slate-600">{c}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
    </Suspense>
  );
}
