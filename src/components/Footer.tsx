import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-mavi-100 bg-white">
      <div className="kapsayici grid gap-8 py-12 sm:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-slate-500">Yapay zeka destekli testler, örnek vizeler ve ders notlarıyla sınavlara hazırlan.</p>
        </div>
        <div>
          <p className="font-bold">Kurumsal</p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li><Link href="/uyelik" className="hover:text-mavi-600">Üyelik & fiyatlar</Link></li>
            <li><Link href="/kvkk" className="hover:text-mavi-600">KVKK Aydınlatma Metni</Link></li>
            <li><Link href="/sozlesme" className="hover:text-mavi-600">Mesafeli Satış Sözleşmesi</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold">Hesap</p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li><Link href="/kayit" className="hover:text-mavi-600">Üye Ol</Link></li>
            <li><Link href="/giris" className="hover:text-mavi-600">Giriş Yap</Link></li>
            <li><Link href="/panel" className="hover:text-mavi-600">İlerlemem</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-mavi-100 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} e-üni · AI içerikleri hata içerebilir, resmi kaynaklarla doğrulayın.
      </div>
    </footer>
  );
}
