import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GecisCubugu from "@/components/GecisCubugu";
import { Suspense } from "react";
import { adminMi, oturumGetir } from "@/lib/uyelik";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-jakarta", display: "swap" });

const siteAdresi = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteAdresi),
  title: "e-üni · AI destekli sınav hazırlık",
  description: "Her bölüm, her ders, her konu için hafta hafta testler, örnek vize ve final, yanlış defteri ve kişisel çalışma planı.",
  applicationName: "e-üni",
  appleWebApp: { capable: true, title: "e-üni", statusBarStyle: "default" },
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "e-üni",
    title: "e-üni · Sınavlara hafta hafta, akıllıca hazırlan",
    description: "Doğrulanmış soru havuzu, örnek vize ve final, yanlış defteri ve kişisel çalışma planı.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#3e9bf2",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const o = await oturumGetir().catch(() => null);
  const kullanici = o ? { ad: o.profil?.ad ?? "", admin: adminMi(o), uyelikAktif: o.uyelik.aktif } : null;
  return (
    <html lang="tr" className={jakarta.variable}>
      <body className="flex min-h-screen flex-col">
        <Suspense fallback={null}><GecisCubugu /></Suspense>
        <Navbar kullanici={kullanici} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
