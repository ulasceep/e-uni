import Link from "next/link";

export const metadata = { title: "Giriş Yap · e-üni" };

export default function Sayfa() {
  return (
    <div className="kapsayici grid min-h-[50vh] place-items-center py-16 text-center">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-altin-600">Yapım aşamasında</p>
        <h1 className="mt-2 font-serif text-4xl font-bold">Giriş Yap</h1>
        <p className="mt-2 text-lacivert-700">Üyelik ve giriş çok yakında burada.</p>
        <Link href="/dersler" className="btn-altin mt-6">Derslere göz at</Link>
      </div>
    </div>
  );
}
