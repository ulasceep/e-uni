import type { Metadata } from "next";
import { tumPaketler } from "@/lib/paketler";
import PaketYonetimi from "./PaketYonetimi";
import { adminGerekli } from "@/lib/uyelik";

export const metadata: Metadata = { title: "Paketler · Yönetim · e-üni", robots: { index: false } };

export default async function Paketler() {
  await adminGerekli();
  return <PaketYonetimi paketler={await tumPaketler()} />;
}
