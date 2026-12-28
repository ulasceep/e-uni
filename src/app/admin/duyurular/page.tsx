import type { Metadata } from "next";
import { duyurulariListele } from "@/lib/duyurular";
import { epostaHazirMi } from "@/lib/eposta";
import { pushHazirMi } from "@/lib/push";
import { tumBolumler } from "@/lib/depo";
import { universiteler } from "@/lib/katalog";
import DuyuruPaneli from "./DuyuruPaneli";
import { adminGerekli } from "@/lib/uyelik";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Duyurular · Yönetim · e-üni", robots: { index: false } };

export default async function DuyurularSayfasi() {
  await adminGerekli();
  const [liste, bolumler] = await Promise.all([duyurulariListele().catch(() => []), tumBolumler()]);
  return (
    <DuyuruPaneli
      gecmis={liste.map((d) => ({ ...d, olusturulma: d.olusturulma.toISOString() }))}
      universiteler={universiteler.map((u) => u.ad)}
      bolumler={bolumler.filter((b) => !b.id.startsWith("diger-")).map((b) => ({ id: b.id, ad: b.ad }))}
      pushHazir={pushHazirMi()}
      epostaHazir={epostaHazirMi()}
    />
  );
}
