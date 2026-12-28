import { redirect } from "next/navigation";
import Ikon from "@/components/Ikon";
import type { Metadata } from "next";
import Link from "next/link";
import { bolumGetir, hazirDersSayilari } from "@/lib/depo";
import { satisAcikMi, SATIS_KAPALI_MESAJI } from "@/lib/satis";
import { paketGetir, satista, TUR_ADI } from "@/lib/paketler";
import { kimlikVarMi } from "@/lib/kimlik";
import { paytrHazirMi } from "@/lib/paytr";
import { girisGerekli, tlYaz } from "@/lib/uyelik";
import { davetIndirimi } from "@/lib/davet";
import { siteAyarlari } from "@/lib/siteAyarlari";
import { onBilgilendirme } from "@/lib/sozlesme";
import OdemeFormu from "./OdemeFormu";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Ödeme · e-üni", robots: { index: false } };

export default async function OdemeSayfasi({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan } = await searchParams;
  const p = plan ? await paketGetir(plan) : undefined;
  if (!p || !satista(p)) redirect("/uyelik");
  const oturum = await girisGerekli(`/odeme?plan=${p.id}`);
  if (!oturum.profil) redirect("/giris?hata=profil");
  const bolum = await bolumGetir(oturum.profil.bolumId);
  // İngilizce/ALES/KPSS bölümden bağımsız satılır (bölüm satış ayarı uygulanmaz)
  const ekTur = p.tur === "bolum" ? null : p.tur;
  const satisAcik = Boolean(ekTur) || oturum.profil.rol === "admin" || (bolum ? (await satisAcikMi(bolum.id)).acik : false);
  const mevcutBitis = ekTur ? (oturum.uyelik.ekBitis[ekTur] ?? null) : oturum.uyelik.aktif ? oturum.uyelik.bitis : null;

  return (
    <div className="kapsayici max-w-4xl py-12">
      <h1 className="baslik text-4xl">Ödeme</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-[1fr_300px]">
        {satisAcik ? (
          <OdemeFormu plan={p.id} hazir={paytrHazirMi()} kimlikGerekli={!(await kimlikVarMi(oturum.kullaniciId))} ad={oturum.profil.ad} soyad={oturum.profil.soyad} fiyatKurus={p.fiyatKurus} davetKurus={await davetIndirimi(oturum.kullaniciId, p).catch(() => 0)}
            onBilgi={onBilgilendirme(await siteAyarlari(), { urun: `e-üni ${p.ad} üyeliği`, sure: `${p.gun} gün`, canli: false })} />
        ) : (
          <div className="kart text-center">
            <Ikon ad="arac" boyut={32} className="mx-auto text-mavi-600" />
            <p className="mt-2 text-lg font-bold">Bölümün için satış henüz açılmadı</p>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">{SATIS_KAPALI_MESAJI}</p>
            <Link href="/dersler" className="btn-ana mt-4">Derslerime git</Link>
          </div>
        )}
        <aside className="kart h-fit">
          <p className="font-bold">Sipariş özeti</p>
          <dl className="mt-3 space-y-1.5 text-sm">
            <div className="flex justify-between gap-2"><dt className="text-slate-500">Paket</dt><dd className="text-right font-semibold">{p.ad}</dd></div>
            {!ekTur && <div className="flex justify-between gap-2"><dt className="text-slate-500">Bölüm</dt><dd className="text-right font-semibold">{bolum?.ad}</dd></div>}
            {!ekTur && bolum && <div className="flex justify-between gap-2"><dt className="text-slate-500">Şu an hazır</dt><dd className="font-semibold">{(await hazirDersSayilari()).get(bolum.id) ?? 0} ders</dd></div>}
            <div className="flex justify-between gap-2"><dt className="text-slate-500">Süre</dt><dd className="font-semibold">{p.gun} gün</dd></div>
          </dl>
          <div className="mt-4 flex items-end justify-between border-t border-mavi-100 pt-4">
            <span className="font-bold">Toplam</span><span className="text-2xl font-bold">{tlYaz(p.fiyatKurus)}</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">KDV dahil · indirimler formda uygulanır</p>
          {mevcutBitis && (
            <p className="mt-3 rounded-2xl bg-nane px-3 py-2 text-xs text-nane-koyu">Mevcut {ekTur ? `${TUR_ADI[ekTur]} ` : ""}üyeliğin {new Date(mevcutBitis).toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" })} tarihinde bitiyor; bu paket onun ardına eklenecek.</p>
          )}
        </aside>
      </div>
    </div>
  );
}
