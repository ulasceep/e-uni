import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { bolumGetir, hazirBolumIdleri } from "@/lib/depo";
import { paketGetir } from "@/lib/paketler";
import { paytrHazirMi } from "@/lib/paytr";
import { girisGerekli, tlYaz } from "@/lib/uyelik";
import OdemeFormu from "./OdemeFormu";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Ödeme · e-üni", robots: { index: false } };

export default async function OdemeSayfasi({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan } = await searchParams;
  const p = plan ? await paketGetir(plan) : undefined;
  if (!p || !p.aktif) redirect("/uyelik");
  const oturum = await girisGerekli(`/odeme?plan=${p.id}`);
  if (!oturum.profil) redirect("/giris?hata=profil");
  const bolum = await bolumGetir(oturum.profil.bolumId);
  const icerikHazir = bolum ? (await hazirBolumIdleri().catch(() => new Set<string>())).has(bolum.id) : false;

  return (
    <div className="kapsayici max-w-4xl py-12">
      <h1 className="baslik text-4xl">Ödeme</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-[1fr_300px]">
        <OdemeFormu plan={p.id} hazir={paytrHazirMi()} />
        <aside className="kart h-fit">
          <p className="font-bold">Sipariş özeti</p>
          <dl className="mt-3 space-y-1.5 text-sm">
            <div className="flex justify-between gap-2"><dt className="text-slate-500">Paket</dt><dd className="text-right font-semibold">{p.ad}</dd></div>
            <div className="flex justify-between gap-2"><dt className="text-slate-500">Bölüm</dt><dd className="text-right font-semibold">{bolum?.ad}</dd></div>
            <div className="flex justify-between gap-2"><dt className="text-slate-500">Süre</dt><dd className="font-semibold">{p.gun} gün</dd></div>
          </dl>
          <div className="mt-4 flex items-end justify-between border-t border-mavi-100 pt-4">
            <span className="font-bold">Toplam</span><span className="text-2xl font-extrabold">{tlYaz(p.fiyatKurus)}</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">KDV dahil</p>
          {!icerikHazir && (
            <p className="mt-3 rounded-2xl bg-limon px-3 py-2 text-xs text-limon-koyu">Bölümünün ders içerikleri henüz hazırlanıyor. Şimdilik e-üni Asistan ile kendi notlarından çalışabilirsin.</p>
          )}
          {oturum.uyelik.aktif && oturum.uyelik.bitis && (
            <p className="mt-3 rounded-2xl bg-nane px-3 py-2 text-xs text-nane-koyu">Mevcut üyeliğin {new Date(oturum.uyelik.bitis).toLocaleDateString("tr-TR")} tarihinde bitiyor; bu paket onun ardına eklenecek.</p>
          )}
        </aside>
      </div>
    </div>
  );
}
