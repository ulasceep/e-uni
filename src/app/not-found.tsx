import Link from "next/link";

export default function Bulunamadi() {
  return (
    <div className="kapsayici grid min-h-[50vh] place-items-center py-16 text-center">
      <div>
        <p className="font-serif text-6xl font-bold text-altin-500">404</p>
        <h1 className="mt-2 font-serif text-2xl font-bold">Sayfa bulunamadı</h1>
        <Link href="/" className="btn-altin mt-6">Ana sayfaya dön</Link>
      </div>
    </div>
  );
}
