import Link from "next/link";

export const metadata = { title: "İlerlemem · e-üni" };

export default function Sayfa() {
  return (
    <div className="kapsayici grid min-h-[50vh] place-items-center py-16 text-center">
      <div>
        <span className="etiket bg-limon text-limon-koyu">🚧 Yapım aşamasında</span>
        <h1 className="mt-4 baslik text-4xl">İlerlemem</h1>
        <p className="mt-2 text-slate-600">Çözdüğün testler ve başarı grafiğin çok yakında burada.</p>
        <Link href="/dersler" className="btn-ana mt-6">Derslere göz at</Link>
      </div>
    </div>
  );
}
