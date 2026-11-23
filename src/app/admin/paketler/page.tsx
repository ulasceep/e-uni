import type { Metadata } from "next";
import { tumPaketler } from "@/lib/paketler";
import PaketYonetimi from "./PaketYonetimi";

export const metadata: Metadata = { title: "Paketler · Yönetim · e-üni", robots: { index: false } };

export default async function Paketler() {
  return <PaketYonetimi paketler={await tumPaketler()} />;
}
