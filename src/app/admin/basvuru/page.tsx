import type { Metadata } from "next";
import Link from "next/link";
import { BUTCE_ANAHTARI, butceHazirMi, EKIP, FIKIR, HAZIRLIK, kalemleriOku, metinHazirMi, PAZAR, type MetinAlani } from "@/lib/basvuru";
import { kanitRaporu } from "@/lib/kanit";
import { sql } from "@/lib/db";
import Yazdir from "../rapor/Yazdir";
import { Butce, Metin } from "./Alanlar";

export const metadata: Metadata = { title: "Başvuru paneli · Yönetim · e-üni", robots: { index: false } };
export const dynamic = "force-dynamic";

type Olcum = { ad: string; deger: number; hedef: number; birim: string };

/** Destek başvurusu (BİGG) hazırlığı: ret gerekçeleri, canlı ölçümler ve doldurulacak metinler tek yerde */
export default async function BasvuruPaneli() {
  const [k, kayitlar] = await Promise.all([
    kanitRaporu(),
    sql()<{ anahtar: string; deger: string }[]>`select anahtar, deger from basvuru_dosyasi`.catch(() => null),
  ]);
  if (!k || !kayitlar) return <p className="kart text-sm text-pembe-koyu">Tablo bulunamadı. Supabase SQL Editor&apos;da <b>25-guncelleme-anket-tahmin-bildirim.sql</b> dosyasını çalıştırın.</p>;
  const metin = new Map(kayitlar.map((r) => [r.anahtar, r.deger]));
  const kalemler = kalemleriOku(metin.get(BUTCE_ANAHTARI));
  const butceHazir = butceHazirMi(kalemler);
  const topla = (d: Record<string, number>) => Object.values(d).reduce((a, b) => a + b, 0);

  const bolumler: { baslik: string; puan: number; elestiri: string; olcumler: Olcum[]; alanlar: MetinAlani[]; butce?: boolean }[] = [
    { baslik: "İş fikri ve özgünlük", puan: 5, elestiri: "Çok sayıda rakip var, ayrışma sınırlı. Teknik özgünlük yok; telif ve doğruluk denetimi ele alınmamış.", alanlar: FIKIR,
      olcumler: [{ ad: "Gerçek notla karşılaştırılan tahmin", deger: k.tahmin.n, hedef: 30, birim: "sınav" }] },
    { baslik: "Pazar ve gelir", puan: 4, elestiri: "Hedef kitle geniş; pazar büyüklüğü, fiyat, kullanıcı sayısı ve ödeme isteği verisi yok. Altı gelir kalemi fiyatlandırılmamış.", alanlar: PAZAR,
      olcumler: [{ ad: "Fiyat anketi", deger: topla(k.odeme), hedef: 100, birim: "cevap" }, { ad: "Bekleme listesi", deger: k.bekleme.kisi, hedef: 200, birim: "kişi" }, { ad: "Ödeme yapan öğrenci", deger: k.gelir.odeyen, hedef: 10, birim: "kişi" }] },
    { baslik: "Ekip", puan: 5, elestiri: "Ortağın görevi belirsiz; iki başka girişim zaman riski. İçerik, eğitim ve pazarlama yetkinliği yok; tecrübe alanları boş.", alanlar: EKIP, olcumler: [] },
    { baslik: "Ön hazırlık", puan: 5, elestiri: "Canlı ürün bağlantısı, kullanıcı testi ve kullanım verisi yok; THS belgelenmemiş. Bütçe kalemsiz.", alanlar: HAZIRLIK, butce: true,
      olcumler: [{ ad: "Örnek ders anketi", deger: topla(k.yarar), hedef: 30, birim: "cevap" }, { ad: "Not okuyan ya da test çözen", deger: k.kullanim.etkin, hedef: 50, birim: "öğrenci" }] },
  ];
  const isler = bolumler.map((b) => [...b.alanlar.map((a) => metinHazirMi(metin.get(a.anahtar))), ...b.olcumler.map((o) => o.deger >= o.hedef), ...(b.butce ? [butceHazir] : [])]);
  const hazir = isler.flat().filter(Boolean).length;

  return (
    <div className="space-y-6">
      <div className="kart">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="baslik text-2xl">BİGG başvuru paneli</h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">Ret gerekçeleri ve her birini kapatmak için gerekenler. Ölçümler siteden kendiliğinden sayılır; metinleri ve bütçeyi siz doldurursunuz.</p>
          </div>
          <Yazdir />
        </div>
        <p className="mt-5 font-bold"><span className="tabular-nums">{hazir} / {isler.flat().length}</span> iş hazır</p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-mavi-50"><div className="h-full rounded-full bg-mavi-500" style={{ width: `${(hazir / isler.flat().length) * 100}%` }} /></div>
        <nav aria-label="Başvuru başlıkları" className="yazdirmada-gizle mt-5 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
          {bolumler.map((b, i) => (
            <a key={b.baslik} href={`#bolum-${i + 1}`} className="flex justify-between gap-3 rounded-xl py-1.5 hover:text-mavi-700 hover:underline"><span>{b.baslik}</span><span className="tabular-nums text-slate-500">{isler[i].filter(Boolean).length} / {isler[i].length}</span></a>
          ))}
        </nav>
      </div>

      {bolumler.map((b, i) => (
        <section key={b.baslik} id={`bolum-${i + 1}`} className="kart scroll-mt-24">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="baslik text-xl">{b.baslik}</h3>
            <p className="shrink-0 text-sm text-slate-500">Önceki puan <b className="tabular-nums text-mavi-900">{b.puan}/10</b></p>
          </div>
          <p className="mt-2 rounded-2xl bg-limon px-4 py-2.5 text-sm text-limon-koyu"><b>Hakem:</b> {b.elestiri}</p>
          {b.olcumler.length > 0 && (
            <dl className="mt-4 divide-y divide-mavi-100 text-sm">
              {b.olcumler.map((o) => (
                <div key={o.ad} className="flex items-center justify-between gap-4 py-2">
                  <dt>{o.ad}</dt>
                  <dd className={`shrink-0 font-bold tabular-nums ${o.deger >= o.hedef ? "text-nane-koyu" : ""}`}>{o.deger.toLocaleString("tr-TR")} <span className="font-normal text-slate-500">/ hedef {o.hedef} {o.birim}</span></dd>
                </div>
              ))}
            </dl>
          )}
          {i === 3 && <p className="mt-3 text-sm">Canlı ürün bağlantısı: <Link href="/ornek-ders" className="font-semibold text-mavi-700 underline">/ornek-ders</Link> · <Link href="/admin/rapor" className="font-semibold text-mavi-700 underline">Kanıt raporunu aç</Link></p>}
          <div className="mt-2 divide-y divide-mavi-100">
            {b.alanlar.map((a) => <Metin key={a.anahtar} alan={a} deger={metin.get(a.anahtar) ?? ""} />)}
            {b.butce && <Butce ilk={kalemler} hazir={butceHazir} />}
          </div>
        </section>
      ))}
      <p className="text-sm text-slate-500">Hedef sayılar bizim çalışma hedefimizdir, TÜBİTAK şartı değildir. Güncel puan sınırını ve takvimi çağrı metninden kontrol edin.</p>
    </div>
  );
}
