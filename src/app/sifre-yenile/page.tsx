import Link from "next/link";
import { cookies } from "next/headers";
import { girisGerekli } from "@/lib/uyelik";
import { SIFIRLAMA_CEREZI, sifirlamaIzniGecerli } from "@/lib/sifirlamaIzni";
import FormKutusu from "@/components/FormKutusu";
import SifreYenileFormu from "./SifreYenileFormu";

export const metadata = { title: "Yeni şifre · e-üni" };

export default async function SifreYenile() {
  const oturum = await girisGerekli("/sifre-yenile");
  // Bu sayfa yalnızca e-postadaki sıfırlama bağlantısıyla gelindiğinde şifre değiştirir
  const izinli = sifirlamaIzniGecerli((await cookies()).get(SIFIRLAMA_CEREZI)?.value, oturum.kullaniciId);
  return (
    <FormKutusu baslik="Yeni şifre belirle">
      {izinli ? <SifreYenileFormu /> : (
        <div className="space-y-3 text-sm text-slate-600">
          <p>Sıfırlama bağlantısının süresi dolmuş.</p>
          <p>Şifreni biliyorsan <Link href="/profil" className="font-bold text-mavi-600 underline">Hesabım</Link> sayfasından değiştirebilirsin. Bilmiyorsan <Link href="/sifremi-unuttum" className="font-bold text-mavi-600 underline">yeni bağlantı iste</Link>.</p>
        </div>
      )}
    </FormKutusu>
  );
}
