import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GecisCubugu from "@/components/GecisCubugu";
import KaynakYakalayici from "@/components/KaynakYakalayici";
import ZiyaretSayaci from "@/components/ZiyaretSayaci";
import { Suspense } from "react";
import { cookies, headers } from "next/headers";
import { siteAyarlari } from "@/lib/siteAyarlari";
import { adminMi, oturumGetir } from "@/lib/uyelik";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-jakarta", display: "swap" });
// Formüller için STIX Two Math (küçültülmüş); yalnızca formül olan sayfada iner
const matematik = localFont({ src: "../fonts/euni-matematik.woff2", variable: "--font-matematik", display: "swap", preload: false, adjustFontFallback: false });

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
    description: "Soru havuzu, örnek vize ve final, yanlış defteri ve kişisel çalışma planı.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f3f9ff" }, { media: "(prefers-color-scheme: dark)", color: "#0a111f" }],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Görünüm tercihi (Hesabım > Görünüm) çerezde tutulur; sunucu doğru temayla çizer, sayfa açılırken renk sıçraması olmaz
  const tercih = (await cookies()).get("tema")?.value;
  const tema = tercih === "koyu" || tercih === "sistem" ? tercih : "acik";
  // Site açılış öncesi moddaysa (middleware "Çok yakında" sayfasına yönlendirdi) menü ve alt bilgi gösterilmez
  if ((await headers()).get("x-euni-yakinda") === "1") {
    return (
      <html lang="tr" className={`${jakarta.variable} ${matematik.variable}`} data-tema={tema}>
        <body className="min-h-screen"><ZiyaretSayaci /><main id="icerik">{children}</main></body>
      </html>
    );
  }
  const [o, a] = await Promise.all([oturumGetir().catch(() => null), siteAyarlari()]);
  // E-ticaret künyesi (6563 sayılı Kanun): satıcı bilgileri
  const kunye = [a.unvan, a.adres, a.vergiDairesi && a.vergiNo ? `${a.vergiDairesi} V.D. ${a.vergiNo}` : "", a.mersis ? `MERSİS ${a.mersis}` : "", a.etbis ? `ETBİS ${a.etbis}` : ""].filter(Boolean);
  if (kunye.length && a.kep) kunye.push(`KEP: ${a.kep}`);
  const kullanici = o ? { ad: o.profil?.ad ?? "", admin: adminMi(o), uyelikAktif: o.uyelik.aktif } : null;
  return (
    <html lang="tr" className={`${jakarta.variable} ${matematik.variable}`} data-tema={tema}>
      <body className={`flex min-h-screen flex-col ${kullanici ? "alt-cubuk-boslugu" : ""}`}>
        <a href="#icerik" className="fixed left-3 top-3 z-[60] -translate-y-24 rounded-full bg-dugme px-4 py-2 text-sm font-bold text-white shadow-kabarik transition-transform focus:translate-y-0">İçeriğe geç</a>
        <Suspense fallback={null}><GecisCubugu /></Suspense>
        <KaynakYakalayici />
        {!kullanici?.admin && <ZiyaretSayaci />}
        <Navbar kullanici={kullanici} />
        <main id="icerik" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <Footer girisli={Boolean(kullanici)} kunye={kunye.join(" · ")} yil={new Date().getFullYear()} />
      </body>
    </html>
  );
}
