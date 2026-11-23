import type { Metadata } from "next";
import { mufredatGetir, tumBolumler, tumDersler } from "@/lib/depo";
import { aiHazirMi } from "@/lib/ai";
import { adminGerekli } from "@/lib/uyelik";
import IcerikPaneli from "./IcerikPaneli";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "İçerik · Yönetim · e-üni", robots: { index: false } };

export default async function AdminSayfasi() {
  await adminGerekli();
  const [bolumler, dersler] = await Promise.all([tumBolumler(), tumDersler()]);
  const hazir = (await Promise.all(dersler.map(async (d) => ((await mufredatGetir(d.id))?.kaynak === "ai" ? d.id : null)))).filter(
    (x): x is string => Boolean(x),
  );
  return <IcerikPaneli bolumler={bolumler} dersler={dersler} aiMufredatli={hazir} aiHazir={aiHazirMi()} />;
}
