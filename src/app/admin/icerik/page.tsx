import type { Metadata } from "next";
import { mufredatKaynaklari, tumBolumler, tumDersler } from "@/lib/depo";
import { aiHazirMi } from "@/lib/ai";
import { adminGerekli } from "@/lib/uyelik";
import IcerikPaneli from "./IcerikPaneli";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "İçerik · Yönetim · e-üni", robots: { index: false } };

export default async function AdminSayfasi() {
  await adminGerekli();
  const [bolumler, dersler] = await Promise.all([tumBolumler(), tumDersler()]);
  // Tek sorgu: derslerin müfredat kaynakları (her ders için ayrı sorgu atmak bağlantı havuzunu tıkayabiliyor)
  const kaynaklar = await mufredatKaynaklari();
  const hazir = dersler.filter((d) => kaynaklar.get(d.id) === "ai").map((d) => d.id);
  return <IcerikPaneli bolumler={bolumler} dersler={dersler} aiMufredatli={hazir} aiHazir={aiHazirMi()} />;
}
