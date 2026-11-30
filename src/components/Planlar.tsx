import Link from "next/link";
import { tasarrufHesapla, type Paket } from "@/lib/paketler";
import { DONEMLIK_DERS_SINIRI, tlYaz, YILLIK_GUN } from "@/lib/uyelik";

const ortak = ["Konu anlatımı, notlar ve videolar", "Sınırsız test, örnek vize ve final", "Yanlış defteri ve günlük çalışma planı", "Kişisel asistan", "Kendi notundan özet ve örnek vize"];
// İngilizce Hazırlık: bölüm derslerinden ayrı; içerikler kademeli ekleniyor (olmayan bir şey vaat edilmez)
const ingilizceMaddeler = ["Hazırlık okulu sınavlarına yönelik içerik", "Bölüm derslerinden ayrı, kendi başına bir paket", "İçerikler kademeli olarak ekleniyor"];

export default function Planlar({ paketler, hedef, kapali = false }: { paketler: Paket[]; hedef: (paketId: string) => string; kapali?: boolean }) {
  if (!paketler.length) return <p className="text-center text-slate-600">Şu an satışta paket yok.</p>;
  return (
    <div className={`grid gap-6 ${paketler.length === 1 ? "mx-auto max-w-md" : paketler.length === 2 ? "md:grid-cols-2" : paketler.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2 xl:grid-cols-4"}`}>
      {paketler.map((p) => {
        const tasarruf = tasarrufHesapla(paketler, p);
        const ay = Math.round(p.gun / 30.4);
        const sinir = p.dersSiniri ?? (p.gun >= YILLIK_GUN ? null : DONEMLIK_DERS_SINIRI);
        return (
          <div key={p.id} className={`kart relative flex flex-col ${p.oneCikan ? "border-2 border-mavi-400 shadow-kabarik" : ""}`}>
            {(p.oneCikan || tasarruf > 0) && (
              <span className="etiket absolute -top-3 left-6 bg-limon text-limon-koyu shadow-kart">{tasarruf > 0 ? `⭐ ${tlYaz(tasarruf)} tasarruf` : "⭐ Önerilen"}</span>
            )}
            <p className="text-lg font-bold">{p.ad}</p>
            <p className="text-sm text-slate-500">{p.aciklama}</p>
            <p className="mt-4"><span className="text-4xl font-extrabold tracking-tight">{tlYaz(p.fiyatKurus)}</span></p>
            <p className="text-sm text-slate-500">{ay >= 1 ? `${ay} ay` : `${p.gun} gün`}{ay >= 2 ? ` · aylık ~${tlYaz(Math.round(p.fiyatKurus / ay))}` : ""}</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm">
              {(p.tur === "ingilizce" ? ingilizceMaddeler : [sinir ? `Seçtiğin ${sinir} ders, tüm haftalar` : "Bölümündeki tüm dersler, tüm haftalar", ...ortak]).map((o) => (
                <li key={o} className="flex gap-2"><span className="text-nane-koyu">✓</span>{o}</li>
              ))}
            </ul>
            {kapali ? (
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
