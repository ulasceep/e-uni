import type { Metadata } from "next";
import { HAZIRLIK_YOLLARI, ODEME_SINIRLARI, UZUNTU, YARAR } from "@/lib/anket";
import { anketYorumlari, kanitRaporu } from "@/lib/kanit";
import { adminGerekli, tlYaz } from "@/lib/uyelik";
import Yazdir from "./Yazdir";

export const metadata: Metadata = { title: "Kanıt raporu · Yönetim · e-üni", robots: { index: false } };
export const dynamic = "force-dynamic";

const AZ_VERI = 30; // bu sayının altında oran göstermek yanıltıcıdır
const sayi = (n: number) => n.toLocaleString("tr-TR");
const oran = (n: number, t: number) => (t >= AZ_VERI ? `%${Math.round((n / t) * 100)}` : `${n}/${t}`);
const topla = (d: Record<string, number>) => Object.values(d).reduce((a, b) => a + b, 0);

function Bolum({ baslik, aciklama, satirlar }: { baslik: string; aciklama?: string; satirlar: [string, string][] }) {
  return (
    <section className="kart">
      <h3 className="text-lg font-bold">{baslik}</h3>
      {aciklama && <p className="mt-1 text-sm text-slate-600">{aciklama}</p>}
      <dl className="mt-3 divide-y divide-mavi-100 text-sm">
        {satirlar.map(([ad, deger]) => (
          <div key={ad} className="flex justify-between gap-4 py-2"><dt className="text-slate-600">{ad}</dt><dd className="shrink-0 font-bold tabular-nums">{deger}</dd></div>
        ))}
      </dl>
    </section>
  );
}

const dagilim = (secenekler: Record<string, string>, d: Record<string, number>, toplam = topla(d)): [string, string][] =>
  Object.entries(secenekler).map(([k, ad]) => [ad, oran(d[k] ?? 0, toplam)]);

/** Yatırım ve destek başvurularına eklenecek, gerçek kayıtlardan sayılan ölçümler */
export default async function KanitRaporu() {
  await adminGerekli();
  const [k, yorumlar] = await Promise.all([kanitRaporu(), anketYorumlari()]);
  if (!k) return <p className="kart text-sm text-pembe-koyu">Rapor hazırlanamadı. Supabase SQL Editor&apos;da <b>25-guncelleme-anket-tahmin-bildirim.sql</b> dosyasını çalıştırın.</p>;
  const { kullanim: u, tahmin: t } = k;
  const fiyatN = topla(k.odeme), memnunN = topla(k.uzuntu), ornekN = topla(k.yarar);
  return (
    <div className="space-y-6">
      <div className="kart flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="baslik text-2xl">Kanıt raporu</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            {new Date().toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "long", year: "numeric" })} itibarıyla site kayıtlarından sayıldı. Yönetici hesapları hariçtir.
            {` ${AZ_VERI}`} cevabın altındaki sonuçlar yüzde yerine sayı olarak gösterilir.
          </p>
        </div>
        <Yazdir />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Bolum baslik="Talep" satirlar={[
          ["Bekleme listesi", `${sayi(k.bekleme.kisi)} kişi`], ["Farklı üniversite", sayi(k.bekleme.okul)],
          ["Deneme kullanıcısı olmak isteyen", sayi(k.bekleme.pilot)], ["Son 30 gün, günlük tekil ziyaretçi toplamı", sayi(k.ziyaret)],
        ]} />
        <Bolum baslik={`Ödeme isteği (${fiyatN} cevap)`} aciklama="Bütün dersler için bir döneme en fazla ne kadar ödersin?" satirlar={dagilim(ODEME_SINIRLARI, k.odeme)} />
        <Bolum baslik="Kullanım" satirlar={[
          ["Kayıtlı öğrenci", sayi(u.kayit)], ["Not okuyan ya da test çözen", sayi(u.etkin)], ["Son 7 günde etkin", sayi(u.haftalik)],
          ["Bitirilen test", sayi(u.sinav)], ["Cevaplanan soru", sayi(u.soru)],
          ["Kayıttan sonraki 2. haftada dönen", oran(u.donus, u.donusTaban)],
        ]} />
        <Bolum baslik="Gelir" satirlar={[
          ["Ödeme yapan öğrenci", sayi(k.gelir.odeyen)], ["Kayıtlıların ödeme oranı", oran(k.gelir.odeyen, u.kayit)], ["Net gelir (iadeler düşülmüş)", tlYaz(k.gelir.netKurus)],
        ]} />
        <Bolum baslik={`Kullanıcı testi: örnek ders (${ornekN} cevap)`} aciklama="Bu anlatım konuyu anlamana yaradı mı?" satirlar={dagilim(YARAR, k.yarar)} />
        <Bolum baslik={`Kullanıcı testi: üyeler (${memnunN} cevap)`} aciklama="e-üni'yi artık kullanamasan ne hissederdin?" satirlar={dagilim(UZUNTU, k.uzuntu)} />
        <Bolum baslik="Not tahmini isabeti" aciklama="Öğrencinin sınavdan önceki cevaplarıyla yapılan tahmin, sonradan girdiği gerçek notla karşılaştırılır." satirlar={[
          ["Karşılaştırılan sınav", sayi(t.n)], ["Ortalama sapma", t.sapma === null ? "Veri yok" : `${t.sapma.toLocaleString("tr-TR", { maximumFractionDigits: 1 })} puan`], ["10 puan ya da daha yakın", oran(t.aralik10, t.n)],
        ]} />
        <Bolum baslik="İçerik ve kalite" satirlar={[
          ["Notu hazır ders", sayi(k.icerik.ders)], ["Notu hazır hafta", sayi(k.icerik.hafta)], ["Yayındaki soru", sayi(k.icerik.soru)],
          ["Hata bildirimi (sonuçlanan / toplam)", `${k.kalite.hataKapali} / ${k.kalite.hata}`], ["Telif bildirimi (sonuçlanan / toplam)", `${k.kalite.telifKapali} / ${k.kalite.telif}`],
        ]} />
        <Bolum baslik={`Şu anki hazırlık yolları (${fiyatN} cevap)`} aciklama="Birden fazla seçilebilir." satirlar={dagilim(HAZIRLIK_YOLLARI, k.yollar, fiyatN)} />
        <section className="kart">
          <h3 className="text-lg font-bold">Yazılan görüşler</h3>
          {yorumlar.length === 0 ? <p className="mt-2 text-sm text-slate-600">Henüz görüş yok.</p> : (
            <ul className="mt-3 divide-y divide-mavi-100 text-sm">
              {yorumlar.map((y, i) => <li key={i} className="py-2"><p className="text-slate-700">{y.metin}</p><p className="text-xs text-slate-500">{y.tur === "ornek" ? "Örnek ders" : "Üye"} · {y.zaman.toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" })}</p></li>)}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
