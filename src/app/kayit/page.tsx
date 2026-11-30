import type { Metadata } from "next";
import { redirect } from "next/navigation";
import FormKutusu from "@/components/FormKutusu";
import { satisaHazirBolumIdleri, tumBolumler } from "@/lib/depo";
import { universiteler } from "@/lib/katalog";
import { oturumGetir } from "@/lib/uyelik";
import KayitFormu from "./KayitFormu";

export const metadata: Metadata = { title: "Üye Ol · e-üni" };

export default async function KayitSayfasi() {
  if (await oturumGetir()) redirect("/panel");
  const [bolumler, hazir] = await Promise.all([tumBolumler(), satisaHazirBolumIdleri().catch(() => new Set<string>())]);
  return (
    <FormKutusu genis baslik="Üye ol ✦" alt="Kayıt ücretsiz, kart bilgisi gerekmez. Kimlik doğrulaması yalnızca üyelik satın alırken yapılır.">
      <KayitFormu
        bolumler={bolumler.filter((b) => !b.id.startsWith("diger-")).map((b) => ({ id: b.id, ad: b.ad, duzey: b.duzey, hazir: hazir.has(b.id) }))}
        universiteler={universiteler.map((u) => ({ ad: u.ad, grup: u.grup }))}
      />
    </FormKutusu>
  );
}
