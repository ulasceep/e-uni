"use client";

import Link from "next/link";
import Logo from "./Logo";

// Tarayıcı bileşeni: sunucu bileşeniyken içeriği ayrı parça olarak iniyor, yavaş bağlantıda React sayfayı baştan çiziyordu (#418)
export default function Footer({ girisli, kunye, yil }: { girisli: boolean; kunye: string; yil: number }) {
  return (
    <footer className="mt-20 border-t border-mavi-100 bg-yuzey">
      <div className="kapsayici grid grid-cols-2 gap-8 py-12 sm:grid-cols-3">
        <div className="col-span-2 sm:col-span-1">
          <Logo />
          <p className="mt-3 text-sm text-slate-500">Çözümü okuma, adım adım kendin çöz.</p>
        </div>
        <div>
          <p className="font-bold">Kurumsal</p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li><Link href="/uyelik" className="hover:text-mavi-600">Üyelik & fiyatlar</Link></li>
            <li><Link href="/kvkk" className="hover:text-mavi-600">KVKK Aydınlatma Metni</Link></li>
            <li><Link href="/sozlesme" className="hover:text-mavi-600">Mesafeli Satış Sözleşmesi</Link></li>
            <li><Link href="/iade" className="hover:text-mavi-600">İptal ve iade</Link></li>
            <li><Link href="/iletisim" className="hover:text-mavi-600">İletişim</Link></li>
            <li><Link href="/rehber" className="hover:text-mavi-600">Ders rehberi</Link></li>
            <li><Link href="/ornek-ders" className="hover:text-mavi-600">Örnek ders</Link></li>
            <li><Link href="/icerik-ilkeleri" className="hover:text-mavi-600">İçerik ilkeleri</Link></li>
            <li><Link href="/akademisyen" className="hover:text-mavi-600">Akademisyenler için</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold">Hesap</p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            {girisli ? (<>
              <li><Link href="/panel" className="hover:text-mavi-600">Ana sayfam</Link></li>
              <li><Link href="/profil" className="hover:text-mavi-600">Hesabım</Link></li>
            </>) : (<>
              <li><Link href="/kayit" className="hover:text-mavi-600">Üye Ol</Link></li>
              <li><Link href="/giris" className="hover:text-mavi-600">Giriş Yap</Link></li>
            </>)}
          </ul>
        </div>
      </div>
      {kunye && (
        <p className="kapsayici pb-4 text-center text-xs text-slate-500">{kunye}</p>
      )}
      <div className="border-t border-mavi-100 px-4 py-4 text-center text-xs text-slate-400">
        <p className="mb-1 text-slate-500">E-Üni bağımsız bir eğitim teknolojisi platformudur; herhangi bir üniversite veya resmi kurumla bağlantısı bulunmamaktadır.</p>
        © {yil} e-üni · Yapay zekâ içerikleri hata içerebilir; kaynağından doğrula.
      </div>
    </footer>
  );
}
