import Link from "next/link";

export default function Bulunamadi() {
  return (
    <div className="kapsayici grid min-h-[50vh] place-items-center py-16 text-center">
      <div>
        <p className="baslik text-6xl text-mavi-600">404</p>
        <h1 className="mt-2 baslik text-2xl">Sayfa bulunamadı</h1>
        <Link href="/" className="btn-ana mt-6">Ana sayfaya dön</Link>
      </div>
    </div>
  );
}
