import Link from "next/link";
import { PLANLAR, tlYaz, type PlanId } from "@/lib/uyelik";

const ortak = ["Bölümündeki tüm dersler", "Haftalık AI müfredat", "Sınırsız örnek vize & final", "Klasik sorularda AI puanlama", "İlerleme takibi", "AI ders notları (yakında)"];

export default function Planlar({ hedef }: { hedef: (plan: PlanId) => string }) {
  const donemAylik = PLANLAR.donem.fiyatKurus * 2;
  const tasarruf = donemAylik - PLANLAR.yil.fiyatKurus;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {(Object.keys(PLANLAR) as PlanId[]).map((id) => {
        const p = PLANLAR[id];
        const one = id === "yil";
        return (
          <div key={id} className={`kart relative flex flex-col ${one ? "border-2 border-mavi-400 shadow-kabarik" : ""}`}>
            {one && <span className="etiket absolute -top-3 left-6 bg-limon text-limon-koyu shadow-kart">⭐ {tlYaz(tasarruf)} tasarruf</span>}
            <p className="text-lg font-bold">{p.ad}</p>
            <p className="text-sm text-slate-500">{p.aciklama}</p>
            <p className="mt-4"><span className="text-4xl font-extrabold tracking-tight">{tlYaz(p.fiyatKurus)}</span></p>
            {one && <p className="text-sm text-slate-500">Dönem başına {tlYaz(p.fiyatKurus / 2)}</p>}
            <ul className="mt-5 flex-1 space-y-2 text-sm">
              {ortak.map((o) => <li key={o} className="flex gap-2"><span className="text-nane-koyu">✓</span>{o}</li>)}
            </ul>
            <Link href={hedef(id)} className={`${one ? "btn-ana" : "btn-cerceve"} mt-6 w-full`}>{p.ad} al</Link>
          </div>
        );
      })}
    </div>
  );
}
