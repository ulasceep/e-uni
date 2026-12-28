import Link from "next/link";
import type { Metadata } from "next";
import SutunGrafik from "@/components/admin/SutunGrafik";
import { ziyaretRaporu } from "@/lib/ziyaretler";
import { adminGerekli } from "@/lib/uyelik";

export const metadata: Metadata = { title: "Ziyaretçiler · Yönetim · e-üni", robots: { index: false } };

const ARALIKLAR = [7, 30, 90];
const yuzde = (a: number, b: number) => (b ? `%${Math.min(100, Math.round((a / b) * 100))}` : "—");

/** Basit yatay çubuklu liste (en büyüğe göre oranlı) */
function Liste({ baslik, satirlar }: { baslik: string; satirlar: { ad: string; deger: number; ek?: string }[] }) {
  const enBuyuk = Math.max(1, ...satirlar.map((s) => s.deger));
  return (
    <div className="kart">
      <p className="font-bold">{baslik}</p>
      {satirlar.length === 0 ? <p className="mt-3 text-sm text-slate-500">Henüz veri yok.</p> : (
        <ul className="mt-3 space-y-2.5 text-sm">
          {satirlar.map((s) => (
            <li key={s.ad}>
              <div className="flex justify-between gap-3">
                <span className="min-w-0 truncate font-semibold" title={s.ad}>{s.ad}</span>
                <span className="shrink-0 tabular-nums">{s.deger}{s.ek && <span className="text-xs text-slate-400"> {s.ek}</span>}</span>
              </div>
              <span className="mt-1 block h-1.5 rounded-full bg-mavi-50"><span className="block h-full rounded-full bg-mavi-500" style={{ width: `${Math.max(2, (s.deger / enBuyuk) * 100)}%` }} /></span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default async function Ziyaretciler({ searchParams }: { searchParams: Promise<{ gun?: string }> }) {
  await adminGerekli();
  const istenen = Number((await searchParams).gun);
  const gun = ARALIKLAR.includes(istenen) ? istenen : 30;
  const r = await ziyaretRaporu(gun);
  if (!r) {
    return <p className="rounded-2xl bg-limon px-4 py-3 text-sm text-limon-koyu">Ziyaretçi sayımı için Supabase&apos;de <b>16-guncelleme-kisa-kayit-ziyaret.sql</b> dosyasını çalıştırın.</p>;
  }
  const { ozet, huni } = r;
  const adimlar = [
    { ad: "Siteye gelen", deger: huni.ziyaretci },
    { ad: "Kayıt sayfasını açan", deger: huni.kayit_sayfasi },
    { ad: "Kayıt olan", deger: huni.kayit },
    { ad: "Ödeme sayfasını açan", deger: huni.odeme_sayfasi },
    { ad: "Ödeme yapan", deger: huni.odeme },
  ];
  const kartlar = [
    { ad: "Bugün", deger: ozet.bugun, alt: `Dün ${ozet.dun}` },
    { ad: `Son ${gun} gün ziyaretçi`, deger: ozet.ziyaretci, alt: `Günlük ort. ${Math.round(ozet.ziyaretci / gun)}` },
    { ad: "Sayfa görüntüleme", deger: ozet.goruntuleme, alt: ozet.ziyaretci ? `Ziyaret başına ${(ozet.goruntuleme / ozet.ziyaretci).toFixed(1)} sayfa` : "—" },
    { ad: "Kayıt oranı", deger: yuzde(huni.kayit, huni.ziyaretci), alt: `${huni.kayit} kayıt` },
  ];
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">Çerezsiz sayım: kişisel veri tutulmaz, aynı kişi her gün ayrı ziyaretçi sayılır. Yönetici ziyaretleri sayılmaz.</p>
        <nav aria-label="Zaman aralığı" className="flex gap-1">
          {ARALIKLAR.map((a) => (
            <Link key={a} href={`/admin/ziyaretciler?gun=${a}`} aria-current={a === gun ? "page" : undefined}
              className={`rounded-full px-3 py-1.5 text-sm font-bold ${a === gun ? "bg-dugme text-white" : "text-slate-600 hover:bg-mavi-50"}`}>Son {a} gün</Link>
          ))}
        </nav>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kartlar.map((k) => (
          <div key={k.ad} className="kart">
            <p className="text-sm font-bold text-slate-500">{k.ad}</p>
            <p className="mt-1 text-3xl font-bold tabular-nums">{k.deger}</p>
            <p className="mt-1 text-xs text-slate-500">{k.alt}</p>
          </div>
        ))}
      </div>

      <SutunGrafik baslik="Günlük ziyaretçi" birim="ziyaretçi" veri={r.gunluk.map((g) => ({ etiket: g.gun, deger: g.ziyaretci }))} />

      <div className="kart">
        <p className="font-bold">Ziyaretçiden öğrenciye <span className="font-normal text-slate-500">(son {gun} gün)</span></p>
        <p className="mt-1 text-sm text-slate-500">Her adımda kaç kişi kaldı. Büyük düşüş olan adım, düzeltilmesi gereken yerdir.</p>
        <ol className="mt-4 space-y-3">
          {adimlar.map((a, i) => (
            <li key={a.ad} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 text-sm">
              <span className="font-semibold">{i + 1}. {a.ad}</span>
              <span className="tabular-nums"><b>{a.deger}</b>{i > 0 && <span className="text-xs text-slate-400"> (önceki adımın {yuzde(a.deger, adimlar[i - 1].deger)})</span>}</span>
              <span className="col-span-2 block h-2.5 rounded-full bg-mavi-50"><span className="block h-full rounded-full bg-mavi-600" style={{ width: `${Math.min(100, Math.max(1, (a.deger / Math.max(1, adimlar[0].deger)) * 100))}%` }} /></span>
            </li>
          ))}
        </ol>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-3">
        <Liste baslik="En çok açılan sayfalar" satirlar={r.sayfalar.map((s) => ({ ad: s.yol, deger: s.ziyaretci, ek: `· ${s.goruntuleme} görüntüleme` }))} />
        <Liste baslik="Nereden geldiler" satirlar={r.kaynaklar.map((k) => ({ ad: k.kaynak, deger: k.ziyaretci }))} />
        <Liste baslik="Cihaz" satirlar={r.cihazlar.map((c) => ({ ad: c.cihaz, deger: c.ziyaretci, ek: yuzde(c.ziyaretci, ozet.ziyaretci) }))} />
      </div>
    </div>
  );
}
