import type { Metadata } from "next";
import Link from "next/link";
import Ikon, { type IkonAdi } from "@/components/Ikon";
import { oturumGetir, tlYaz } from "@/lib/uyelik";
import { canliFiyatKurus, HOCA_PAY_ORANI } from "@/lib/canliDers";
import { siteAdresi } from "@/lib/rehber";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Akademisyenler için: canlı ders ver, ücretin %70'i senin · e-üni",
  description: `Kendi bölümündeki öğrencilere vize ve final öncesi canlı ders ver. Saatini sen seç, kendi Zoom veya Meet bağlantını kullan, ders ücretinin %${HOCA_PAY_ORANI}'i senin.`,
  alternates: { canonical: `${siteAdresi()}/akademisyen` },
};

const ADIMLAR: { baslik: string; metin: string }[] = [
  { baslik: "Hesabını aç", metin: "Akademisyen hesabı oluştur; görev yaptığın üniversiteyi ve ders vereceğin bölümü seç." },
  { baslik: "Başvurunu gönder", metin: "Unvanını, kurum e-postanı ve YÖK Akademik profil bağlantını gir. Kısa bir özgeçmiş yaz; öğrenciler bunu ders sayfasında görür." },
  { baslik: "Onayı bekle", metin: "Ekibimiz unvanını ve kurumunu YÖK Akademik profilinden kontrol eder. Onaylanınca e-posta ile haber veririz." },
  { baslik: "İlk dersini aç", metin: "Panelinden dersi, konuyu, tarihi, süreyi ve kontenjanı seç; kendi toplantı bağlantını ekle. Ders bölümündeki öğrencilere görünür." },
];

const OZELLIKLER: { ikon: IkonAdi; baslik: string; metin: string }[] = [
  { ikon: "takvim", baslik: "Saatini sen seçersin", metin: "Ne zaman ders açacağına sen karar verirsin. Süreyi ve kontenjanı her ders için ayrı belirlersin." },
  { ikon: "video", baslik: "Kendi bağlantın", metin: "Zoom, Google Meet ya da alıştığın araç. Bağlantıyı yalnızca kayıt olan öğrenciler, ders başlamadan 30 dakika önce görür." },
  { ikon: "kampus", baslik: "Kendi bölümün", metin: "Derslerin, kayıt sırasında seçtiğin bölümün öğrencilerine gösterilir. Konuya hâkim olduğun öğrencilerle buluşursun." },
  { ikon: "zil", baslik: "Hatırlatmalar bizden", metin: "Kayıt olan öğrencilere ders öncesi e-posta ve bildirim gönderilir; takvimlerine eklemeleri için bağlantı verilir." },
  { ikon: "grafik", baslik: "Şeffaf hakediş", metin: "Panelinde ay ay ders sayısını, katılımı, payını ve sana yapılan ödemeleri görürsün. İade edilen kayıtlar ayrıca düşülür." },
  { ikon: "kimlik", baslik: "Doğrulanmış unvan", metin: "Her akademisyen YÖK Akademik profiliyle doğrulanır. Öğrenciler kiminle ders yaptığını bilir." },
];

const SORULAR: { s: string; c: string }[] = [
  { s: "Ders ücretini kim belirliyor?", c: "Tüm canlı dersler için tek bir ücret uygulanır ve bunu e-üni belirler. Böylece öğrenci için fiyat karşılaştırması yerine ders içeriği öne çıkar. Ücretin %" + HOCA_PAY_ORANI + "'i sana, kalanı ödeme altyapısı, duyuru ve platform giderleri için e-üni'ye kalır." },
  { s: "Ödemeler ne zaman yapılır?", c: "Hakedişin ay ay hesaplanır. Ay kapandıktan sonra banka havalesiyle ödenir ve panelinde “Ödendi” olarak görünür." },
  { s: "Ders iptal olursa ne olur?", c: "Dersi panelinden iptal edebilirsin. Kayıtlı öğrencilere haber verilir ve ödedikleri ücret iade edilir; iade edilen kayıtlar hakedişine yansımaz." },
  { s: "Kurum izni gerekiyor mu?", c: "Kurumundan alınması gereken izinler (dış görev, ek iş izni gibi) senin sorumluluğundadır. Başvuru sırasında bunu onaylaman istenir." },
  { s: "Hangi bilgilerim öğrencilere görünür?", c: "Unvanın, adın, kurumun ve yazdığın kısa özgeçmiş. E-posta adresin ve telefonun öğrencilerle paylaşılmaz." },
];

export default async function Akademisyen() {
  const [oturum, fiyat] = await Promise.all([oturumGetir(), canliFiyatKurus().catch(() => 0)]);
  const cta = oturum ? "/hoca" : "/kayit?tur=hoca";
  const ctaYazi = oturum ? "Hoca paneline git" : "Akademisyen olarak başvur";
  const pay = fiyat > 0 ? Math.floor((fiyat * HOCA_PAY_ORANI) / 100) : 0;

  return (
    <div className="kapsayici py-12 sm:py-16">
      <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="text-sm font-semibold text-seftali-koyu">Akademisyenler için</p>
          <h1 className="baslik mt-2 text-4xl sm:text-5xl">Bölümündeki öğrencilere sınav öncesi canlı ders ver</h1>
          <p className="mt-4 max-w-xl text-lg text-slate-600">Saatini sen seç, kendi Zoom veya Meet bağlantını kullan. Kayıt, ödeme ve hatırlatmaları biz yönetelim; ders ücretinin %{HOCA_PAY_ORANI}&apos;i senin.</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href={cta} className="btn-ana px-7 py-3 text-base">{ctaYazi} <span aria-hidden>→</span></Link>
            <a href="#nasil" className="btn-cerceve px-7 py-3 text-base">Nasıl çalışır</a>
          </div>
        </div>
        <div className="kart p-6 sm:p-8">
          <p className="text-sm font-semibold text-slate-500">Bir derste kazancın</p>
          <div className="mt-4 flex items-end gap-3">
            <p className="baslik text-6xl tabular-nums text-mavi-700">%{HOCA_PAY_ORANI}</p>
            <p className="pb-2 text-slate-600">ders ücretinden<br />senin payın</p>
          </div>
          {fiyat > 0 ? (
            <dl className="mt-6 space-y-2 border-t border-mavi-100 pt-5 text-sm">
              <div className="flex justify-between"><dt className="text-slate-600">Öğrencinin ödediği ders ücreti</dt><dd className="font-semibold tabular-nums">{tlYaz(fiyat)}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-600">Öğrenci başına payın</dt><dd className="font-semibold tabular-nums text-mavi-700">{tlYaz(pay)}</dd></div>
              <div className="flex justify-between text-slate-500"><dt>Örnek: 20 kişilik bir ders</dt><dd className="tabular-nums">{tlYaz(pay * 20)}</dd></div>
            </dl>
          ) : (
            <p className="mt-6 border-t border-mavi-100 pt-5 text-sm text-slate-600">Ders ücreti, canlı ders kayıtları açıldığında burada görünecek.</p>
          )}
          <p className="mt-4 text-xs text-slate-500">İptal edilen ve iade edilen kayıtlar hakedişe dahil edilmez.</p>
        </div>
      </section>

      <section id="nasil" className="mt-20 scroll-mt-24" aria-labelledby="nasil-baslik">
        <h2 id="nasil-baslik" className="baslik text-3xl">Dört adımda başla</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ADIMLAR.map((a, i) => (
            <li key={a.baslik} className="kart">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-mavi-50 text-sm font-bold text-mavi-700 tabular-nums">{i + 1}</span>
              <p className="mt-4 font-bold">{a.baslik}</p>
              <p className="mt-1 text-sm text-slate-600">{a.metin}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20" aria-labelledby="neden-baslik">
        <h2 id="neden-baslik" className="baslik text-3xl">Sen derse odaklan, gerisi bizde</h2>
        <ul className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {OZELLIKLER.map((o) => (
            <li key={o.baslik} className="flex gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-mavi-50 text-mavi-700"><Ikon ad={o.ikon} boyut={20} /></span>
              <div>
                <p className="font-bold">{o.baslik}</p>
                <p className="mt-1 text-sm text-slate-600">{o.metin}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 max-w-3xl" aria-labelledby="sss-baslik">
        <h2 id="sss-baslik" className="baslik text-3xl">Sık sorulanlar</h2>
        <div className="mt-6 divide-y divide-mavi-100 rounded-3xl bg-yuzey shadow-kart">
          {SORULAR.map((q) => (
            <details key={q.s} className="group px-6 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {q.s}
                <span aria-hidden className="text-mavi-600 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-sm text-slate-600">{q.c}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="kart mt-20 flex flex-col items-start justify-between gap-6 bg-mavi-50 sm:flex-row sm:items-center">
        <div>
          <p className="text-xl font-bold">Başvuru birkaç dakika sürer</p>
          <p className="mt-1 text-sm text-slate-600">YÖK Akademik profil bağlantını ve kurum e-postanı hazır tut.</p>
        </div>
        <Link href={cta} className="btn-ana shrink-0 px-7 py-3">{ctaYazi}</Link>
      </section>
    </div>
  );
}
