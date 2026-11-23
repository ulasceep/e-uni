import { girisGerekli } from "@/lib/uyelik";
import FormKutusu from "@/components/FormKutusu";
import SifreYenileFormu from "./SifreYenileFormu";

export const metadata = { title: "Yeni şifre · e-üni" };

export default async function SifreYenile() {
  await girisGerekli("/sifre-yenile");
  return (
    <FormKutusu baslik="Yeni şifre belirle">
      <SifreYenileFormu />
    </FormKutusu>
  );
}
