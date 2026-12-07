import type { Metadata } from "next";
import Ikon from "@/components/Ikon";
import { notFound } from "next/navigation";
import NotGosterici from "@/components/NotGosterici";
import Yol from "@/components/Yol";
import { dersGetir } from "@/lib/depo";
import { notGetir } from "@/lib/notAsistani";
import { uyelikGerekli } from "@/lib/uyelik";
import { goreceliGun } from "@/lib/zaman";
import { Bekleyen, NotCalisma, SilDugmesi, TekrarDene } from "./Bilesenler";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Notum · e-üni" };

export default async function NotSayfasi({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const oturum = await uyelikGerekli(`/asistan/notlar/${id}`);
  const n = await notGetir(oturum.kullaniciId, id);
  if (!n) notFound();
  const ders = n.dersId ? await dersGetir(n.dersId) : undefined;
  const dosyaOzeti = n.dosyalar.length === 1 && n.dosyalar[0].tur === "metin" ? "Yazılı not" : n.dosyalar.map((d) => d.ad).join(", ");

  return (
    <div className="kapsayici py-12">
      <Yol parcalar={[{ ad: "Asistanım", href: "/asistan" }, { ad: "Not asistanı", href: "/asistan/notlar" }, { ad: n.baslik }]} />
      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          {ders && <p className="text-sm font-semibold text-mavi-600">{ders.kod} · {ders.ad}</p>}
          <h1 className="baslik text-3xl sm:text-4xl">{n.baslik}</h1>
          <p className="mt-1 truncate text-sm text-slate-500">{dosyaOzeti} · {goreceliGun(n.olusturulma)}</p>
        </div>
        <SilDugmesi id={n.id} />
      </div>

      {(n.durum === "isleniyor" || n.durum === "yukleniyor") && <Bekleyen id={n.id} />}

      {n.durum === "hata" && (
        <div className="kart mx-auto mt-8 max-w-xl text-center">
          <Ikon ad="uyari" boyut={32} className="mx-auto text-mavi-600" />
          <p className="mt-2 text-lg font-bold">Bu not hazırlanamadı</p>
          <p className="mt-1 text-sm text-slate-600">{n.hata ?? "Bilinmeyen bir sorun oluştu."}</p>
          <p className="mt-1 text-xs text-slate-400">Bu deneme aylık hakkından düşmedi.</p>
          <div className="mt-4 flex justify-center"><TekrarDene id={n.id} /></div>
        </div>
      )}

      {n.durum === "hazir" && (
        <NotCalisma
          id={n.id}
          ozet={<NotGosterici md={n.ozet ?? ""} ilkBaslikGizle={false} />}
          kartlar={n.kartlar}
          bilinen={n.bilinenKartlar}
          vize={n.vize}
          kavramlar={n.kavramlar}
        />
      )}
      {n.durum === "hazir" && (
        <p className="mt-8 text-center text-xs text-slate-400">İçerik yapay zekayla senin notlarından hazırlandı; önemli bilgileri ders kaynaklarınla doğrulamayı unutma.</p>
      )}
    </div>
  );
}
