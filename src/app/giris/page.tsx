import type { Metadata } from "next";
import { redirect } from "next/navigation";
import FormKutusu from "@/components/FormKutusu";
import { oturumGetir } from "@/lib/uyelik";
import { guvenliYol } from "@/lib/guvenliYol";
import GirisFormu from "./GirisFormu";

export const metadata: Metadata = { title: "Giriş Yap · e-üni" };

export default async function GirisSayfasi({ searchParams }: { searchParams: Promise<{ sonra?: string; hata?: string; neden?: string }> }) {
  const { sonra, hata, neden } = await searchParams;
  const hedef = guvenliYol(sonra);
  if (await oturumGetir()) redirect(hedef);
  return (
    <FormKutusu baslik="Tekrar hoş geldin 👋" alt="Hesabına giriş yap.">
      <GirisFormu sonra={hedef} hata={hata === "baglanti" ? "Bağlantı geçersiz veya süresi dolmuş." : hata === "profil" ? "Hesap profilin eksik. Destek ile iletişime geç." : neden === "cihaz" ? "Hesabına başka bir cihazdan giriş yapıldığı için bu cihazdaki oturumun kapatıldı. Hesabın aynı anda en fazla 2 cihazda açık kalabilir." : undefined} />
    </FormKutusu>
  );
}
