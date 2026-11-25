import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { mufredatliDersIdleri, tumBolumler, tumDersler, tumFakulteler } from "@/lib/depo";
import BolumGezgini from "./BolumGezgini";
import { adminMi, profilGerekli } from "@/lib/uyelik";


export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Dersler · e-üni" };

export default async function DerslerSayfasi() {
  const oturum = await profilGerekli("/dersler");
  // Öğrenci yalnızca kendi bölümünü görür
  if (!adminMi(oturum)) redirect(`/dersler/${oturum.profil.bolumId}`);
  const [alanlar, bolumler, dersler, hazir] = await Promise.all([tumFakulteler(), tumBolumler(), tumDersler(), mufredatliDersIdleri()]);
  const veri = bolumler.map((b) => {
    const l = dersler.filter((d) => d.bolumId === b.id);
    return { id: b.id, ad: b.ad, ikon: b.ikon, alan: b.fakulteId, duzey: b.duzey, ders: l.length, hazir: l.filter((d) => hazir.has(d.id)).length };
  });
  return (
    <div className="kapsayici py-12">
      <h1 className="baslik text-4xl">Bölümler</h1>
      <p className="mt-2 text-slate-600">{bolumler.length} bölüm (YÖK Atlas lisans ve önlisans programları). Ders listesi eklenen bölümler öğrencilere açılır.</p>
      <BolumGezgini bolumler={veri} alanlar={alanlar.map((a) => ({ id: a.id, ad: a.ad }))} />
    </div>
  );
}
