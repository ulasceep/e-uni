import type { Metadata } from "next";
import { indirimKodlari } from "@/lib/indirim";
import { tumPaketler } from "@/lib/paketler";
import IndirimPaneli from "./IndirimPaneli";
import { adminGerekli } from "@/lib/uyelik";

export const metadata: Metadata = { title: "İndirim kodları · Yönetim · e-üni", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function IndirimSayfasi() {
  await adminGerekli();
  const [kodlar, paketler] = await Promise.all([indirimKodlari().catch(() => null), tumPaketler()]);
  if (!kodlar) return <p className="kart text-sm text-pembe-koyu">Tablo bulunamadı. Supabase SQL Editor&apos;da <b>20-guncelleme-indirim-kodlari.sql</b> dosyasını çalıştırın.</p>;
  return <IndirimPaneli kodlar={kodlar} paketler={paketler.map((p) => ({ id: p.id, ad: p.ad }))} />;
}
