import type { Metadata } from "next";
import Link from "next/link";
import FormKutusu from "@/components/FormKutusu";

export const metadata: Metadata = { title: "E-posta aboneliği · e-üni", robots: { index: false } };

export default async function EpostaIptal({ searchParams }: { searchParams: Promise<{ u?: string; t?: string; tamam?: string }> }) {
  const { u, t, tamam } = await searchParams;
  if (tamam) {
    return (
      <FormKutusu baslik="Abonelikten çıktın ✓" alt="Artık e-üni'den duyuru ve kampanya e-postası almayacaksın.">
        <p className="text-sm text-slate-600">Hesabınla ilgili zorunlu e-postalar (şifre sıfırlama gibi) gönderilmeye devam eder. Fikrini değiştirirsen Hesabım sayfasından yeniden açabilirsin.</p>
        <Link href="/" className="btn-cerceve mt-4">Ana sayfaya dön</Link>
      </FormKutusu>
    );
  }
  return (
    <FormKutusu baslik="E-posta aboneliği" alt="Duyuru ve kampanya e-postalarından çıkmak istiyor musun?">
      {u && t ? (
        <form action={`/api/eposta-iptal`} method="post">
          <input type="hidden" name="u" value={u} />
          <input type="hidden" name="t" value={t} />
          <button className="btn-ana w-full">Abonelikten çık</button>
        </form>
      ) : (
        <p className="text-sm text-slate-600">Bağlantı eksik. E-postadaki “Abonelikten çık” bağlantısını kullan ya da Hesabım sayfasından ayarı kapat.</p>
      )}
    </FormKutusu>
  );
}
