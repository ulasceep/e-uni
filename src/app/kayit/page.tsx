import type { Metadata } from "next";
import { redirect } from "next/navigation";
import FormKutusu from "@/components/FormKutusu";
import { tumBolumler } from "@/lib/depo";
import { oturumGetir } from "@/lib/uyelik";
import KayitFormu from "./KayitFormu";

export const metadata: Metadata = { title: "Üye Ol · e-üni" };

export default async function KayitSayfasi() {
  if (await oturumGetir()) redirect("/panel");
  const bolumler = await tumBolumler();
  return (
    <FormKutusu genis baslik="Üye ol ✦" alt="Kimliğin e-Devlet (NVİ) üzerinden doğrulanır. Her T.C. Kimlik No ile tek hesap açılabilir.">
      <KayitFormu bolumler={bolumler.map((b) => ({ id: b.id, ad: b.ad }))} />
    </FormKutusu>
  );
}
