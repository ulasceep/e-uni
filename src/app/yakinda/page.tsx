import type { Metadata } from "next";
import Logo from "@/components/Logo";

export const metadata: Metadata = {
  title: "e-üni · Çok yakında açılıyoruz",
  description: "Üniversite sınavlarına hafta hafta hazırlık: konu anlatımı, testler, örnek vize ve final, yanlış defteri ve kişisel asistan. Açılış için Instagram'da @euni.app hesabını takip et.",
  robots: { index: false, follow: false },
};

const INSTAGRAM = "https://www.instagram.com/euni.app/";

const OZELLIKLER = [
  ["📚", "Okulunun ders planı", "Bölümün ve sınıfına göre bütün dersler, konu konu."],
  ["📝", "Haftalık testler", "Her konunun testi, örnek vize ve final sınavları."],
  ["🔁", "Yanlış defteri", "Yanlışların kaydedilir, zamanı gelince yeniden sorulur."],
  ["✨", "Kişisel asistan", "Zayıf konularını bulur, sana özel tekrar planı çıkarır."],
] as const;

/**
 * Açılış öncesi sayfası. Site kapalıyken (SITE_KAPALI / SITE_SIFRESI) bütün adresler buraya yönlenir.
 * Bu modda düzen (layout) üst menü ve alt bilgiyi çizmez; sayfa tüm ekranı kaplar.
 */
export default function Yakinda() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-mavi-50">
      <div aria-hidden className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-marka-seftali/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-mavi-500/15 blur-3xl" />
      <div aria-hidden className="marka-serit relative" />
      <div className="relative mx-auto flex min-h-[calc(100vh-3px)] min-h-[calc(100dvh-3px)] max-w-2xl flex-col items-center justify-center px-5 py-14 text-center">
        <Logo className="h-14 w-auto sm:h-16" />

        <span className="etiket mt-8 bg-marka-seftali/15 text-mavi-900">
          <span aria-hidden className="mr-1.5 inline-block h-2 w-2 animate-pulse rounded-full bg-marka-seftali" />
          Açılışa son hazırlıklar
        </span>

        <h1 className="baslik mt-4 text-4xl leading-tight sm:text-5xl">
          Çok yakında <span className="text-mavi-600">açılıyoruz</span><span className="text-marka-seftali">.</span>
        </h1>
        <p className="mt-4 max-w-lg text-lg text-slate-600">
          <strong className="text-mavi-900">Hesabımızı takip edin</strong>, açılış gününü ve ilk ücretsiz haftayı kaçırmayın.
        </p>

        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-dugme px-7 py-3 text-base font-bold text-white shadow-kabarik transition hover:-translate-y-0.5 hover:bg-dugme-koyu focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marka-seftali"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
          Instagram&apos;da takip et · @euni.app
        </a>

        <ul className="mt-12 grid w-full gap-3 text-left sm:grid-cols-2">
          {OZELLIKLER.map(([simge, baslik, metin]) => (
            <li key={baslik} className="kart flex gap-3 p-4">
              <span aria-hidden className="text-2xl leading-none">{simge}</span>
              <span>
                <span className="block font-bold text-mavi-900">{baslik}</span>
                <span className="mt-0.5 block text-sm text-slate-600">{metin}</span>
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-sm text-slate-500">© {new Date().getFullYear()} e-üni</p>
      </div>
    </div>
  );
}
