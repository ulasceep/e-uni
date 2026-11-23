import Link from "next/link";
import type { Oneri } from "@/lib/asistan";

const STIL: Record<Oneri["tur"], { ikon: string; zemin: string; yazi: string }> = {
  zayif: { ikon: "!", zemin: "bg-pembe", yazi: "text-pembe-koyu" },
  dusus: { ikon: "↘", zemin: "bg-pembe", yazi: "text-pembe-koyu" },
  zorluk: { ikon: "◆", zemin: "bg-seftali", yazi: "text-seftali-koyu" },
  tip: { ikon: "✎", zemin: "bg-seftali", yazi: "text-seftali-koyu" },
  pekistir: { ikon: "↗", zemin: "bg-limon", yazi: "text-limon-koyu" },
  "test-et": { ikon: "?", zemin: "bg-lila", yazi: "text-lila-koyu" },
  "konuya-bak": { ikon: "❖", zemin: "bg-lila", yazi: "text-lila-koyu" },
  baslanmadi: { ikon: "○", zemin: "bg-mavi-100", yazi: "text-mavi-700" },
  baslangic: { ikon: "✦", zemin: "bg-mavi-100", yazi: "text-mavi-700" },
  tebrik: { ikon: "✓", zemin: "bg-nane", yazi: "text-nane-koyu" },
};

export default function OneriKartlari({ oneriler, sinir }: { oneriler: Oneri[]; sinir?: number }) {
  const liste = sinir ? oneriler.slice(0, sinir) : oneriler;
  if (!liste.length) return <p className="text-sm text-slate-600">Şu an önerim yok. Biraz daha soru çözdükçe seni daha iyi tanıyacağım.</p>;
  return (
    <ul className="space-y-3">
      {liste.map((o, i) => {
        const s = STIL[o.tur];
        return (
          <li key={i} className="kart flex gap-4 p-4">
            <span aria-hidden className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl text-lg font-extrabold ${s.zemin} ${s.yazi}`}>{s.ikon}</span>
            <div className="min-w-0 flex-1">
              <p className="font-bold">{o.baslik}</p>
              <p className="mt-0.5 text-sm text-slate-600">{o.aciklama}</p>
              {o.eylem && <Link href={o.eylem.href} className="btn-cerceve mt-3 px-4 py-1.5 text-sm">{o.eylem.etiket} →</Link>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
