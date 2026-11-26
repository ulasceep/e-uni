import type { Metadata } from "next";
import Logo from "@/components/Logo";

export const metadata: Metadata = { title: "e-üni · Çok yakında", robots: { index: false, follow: false } };

export default function Yakinda() {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-lila blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-nane blur-3xl" />
      <div className="kapsayici relative grid min-h-[70vh] place-items-center py-16 text-center">
        <div className="max-w-xl">
          <div className="flex justify-center"><Logo /></div>
          <span className="etiket mt-8 bg-limon text-limon-koyu">🚧 Hazırlanıyor</span>
          <h1 className="baslik mt-4 text-4xl sm:text-5xl">Çok yakında <span className="text-mavi-600">buradayız.</span></h1>
          <p className="mt-4 text-lg text-slate-600">
            Her bölüm, her ders ve her konu için yapay zeka destekli testler, örnek vize ve final sınavları ve kişisel çalışma asistanı hazırlıyoruz.
          </p>
        </div>
      </div>
    </div>
  );
}
