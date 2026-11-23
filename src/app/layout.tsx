import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { adminMi, oturumGetir } from "@/lib/uyelik";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  title: "e-üni · AI destekli sınav hazırlık",
  description: "Her bölüm, her ders, her konu için AI destekli testler, örnek vize/final ve notlar.",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const o = await oturumGetir().catch(() => null);
  const kullanici = o ? { ad: o.profil?.ad ?? "", admin: adminMi(o), uyelikAktif: o.uyelik.aktif } : null;
  return (
    <html lang="tr" className={jakarta.variable}>
      <body className="flex min-h-screen flex-col">
        <Navbar kullanici={kullanici} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
