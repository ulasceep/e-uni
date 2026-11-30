import { DONEMLIK_DERS_SINIRI, GUNLUK_UCRETSIZ_SINAV, UCRETSIZ_HAFTA } from "@/lib/uyelik";
import { AYLIK_NOT_SINIRI } from "@/lib/notAsistani";

/**
 * Ücretsiz hesap ile Premium üyelik arasındaki farklar. Satırlar sitedeki gerçek erişim kurallarından gelir
 * (UCRETSIZ_HAFTA, GUNLUK_UCRETSIZ_SINAV, AYLIK_NOT_SINIRI); kural değişirse tablo da kendiliğinden değişir.
 */
type Hucre = boolean | string;
const SATIRLAR: { ozellik: string; aciklama?: string; ucretsiz: Hucre; premium: Hucre }[] = [
  { ozellik: "Bölümünün dersleri ve haftalık konu başlıkları", ucretsiz: true, premium: true },
  { ozellik: "Açılan dersler", aciklama: "Dönemlik ve yaz okulu paketinde dersler başta seçilir, paket süresince değişmez", ucretsiz: `Her dersin ${UCRETSIZ_HAFTA}. haftası`, premium: `Dönemlik: seçtiğin ${DONEMLIK_DERS_SINIRI} ders\nYaz okulu: seçtiğin 4 ders\nYıllık: bölümün tüm dersleri` },
  { ozellik: "Konu anlatımı, notlar ve videolar", ucretsiz: `Her dersin ${UCRETSIZ_HAFTA}. haftası`, premium: "Açılan derslerin tüm haftaları" },
  { ozellik: "Haftalık testler", aciklama: "Anında puan ve her sorunun çözümü", ucretsiz: `${UCRETSIZ_HAFTA}. hafta · günde ${GUNLUK_UCRETSIZ_SINAV} sınav`, premium: "Tüm haftalar · sınırsız" },
  { ozellik: "Örnek vize ve final", aciklama: "Süreli, birden çok haftayı kapsayan deneme", ucretsiz: false, premium: true },
  { ozellik: "Yanlış defteri", aciklama: "Yanlışlar zamanı gelince yeniden sorulur", ucretsiz: false, premium: true },
  { ozellik: "Sınav takvimi ve günlük çalışma planı", ucretsiz: false, premium: true },
  { ozellik: "Kişisel asistan", aciklama: "Zayıf konu analizi, öneriler ve sohbet", ucretsiz: false, premium: true },
  { ozellik: "Kendi notundan özet, ezber kartı ve örnek vize", ucretsiz: false, premium: `Ayda ${AYLIK_NOT_SINIRI} not` },
  { ozellik: "Kampüs: okulundaki öğrencilerle soru-cevap", ucretsiz: true, premium: true },
];

function Deger({ d, premium }: { d: Hucre; premium?: boolean }) {
  if (d === true) return <span className={`inline-grid h-7 w-7 place-items-center rounded-full font-bold ${premium ? "bg-dugme text-white" : "bg-nane text-nane-koyu"}`}><span aria-hidden>✓</span><span className="sr-only">Var</span></span>;
  if (d === false) return <span className="inline-grid h-7 w-7 place-items-center rounded-full bg-mavi-50 text-slate-500"><span aria-hidden>–</span><span className="sr-only">Yok</span></span>;
  return <span className={`whitespace-pre-line text-sm font-semibold ${premium ? "text-mavi-800" : "text-slate-700"}`}>{d}</span>;
}

export default function UyelikKarsilastirma({ premiumFiyat }: { premiumFiyat?: string | null }) {
  return (
    <div className="kart overflow-hidden p-0">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">Ücretsiz hesap ve Premium üyelik karşılaştırması</caption>
        <thead>
          <tr className="border-b border-mavi-100">
            <th scope="col" className="p-4 text-sm font-bold text-slate-500 sm:p-5">Özellik</th>
            <th scope="col" className="w-[26%] p-4 text-center align-bottom sm:p-5">
              <span className="block text-base font-extrabold">Ücretsiz</span>
              <span className="block text-xs font-semibold text-slate-500">0 ₺ · süresiz</span>
            </th>
            <th scope="col" className="w-[30%] bg-mavi-50 p-4 text-center align-bottom shadow-[inset_0_3px_0_rgb(var(--marka-seftali))] sm:p-5">
              <span className="block text-base font-extrabold text-mavi-800">Premium</span>
              <span className="block text-xs font-semibold text-slate-500">{premiumFiyat ?? "Dönemlik / yıllık"}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {SATIRLAR.map((s) => (
            <tr key={s.ozellik} className="border-b border-mavi-100 last:border-0">
              <th scope="row" className="p-4 text-sm font-semibold sm:p-5">
                {s.ozellik}
                {s.aciklama && <span className="mt-0.5 block text-xs font-normal text-slate-500">{s.aciklama}</span>}
              </th>
              <td className="p-3 text-center sm:p-5"><Deger d={s.ucretsiz} /></td>
              <td className="bg-mavi-50 p-3 text-center sm:p-5"><Deger d={s.premium} premium /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
