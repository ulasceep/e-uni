import Link from "next/link";
import type { Metadata } from "next";
import Sayfalama from "@/components/admin/Sayfalama";
import { tumBolumler } from "@/lib/depo";
import { ogrenciler } from "@/lib/yonetim";
import { adminGerekli } from "@/lib/uyelik";

export const metadata: Metadata = { title: "Öğrenciler · Yönetim · e-üni", robots: { index: false } };
const BOYUT = 25;

export default async function Ogrenciler({ searchParams }: { searchParams: Promise<{ q?: string; durum?: string; sayfa?: string }> }) {
  await adminGerekli();
  const { q, durum, sayfa: s } = await searchParams;
  const sayfa = Math.max(1, Number(s) || 1);
  const d = durum === "aktif" || durum === "pasif" || durum === "admin" ? durum : undefined;
  const [{ satirlar, toplam }, bolumler] = await Promise.all([ogrenciler({ arama: q, durum: d, sayfa, boyut: BOYUT }), tumBolumler()]);
  const bolumAd = new Map(bolumler.map((b) => [b.id, b.ad]));
  const filtre = [{ v: undefined, ad: "Tümü" }, { v: "aktif", ad: "Aktif üye" }, { v: "pasif", ad: "Üyeliksiz" }, { v: "admin", ad: "Yönetici" }];

  return (
    <div>
      <form className="flex flex-wrap items-center gap-2" role="search">
        <input name="q" defaultValue={q} placeholder="Ad, e-posta veya üniversite ara…" className="giris-alani max-w-sm flex-1" />
        {d && <input type="hidden" name="durum" value={d} />}
        <button className="btn-ana py-2">Ara</button>
        <div className="flex flex-wrap gap-1">
          {filtre.map((f) => (
            <Link key={f.ad} href={`/admin/ogrenciler?${new URLSearchParams({ ...(q ? { q } : {}), ...(f.v ? { durum: f.v } : {}) })}`}
              className={`rounded-full px-3 py-1.5 text-xs font-bold ${d === f.v ? "bg-dugme text-white" : "bg-yuzey text-slate-600 shadow-kart hover:bg-mavi-50"}`}>{f.ad}</Link>
          ))}
        </div>
      </form>
      <p className="mt-4 text-sm text-slate-500">{toplam} öğrenci</p>
      <div className="mt-2 overflow-x-auto rounded-3xl bg-yuzey shadow-kart">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-mavi-100 text-xs text-slate-500">
            <tr><th className="px-4 py-3">Öğrenci</th><th className="px-4 py-3">Bölüm</th><th className="px-4 py-3">Üyelik</th><th className="px-4 py-3 text-right">Sınav</th><th className="px-4 py-3">Kayıt</th></tr>
          </thead>
          <tbody>
            {satirlar.map((o) => (
              <tr key={o.id} className="border-b border-mavi-50 last:border-0 hover:bg-mavi-50/60">
                <td className="px-4 py-3">
                  <Link href={`/admin/ogrenciler/${o.id}`} className="font-bold text-mavi-700 hover:underline">{o.ad} {o.soyad}</Link>
                  {o.rol === "admin" && <span className="etiket ml-2 bg-mavi-100 text-mavi-700">Yönetici</span>}
                  <span className="block text-xs text-slate-500">{o.eposta}</span>
                </td>
                <td className="px-4 py-3"><span className="block">{bolumAd.get(o.bolum_id) ?? o.bolum_id}</span><span className="text-xs text-slate-500">{o.sinif}. sınıf · {o.universite}</span></td>
                <td className="px-4 py-3">{o.aktif ? <span className="etiket bg-nane text-nane-koyu">✓ {o.uyelik_bitis!.toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" })}</span> : <span className="etiket bg-mavi-50 text-slate-500">Yok</span>}</td>
                <td className="px-4 py-3 text-right tabular-nums">{o.sinav_sayisi}</td>
                <td className="px-4 py-3 text-slate-500">{o.olusturulma.toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" })}</td>
              </tr>
            ))}
            {satirlar.length === 0 && <tr><td colSpan={5} className="px-4 py-10 text-center text-slate-500">Öğrenci bulunamadı.</td></tr>}
          </tbody>
        </table>
      </div>
      <Sayfalama sayfa={sayfa} toplam={toplam} boyut={BOYUT} yol="/admin/ogrenciler" params={{ q, durum: d }} />
    </div>
  );
}
