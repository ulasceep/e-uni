import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-lacivert-900 text-lacivert-100">
      <div className="kapsayici grid gap-8 py-12 sm:grid-cols-3">
        <div>
          <p className="font-serif text-xl font-bold text-white">
            e-<span className="text-altin-400">üni</span>
          </p>
          <p className="mt-2 text-sm text-lacivert-200">
            Yapay zeka destekli testler, örnek vizeler ve ders notlarıyla sınavlara hazırlan.
          </p>
        </div>
        <div>
          <p className="font-semibold text-white">Keşfet</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link href="/dersler" className="hover:text-altin-300">Dersler</Link></li>
            <li><Link href="/testler" className="hover:text-altin-300">Testler</Link></li>
            <li><Link href="/notlar" className="hover:text-altin-300">Notlar</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Hesap</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link href="/giris" className="hover:text-altin-300">Giriş Yap</Link></li>
            <li><Link href="/panel" className="hover:text-altin-300">İlerlemem</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-lacivert-700 py-4 text-center text-xs text-lacivert-200">
        © {new Date().getFullYear()} e-üni · AI içerikleri hata içerebilir, resmi kaynaklarla doğrulayın.
      </div>
    </footer>
  );
}
