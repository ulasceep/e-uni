import Link from "next/link";
import { tasarrufHesapla, type Paket } from "@/lib/paketler";
import KpssSecici from "./KpssSecici";
import { DONEMLIK_DERS_SINIRI, tlYaz, YILLIK_GUN } from "@/lib/uyelik";

const ortak = ["Konu anlatımı, notlar ve videolar", "Sınırsız test, örnek vize ve final", "Yanlış defteri ve günlük çalışma planı", "Kişisel asistan", "Kendi notundan özet ve örnek vize"];
// Bölüm dışı paketler: bölüm derslerinden ayrı; içerikler kademeli ekleniyor (olmayan bir şey vaat edilmez)
const ayri = "Bölüm derslerinden ayrı, kendi başına bir paket";
const kademeli = "İçerikler kademeli olarak ekleniyor";
const ekMaddeler = {
  ingilizce: ["Hazırlık okulu sınavlarına yönelik içerik", ayri, kademeli],
  ales: ["ALES'e yönelik içerik", ayri, kademeli],
  kpss: ["Ön Lisans, Lisans ya da Ortaöğretim", ayri, kademeli],
};
const KPSS_SIRASI = ["kpss-onlisans", "kpss-lisans", "kpss-ortaogretim"];
const kpssDuzey = (ad: string) => ad.replace(/^KPSS\s*/, "");

/** kapali: bölümün satışı henüz açılmadı (yalnızca bölüm paketlerini etkiler) */
export default function Planlar({ paketler, hedef, kapali = false }: { paketler: Paket[]; hedef: (paketId: string) => string; kapali?: boolean }) {
  if (!paketler.length) return <p className="text-center text-slate-600">Şu an satışta paket yok.</p>;
  // KPSS düzeyleri tek kartta gösterilir
  const kpss = paketler.filter((p) => p.tur === "kpss").sort((a, b) => KPSS_SIRASI.indexOf(a.id) - KPSS_SIRASI.indexOf(b.id));
  const kartlar = paketler.filter((p) => p.tur !== "kpss" || p.id === kpss[0].id);
  return (
    <div className={`grid gap-6 ${kartlar.length === 1 ? "mx-auto max-w-md" : kartlar.length === 2 ? "md:grid-cols-2" : kartlar.length === 4 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-2 lg:grid-cols-3"}`}>
      {kartlar.map((p) => {
        const tasarruf = tasarrufHesapla(paketler, p);
        const ay = Math.round(p.gun / 30.4);
        const sinir = p.dersSiniri ?? (p.gun >= YILLIK_GUN ? null : DONEMLIK_DERS_SINIRI);
        return (
          <div key={p.id} className={`kart relative flex flex-col ${p.oneCikan ? "border-2 border-mavi-400" : ""}`}>
            {(p.oneCikan || tasarruf > 0) && (
              <span className="etiket absolute -top-3 left-6 bg-seftali text-seftali-koyu">{tasarruf > 0 ? `${tlYaz(tasarruf)} tasarruf` : "Önerilen"}</span>
            )}
            <p className="text-lg font-bold">{p.tur === "kpss" ? "KPSS" : p.ad}</p>
            <p className="mt-4"><span className="text-4xl font-bold tracking-tight">{tlYaz(p.fiyatKurus)}</span></p>
            <p className="text-sm text-slate-500">{ay >= 1 ? `${ay} ay` : `${p.gun} gün`}{ay >= 2 ? ` · aylık ~${tlYaz(Math.round(p.fiyatKurus / ay))}` : ""}</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm">
              {(p.tur !== "bolum" ? ekMaddeler[p.tur] : [sinir ? `Seçtiğin ${sinir} ders, tüm haftalar` : "Bölümündeki tüm dersler, tüm haftalar", ...ortak]).map((o) => (
                <li key={o} className="flex gap-2"><span className="text-nane-koyu">✓</span>{o}</li>
              ))}
            </ul>
            {p.tur === "kpss" ? (
              <KpssSecici secenekler={kpss.map((k) => ({ ad: kpssDuzey(k.ad), href: hedef(k.id) }))} />
            ) : kapali && p.tur === "bolum" ? (
              <span aria-disabled className="btn-cerceve mt-6 w-full cursor-not-allowed opacity-60">Yakında satışta</span>
            ) : (
              <Link href={hedef(p.id)} className={`${p.oneCikan ? "btn-ana" : "btn-cerceve"} mt-6 w-full`}>Satın al</Link>
            )}
          </div>
        );
      })}
    </div>
  );
}
