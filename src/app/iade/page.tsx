import { siteAyarlari } from "@/lib/siteAyarlari";
import { sozlesmeMaddeleri } from "@/lib/sozlesme";
import YasalMetin from "@/components/YasalMetin";

export const dynamic = "force-dynamic";
export const metadata = { title: "İptal ve İade · e-üni" };

export default async function Iade() {
  const m = sozlesmeMaddeleri(await siteAyarlari(), { alici: "", ucretler: [] });
  // Sözleşmedeki cayma, iade ve canlı ders maddelerinin aynısı
  return <YasalMetin baslik="İptal ve İade" bolumler={m.slice(3, 6).map(([b, p]) => [b.replace(/^\d+\. /, ""), p])} />;
}
