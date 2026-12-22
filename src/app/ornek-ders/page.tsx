import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import NotGosterici, { notSayfalari } from "@/components/NotGosterici";
import KisaAnket from "@/components/anket/KisaAnket";
import SayfaliNot from "@/app/dersler/[bolum]/[ders]/hafta/[hafta]/SayfaliNot";
import SonKontrol from "@/app/dersler/[bolum]/[ders]/hafta/[hafta]/SonKontrol";
import { dersSorulari, mufredatGetir } from "@/lib/depo";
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
  const sayfalar = notSayfalari(hafta.not);
  const kolay = sorular.filter((s) => s.zorluk === "kolay" && s.tip === "coktan").sort((a, b) => (a.id < b.id ? -1 : 1))
    .map((s) => ({ id: s.id, metin: s.metin, siklar: s.siklar, dogru: s.dogru, aciklama: s.aciklama }));
  const ara = Math.floor((sayfalar.length - 1) / 3);
  return (
    <div className="kapsayici max-w-4xl py-10">
      <p className="text-sm font-bold text-mavi-600">Örnek ders · Matematik I · {HAFTA}. hafta</p>
      <h1 className="baslik mt-1 text-3xl sm:text-4xl">{hafta.baslik}</h1>
      <p className="mt-3 max-w-2xl text-slate-600">Üye olmadan bir haftayı dene. Notu sayfa sayfa oku, sonunda kısa soruları çöz.</p>
      <article className="kart mt-8 min-w-0 p-6 sm:p-10">
        <SayfaliNot
          anahtar={`ornek:${ICERIK}:${HAFTA}`}
          sayfalar={sayfalar.map((s) => <NotGosterici key={s.baslik} md={s.md} />)}
          basliklar={sayfalar.map((s) => s.baslik)}
          idler={sayfalar.map((s) => s.idler)}
          sorular={kolay.slice(0, ara)}
          son={
            <>
              {kolay.length >= ara + 3 && <SonKontrol sorular={kolay.slice(ara, ara + 3)} />}
              <KisaAnket tur="ornek" alan="yarar" soru="Bu anlatım konuyu anlamana yaradı mı?" secenekler={YARAR} metinSorusu="Neyi değiştirelim?" tesekkur="Teşekkürler, cevabın kaydedildi." />
            </>
          }
        />
      </article>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link href="/kayit" className="btn-ana">Kendi derslerini gör</Link>
        <Link href="/icerik-ilkeleri" className="btn-cerceve">Notlar nasıl hazırlanıyor?</Link>
      </div>
    </div>
  );
}
