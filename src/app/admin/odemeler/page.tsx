import Link from "next/link";
import type { Metadata } from "next";
import Sayfalama from "@/components/admin/Sayfalama";
import { tlYaz } from "@/lib/uyelik";
import { odemeler } from "@/lib/yonetim";

export const metadata: Metadata = { title: "Ödemeler · Yönetim · e-üni", robots: { index: false } };
const BOYUT = 30;
const DURUM: Record<string, [string, string]> = { basarili: ["Başarılı", "bg-nane text-nane-koyu"], bekliyor: ["Bekliyor", "bg-limon text-limon-koyu"], basarisiz: ["Başarısız", "bg-pembe text-pembe-koyu"] };

export default async function Odemeler({ searchParams }: { searchParams: Promise<{ durum?: string; sayfa?: string }> }) {
  const { durum, sayfa: s } = await searchParams;
  const sayfa = Math.max(1, Number(s) || 1);
  const d = durum && durum in DURUM ? durum : undefined;
  const { satirlar, toplam } = await odemeler({ durum: d, sayfa, boyut: BOYUT });
  const buAy = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" }).slice(0, 7);
  return (
    <div>
      <div className="flex flex-wrap gap-1">
        {[[undefined, "Tümü"] as const, ...Object.entries(DURUM).map(([k, v]) => [k, v[0]] as const)].map(([k, ad]) => (
          <Link key={ad} href={k ? `/admin/odemeler?durum=${k}` : "/admin/odemeler"} className={`rounded-full px-3 py-1.5 text-xs font-bold ${d === k ? "bg-dugme text-white" : "bg-yuzey text-slate-600 shadow-kart hover:bg-mavi-50"}`}>{ad}</Link>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <p className="text-sm text-slate-500">{toplam} kayıt</p>
        <form action="/api/admin/odemeler/indir" method="get" className="flex flex-wrap items-end gap-2">
          {d && <input type="hidden" name="durum" value={d} />}
          <label className="text-xs font-bold text-slate-600">Ay
            <input type="month" name="ay" defaultValue={buAy} className="giris-alani mt-1 py-1.5 text-sm" />
          </label>
          <button className="btn-cerceve py-2 text-sm">Excel indir</button>
        </form>
      </div>
      <div className="mt-2 overflow-x-auto rounded-3xl bg-yuzey shadow-kart">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-mavi-100 text-xs text-slate-500">
            <tr><th className="px-4 py-3">Tarih</th><th className="px-4 py-3">Öğrenci</th><th className="px-4 py-3">Paket</th><th className="px-4 py-3 text-right">Tutar</th><th className="px-4 py-3">Yöntem</th><th className="px-4 py-3">Durum</th></tr>
          </thead>
          <tbody>
            {satirlar.map((o) => (
              <tr key={o.merchant_oid} className="border-b border-mavi-50 last:border-0">
                <td className="px-4 py-3 text-slate-500">{o.olusturulma.toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "short", timeStyle: "short" })}<span className="block font-mono text-[10px]">{o.merchant_oid}</span></td>
                <td className="px-4 py-3">{o.kullanici_id ? <Link href={`/admin/ogrenciler/${o.kullanici_id}`} className="font-bold text-mavi-700 hover:underline">{o.ad_soyad}</Link> : <span className="text-slate-400">Silinmiş hesap</span>}<span className="block text-xs text-slate-500">{o.eposta}</span></td>
                <td className="px-4 py-3">{o.paket_ad}</td>
                <td className="px-4 py-3 text-right font-semibold tabular-nums">{tlYaz(o.tutar_kurus)}</td>
                <td className="px-4 py-3">{o.saglayici === "manuel" ? "Manuel" : "PayTR"}</td>
                <td className="px-4 py-3"><span className={`etiket ${DURUM[o.durum][1]}`}>{DURUM[o.durum][0]}</span></td>
              </tr>
            ))}
            {satirlar.length === 0 && <tr><td colSpan={6} className="px-4 py-10 text-center text-slate-500">Kayıt yok.</td></tr>}
          </tbody>
        </table>
      </div>
      <Sayfalama sayfa={sayfa} toplam={toplam} boyut={BOYUT} yol="/admin/odemeler" params={{ durum: d }} />
    </div>
  );
}
