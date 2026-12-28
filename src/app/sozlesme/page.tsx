import { aktifPaketler } from "@/lib/paketler";
import { tlYaz } from "@/lib/uyelik";
import { siteAyarlari } from "@/lib/siteAyarlari";
import { sozlesmeMaddeleri } from "@/lib/sozlesme";
import YasalMetin from "@/components/YasalMetin";

export const dynamic = "force-dynamic";
export const metadata = { title: "Mesafeli Satış Sözleşmesi · e-üni" };

export default async function Sozlesme() {
  const [paketler, a] = await Promise.all([aktifPaketler().catch(() => []), siteAyarlari()]);
  return <YasalMetin baslik="Mesafeli Satış Sözleşmesi" bolumler={sozlesmeMaddeleri(a, {
    alici: "Platforma üye olan ve ödeme yapan kişi.",
    ucretler: paketler.map((p) => `${p.ad}: ${tlYaz(p.fiyatKurus)} (KDV dahil), ${p.gun} gün`),
  })} />;
}
