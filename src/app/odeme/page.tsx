import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { bolumGetir } from "@/lib/depo";
import { paytrHazirMi } from "@/lib/paytr";
import { PLANLAR, girisGerekli, tlYaz, type PlanId } from "@/lib/uyelik";
import OdemeFormu from "./OdemeFormu";

export const metadata: Metadata = { title: "Ödeme · e-üni", robots: { index: false } };

export default async function OdemeSayfasi({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan } = await searchParams;
  if (plan !== "donem" && plan !== "yil") redirect("/uyelik");
  const oturum = await girisGerekli(`/odeme?plan=${plan}`);
  if (!oturum.profil) redirect("/giris?hata=profil");
  const p = PLANLAR[plan as PlanId];
  const bolum = await bolumGetir(oturum.profil.bolumId);

  return (
    <div className="kapsayici max-w-4xl py-12">
      <h1 className="baslik text-4xl">Ödeme</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-[1fr_300px]">
        <OdemeFormu plan={plan as PlanId} hazir={paytrHazirMi()} />
        <aside className="kart h-fit">
          <p className="font-bold">Sipariş özeti</p>
          <dl className="mt-3 space-y-1.5 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">Plan</dt><dd className="font-semibold">{p.ad}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Bölüm</dt><dd className="text-right font-semibold">{bolum?.ad}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Süre</dt><dd className="font-semibold">{p.gun} gün</dd></div>
          </dl>
          <div className="mt-4 flex items-end justify-between border-t border-mavi-100 pt-4">
            <span className="font-bold">Toplam</span><span className="text-2xl font-extrabold">{tlYaz(p.fiyatKurus)}</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">KDV dahil</p>
        </aside>
      </div>
    </div>
  );
}
