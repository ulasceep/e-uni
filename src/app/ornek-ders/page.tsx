import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import NotGosterici, { notSayfalari } from "@/components/NotGosterici";
import KisaAnket from "@/components/anket/KisaAnket";
import SayfaliNot from "@/app/dersler/[bolum]/[ders]/hafta/[hafta]/SayfaliNot";
import SonKontrol from "@/app/dersler/[bolum]/[ders]/hafta/[hafta]/SonKontrol";
import { dersSorulari, mufredatGetir } from "@/lib/depo";
import { haftaKonulari } from "@/lib/konuSorulari";
import { siteAdresi } from "@/lib/rehber";
import { YARAR } from "@/lib/anket";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Örnek ders: Matematik I, 1. hafta · e-üni",
  description: "Üye olmadan bir haftanın ders notunu oku, sonunda kısa soruları çöz. Her dersin 1. haftası ücretsiz hesapla da açıktır.",
  alternates: { canonical: `${siteAdresi()}/ornek-ders` },
};

const ICERIK = "ortak-matematik-1"; // en çok bölümde okunan derslerden biri
const HAFTA = 1;

/** Giriş gerektirmeyen örnek hafta: açılış öncesinde de açıktır (canlı ürün bağlantısı olarak paylaşılır) */
export default async function OrnekDers() {
  const [mufredat, sorular] = await Promise.all([mufredatGetir(ICERIK), dersSorulari(ICERIK, [HAFTA])]);
  const hafta = mufredat?.haftalar.find((h) => h.hafta === HAFTA);
  if (!hafta?.not) notFound();
  const { konular, kontrol } = haftaKonulari(notSayfalari(hafta.not), sorular);
  return (
    <Suspense>{/* Yavaş bağlantıda sayfanın baştan çizilmesini önler (#418) */}
    <>
      <SayfaliNot
        kayit={`ornek:${ICERIK}`}
        hafta={HAFTA}
        haftaBaslik={`Örnek ders, Matematik I: ${hafta.baslik}`}
        konular={konular.map((k) => ({ id: k.id, ad: k.baslik, icerik: <NotGosterici md={k.md} />, sorular: k.sorular }))}
        son={
          <>
            {kontrol.length === 3 && <SonKontrol sorular={kontrol} />}
            <KisaAnket tur="ornek" alan="yarar" soru="Bu anlatım konuyu anlamana yaradı mı?" secenekler={YARAR} metinSorusu="Neyi değiştirelim?" tesekkur="Teşekkürler, cevabın kaydedildi." />
          </>
        }
      />
      <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-3 px-4 pb-12 sm:px-8">
        <Link href="/kayit" className="btn-ana">Kendi derslerini gör</Link>
        <Link href="/icerik-ilkeleri" className="btn-cerceve">Notlar nasıl hazırlanıyor?</Link>
      </div>
    </>
    </Suspense>
  );
}
