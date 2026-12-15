import { profilGerekli } from "@/lib/uyelik";
import DozAlistirmasi from "./DozAlistirmasi";

export const metadata = { title: "İlaç dozu hesaplama alıştırması · e-üni", robots: { index: false } };

export default async function DozHesaplama() {
  await profilGerekli("/alistirma/doz-hesaplama");
  return (
    <div className="kapsayici py-10">
      <p className="text-sm font-bold text-mavi-600">Hemşirelik · Alıştırma</p>
      <h1 className="baslik text-3xl sm:text-4xl">İlaç dozu hesaplama</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Damla hızı, pompa ayarı, tablet, şurup, mg/kg, flakon sulandırma ve birim çevirme. Her soru farklı sayılarla gelir;
        cevabını yaz, çözümün adım adım gösterilsin.
      </p>
      <DozAlistirmasi />
      <p className="mt-8 max-w-2xl text-xs text-slate-500">Bu sayfa sınava hazırlık alıştırmasıdır. Klinikte doz, hekim istemine ve kurumun ilaç protokolüne göre uygulanır.</p>
    </div>
  );
}
