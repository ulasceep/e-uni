import { Suspense } from "react";
import type { Metadata } from "next";
import { siteAdresi } from "@/lib/rehber";
import BildirimFormu from "./BildirimFormu";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "İçerik ilkeleri: ders notları nasıl hazırlanıyor · e-üni",
  description: "e-üni ders notları ve soruları nasıl yazılıyor, nasıl denetleniyor, telif hakkı nasıl korunuyor ve hata nasıl bildiriliyor.",
  alternates: { canonical: `${siteAdresi()}/icerik-ilkeleri` },
};

const BOLUMLER: { baslik: string; maddeler: string[] }[] = [
  { baslik: "Nasıl hazırlıyoruz", maddeler: [
    "Konu sırası, üniversitelerin yayımladığı ders planları ve ders bilgi paketleri temel alınarak kurulur.",
    "Notlar ve sorular yapay zekâ desteğiyle yazılır. Bunu gizlemiyoruz: bir akademisyenin imzasını taşımayan içeriği öyleymiş gibi göstermeyiz.",
    "Her hafta için yazım kuralları aynıdır: haftanın bütün alt konuları işlenir, notta geçmeyen bilgi soru olarak sorulmaz.",
  ] },
  { baslik: "Nasıl denetliyoruz", maddeler: [
    "Yazılan hafta yayınlanmadan önce ayrı bir denetimden geçer. Denetimde bilgi hataları, yanlış cevap anahtarı, birden fazla doğru şık ve hesap sonuçları aranır.",
    "Dosyalar yüklenmeden önce otomatik kontrol çalışır: eksik şık, eksik açıklama ya da eksik soru varsa yükleme durur.",
    "Öğrenciler test sonunda her soruda “Bu soruda hata var” diyebilir. Bildirimler tek listede toplanır ve düzeltilince kapatılır.",
    "Bütün bunlara rağmen hata kalabilir. Hocanın anlattığıyla çelişen bir yer görürsen hocanın kaynağını esas al ve bize bildir.",
  ] },
  { baslik: "Telif hakkı", maddeler: [
    "Kitap, slayt, başka site ya da hocaya ait sınav soruları kopyalanmaz; anlatım ve sorular yeniden yazılır.",
    "Ders planları yalnızca hangi konunun hangi haftada işlendiğini görmek için kullanılır.",
    "Asistana yüklediğin notlar yalnızca sana aittir; başka öğrencilere gösterilmez ve ders içeriğine eklenmez.",
    "Kampüs'te hocanın slaytını, kitap taramasını ya da telifli başka bir dosyayı paylaşmak yasaktır. Bu paylaşımlar şikâyet edilebilir ve kaldırılır.",
    "Sana ait bir eserin izinsiz kullanıldığını düşünüyorsan aşağıdaki formdan yaz. İnceleriz, haklıysan içeriği kaldırırız ve sonucu sana yazarız.",
  ] },
];

export default async function IcerikIlkeleri({ searchParams }: { searchParams: Promise<{ adres?: string | string[] }> }) {
  const { adres } = await searchParams;
  return (
    <Suspense>{/* Yavaş bağlantıda sayfanın baştan çizilmesini önler (#418) */}
    <div className="kapsayici max-w-3xl py-12 sm:py-16">
      <h1 className="baslik text-4xl">Ders notları nasıl hazırlanıyor</h1>
      <p className="mt-4 text-lg text-slate-600">Çalıştığın notun nereden geldiğini, nasıl kontrol edildiğini ve hata görünce ne yapacağını burada bulursun.</p>
      {BOLUMLER.map((b) => (
        <section key={b.baslik} className="mt-10">
          <h2 className="baslik text-2xl">{b.baslik}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">{b.maddeler.map((m) => <li key={m}>{m}</li>)}</ul>
        </section>
      ))}
      <section id="bildir" className="mt-12 scroll-mt-24">
        <h2 className="baslik text-2xl">Hata ya da telif bildir</h2>
        <BildirimFormu adres={typeof adres === "string" ? adres.slice(0, 300) : ""} />
      </section>
    </div>
    </Suspense>
  );
}
