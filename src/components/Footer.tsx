import Link from "next/link";
import Logo from "./Logo";
import { siteAyarlari } from "@/lib/siteAyarlari";

export default async function Footer({ girisli }: { girisli: boolean }) {
  const a = await siteAyarlari();
  // E-ticaret künyesi (6563 sayılı Kanun): satıcı bilgileri
  const kunye = [a.unvan, a.adres, a.vergiDairesi && a.vergiNo ? `${a.vergiDairesi} V.D. ${a.vergiNo}` : "", a.mersis ? `MERSİS ${a.mersis}` : "", a.etbis ? `ETBİS ${a.etbis}` : ""].filter(Boolean);
  return (
    <footer className="mt-20 border-t border-mavi-100 bg-yuzey">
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
            <li><Link href="/rehber" className="hover:text-mavi-600">Ders rehberi</Link></li>
            <li><Link href="/ornek-ders" className="hover:text-mavi-600">Örnek ders</Link></li>
            <li><Link href="/icerik-ilkeleri" className="hover:text-mavi-600">İçerik ilkeleri ve hata bildirimi</Link></li>
            <li><Link href="/akademisyen" className="hover:text-mavi-600">Akademisyenler için</Link></li>
            {a.eposta && <li><a href={`mailto:${a.eposta}`} className="hover:text-mavi-600">İletişim: {a.eposta}</a></li>}
            {a.telefon && <li><a href={`tel:${a.telefon.replace(/[^\d+]/g, "")}`} className="hover:text-mavi-600">{a.telefon}</a></li>}
          </ul>
        </div>
        <div>
          <p className="font-bold">Hesap</p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            {girisli ? (<>
              <li><Link href="/panel" className="hover:text-mavi-600">Ana sayfam</Link></li>
              <li><Link href="/profil" className="hover:text-mavi-600">Hesabım</Link></li>
              <li><Link href="/uyelik" className="hover:text-mavi-600">Paketler</Link></li>
            </>) : (<>
              <li><Link href="/kayit" className="hover:text-mavi-600">Üye Ol</Link></li>
              <li><Link href="/giris" className="hover:text-mavi-600">Giriş Yap</Link></li>
            </>)}
          </ul>
        </div>
      </div>
      {kunye.length > 0 && (
        <p className="kapsayici pb-4 text-center text-xs text-slate-500">{kunye.join(" · ")}{a.kep ? ` · KEP: ${a.kep}` : ""}</p>
      )}
      <div className="border-t border-mavi-100 px-4 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} e-üni · AI içerikleri hata içerebilir, resmi kaynaklarla doğrulayın.
      </div>
    </footer>
  );
}
