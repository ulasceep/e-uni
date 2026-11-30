import Link from "next/link";
import type { Yorum } from "@/lib/yorumlar";

/**
 * "Öğrenciler ne diyor?" alanı. Yalnızca gerçek öğrencilerin, yayın izni verdiği ve yöneticinin onayladığı yorumlar
 * gösterilir (bkz. lib/yorumlar.ts). Henüz yorum yoksa boş durum gösterilir; yer tutucu/örnek yorum asla gösterilmez.
 */
export default function OgrenciYorumlari({ yorumlar, girisli }: { yorumlar: Yorum[]; girisli: boolean }) {
  return (
    <section className="kapsayici py-20" aria-labelledby="yorumlar-baslik">
      <div className="belir mx-auto max-w-2xl text-center">
        <span className="etiket bg-seftali text-seftali-koyu">Öğrenci yorumları</span>
        <h2 id="yorumlar-baslik" className="baslik mt-4 text-3xl sm:text-5xl">Öğrenciler ne diyor?</h2>
        <p className="mt-3 text-slate-600">Burada yalnızca kimliği doğrulanmış, e-üni&apos;de sınav çözmüş öğrencilerin kendi yazdığı yorumlar yer alır. Yorumlar düzenlenmez.</p>
      </div>

      {yorumlar.length ? (
        <ul className="mt-12 flex flex-wrap justify-center gap-5">
          {yorumlar.map((y) => (
            <li key={y.kullaniciId} className="belir kart flex w-full flex-col md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)]">
              <p className="text-lg text-amber-500" aria-label={`5 üzerinden ${y.puan} puan`}>{"★".repeat(y.puan)}<span className="text-slate-300">{"★".repeat(5 - y.puan)}</span></p>
              <blockquote className="mt-3 flex-1 text-slate-700">“{y.metin}”</blockquote>
              <p className="mt-5 flex items-center gap-3 border-t border-mavi-100 pt-4">
                <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mavi-100 font-extrabold text-mavi-700">{y.gorunenAd.charAt(0)}</span>
                <span className="min-w-0">
                  <span className="block font-bold">{y.gorunenAd} <span className="etiket ml-1 bg-nane align-middle text-nane-koyu" title="Kimliği NVİ ile doğrulanmış öğrenci">✓ Doğrulanmış öğrenci</span></span>
                  <span className="block truncate text-sm text-slate-500">{y.universite} · {y.bolum}{y.sinif ? ` · ${y.sinif}. sınıf` : ""}</span>
                </span>
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="belir mx-auto mt-10 max-w-2xl rounded-[2rem] border-2 border-dashed border-mavi-200 bg-yuzey/60 p-8 text-center">
          <p aria-hidden className="text-3xl">💬</p>
          <p className="mt-3 text-lg font-bold">İlk yorumlar açılışla birlikte burada olacak</p>
          <p className="mt-2 text-sm text-slate-600">Uydurma yorum kullanmıyoruz. e-üni&apos;yi kullanan öğrenciler, ilk sınavlarını çözdükten sonra panellerinden yorum bırakabilir; izin verdikleri ve onaylanan yorumlar burada yayımlanır.</p>
          <Link href={girisli ? "/panel#yorum-baslik" : "/kayit"} className="btn-cerceve mt-5">{girisli ? "Yorumunu bırak" : "Ücretsiz dene, yorumunu sen yaz"}</Link>
        </div>
      )}
    </section>
  );
}
