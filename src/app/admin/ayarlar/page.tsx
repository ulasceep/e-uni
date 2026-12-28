import type { Metadata } from "next";
import { AYAR_ALANLARI, siteAyarlari, VARSAYILAN_IADE } from "@/lib/siteAyarlari";
import AyarFormu from "./AyarFormu";
import { adminGerekli } from "@/lib/uyelik";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Ayarlar · Yönetim · e-üni", robots: { index: false } };

export default async function AyarlarSayfasi() {
  await adminGerekli();
  const a = await siteAyarlari();
  return (
    <AyarFormu
      alanlar={AYAR_ALANLARI.map((x) => ({ anahtar: x.anahtar, ad: x.ad, ornek: x.ornek, zorunlu: x.zorunlu, cok: "cok" in x && x.cok }))}
      degerler={a}
      varsayilanIade={VARSAYILAN_IADE}
    />
  );
}
