import type { Metadata } from "next";
import { AYAR_ALANLARI, siteAyarlari, VARSAYILAN_IADE } from "@/lib/siteAyarlari";
import AyarFormu from "./AyarFormu";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Ayarlar · Yönetim · e-üni", robots: { index: false } };

export default async function AyarlarSayfasi() {
  const a = await siteAyarlari();
  return (
    <AyarFormu
      alanlar={AYAR_ALANLARI.map((x) => ({ anahtar: x.anahtar, ad: x.ad, ornek: x.ornek, zorunlu: x.zorunlu, cok: "cok" in x && x.cok }))}
      degerler={a}
      varsayilanIade={VARSAYILAN_IADE}
    />
  );
}
