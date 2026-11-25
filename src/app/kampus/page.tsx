import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { akisGetir, kanallar, KAMPUS_TURLERI, type KampusTuru } from "@/lib/kampus";
import { girisGerekli } from "@/lib/uyelik";
import { DersSecici } from "./Bilesenler";
import GonderiKarti from "./GonderiKarti";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Kampüs · e-üni" };

type Parametre = { ders?: string; tur?: string; kapsam?: string; sirala?: string; sayfa?: string };

export default async function KampusSayfasi({ searchParams }: { searchParams: Promise<Parametre> }) {
  const o = await girisGerekli("/kampus");
  if (!o.profil) redirect("/giris?hata=profil");
  const q = await searchParams;
  const liste = await kanallar(o.profil);
  const dersId = q.ders && (q.ders === "genel" || liste.some((k) => k.id === q.ders) || o.profil.rol === "admin") ? q.ders : null;
  const tur = q.tur && q.tur in KAMPUS_TURLERI ? (q.tur as KampusTuru) : null;
  const kapsam = q.kapsam === "tum" ? "tum" : "okul";
  const sirala = q.sirala === "populer" ? "populer" : "yeni";
  const sayfa = Math.max(1, Math.min(50, Number(q.sayfa) || 1));
  const { gonderiler, dahaVar } = await akisGetir(o.profil, o.kullaniciId, { dersId, tur, kapsam, sirala, sayfa });

  // Filtre bağlantıları: değişen parametre dışındakiler korunur
  const adres = (degisen: Partial<Parametre>) => {
    const p = new URLSearchParams();
    const birlesik = { ders: dersId ?? undefined, tur: tur ?? undefined, kapsam: kapsam === "tum" ? "tum" : undefined, sirala: sirala === "populer" ? "populer" : undefined, ...degisen };
    for (const [k, v] of Object.entries(birlesik)) if (v) p.set(k, v);
    return `/kampus${p.size ? `?${p}` : ""}`;
  };
  const mevcut = new URLSearchParams(Object.entries({ tur, kapsam: kapsam === "tum" ? "tum" : null, sirala: sirala === "populer" ? "populer" : null }).filter(([, v]) => v) as [string, string][]).toString();
  const secili = liste.find((k) => k.id === dersId);
  const cip = (etkin: boolean) => `shrink-0 rounded-full px-3.5 py-1.5 text-sm font-bold transition ${etkin ? "bg-mavi-500 text-white" : "bg-white text-slate-600 shadow-kart hover:text-mavi-700"}`;

  return (
    <div className="kapsayici py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <span className="etiket bg-lila text-lila-koyu">🏛 Kampüs</span>
          <h1 className="baslik mt-3 text-3xl sm:text-4xl">{kapsam === "okul" ? o.profil.universite : "Tüm üniversiteler"}</h1>
          <p className="mt-1 max-w-2xl text-slate-600">Bölüm arkadaşlarınla soru sor, sınav deneyimlerini paylaş, birlikte çalışacak arkadaş bul.</p>
        </div>
        <Link href={`/kampus/yeni${dersId ? `?ders=${dersId}` : ""}`} className="btn-ana">＋ Paylaş</Link>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="space-y-5">
          <div className="kart p-4">
            <DersSecici kanallar={liste.map((k) => ({ id: k.id, ad: k.kod ? `${k.kod} · ${k.ad}` : k.ad, etiket: k.sinif ? `${k.sinif}. sınıf` : undefined }))} secili={dersId ?? "tumu"} parametreler={mevcut} />
            {liste.length <= 1 && <p className="mt-2 text-xs text-slate-500">Bölümünün ders listesi hazırlanıyor; şimdilik bölüm genelinde paylaşım yapabilirsin.</p>}
            <p className="mt-4 text-sm font-bold">Nereden?</p>
            <div className="mt-2 grid grid-cols-2 gap-1 rounded-2xl bg-mavi-50 p-1">
              <Link href={adres({ kapsam: undefined, sayfa: undefined })} className={`rounded-xl px-2 py-1.5 text-center text-sm font-bold ${kapsam === "okul" ? "bg-white text-mavi-800 shadow-kart" : "text-slate-500"}`}>Okulum</Link>
              <Link href={adres({ kapsam: "tum", sayfa: undefined })} className={`rounded-xl px-2 py-1.5 text-center text-sm font-bold ${kapsam === "tum" ? "bg-white text-mavi-800 shadow-kart" : "text-slate-500"}`}>Tüm üniversiteler</Link>
            </div>
          </div>
          <div className="kart hidden p-4 text-sm text-slate-600 lg:block">
            <p className="font-bold text-mavi-900">Kampüs kuralları</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Saygılı ol; hakaret ve kaba dil kaldırılır.</li>
              <li>Hocalar hakkında kişisel yorum değil, sınavın nasıl olduğunu paylaş.</li>
              <li>Sınav sırasında paylaşım yapmak kopyadır.</li>
              <li>Hocanın slaytını, kitap sayfalarını paylaşma; kendi notunu paylaş.</li>
            </ul>
          </div>
        </aside>

        <section className="min-w-0">
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 pt-1">
            <Link href={adres({ tur: undefined, sayfa: undefined })} className={cip(!tur)}>Tümü</Link>
            {(Object.keys(KAMPUS_TURLERI) as KampusTuru[]).map((t) => (
              <Link key={t} href={adres({ tur: t, sayfa: undefined })} className={cip(tur === t)}>{KAMPUS_TURLERI[t].ikon} {KAMPUS_TURLERI[t].cogul}</Link>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between gap-3 text-sm">
            <p className="min-w-0 truncate font-semibold text-slate-600">{secili ? secili.ad : dersId ? "Ders" : "Bölümündeki tüm paylaşımlar"}</p>
            <span className="flex shrink-0 gap-1 whitespace-nowrap">
              <Link href={adres({ sirala: undefined, sayfa: undefined })} className={`rounded-full px-3 py-1 font-bold ${sirala === "yeni" ? "bg-mavi-100 text-mavi-800" : "text-slate-500"}`}>En yeni</Link>
              <Link href={adres({ sirala: "populer", sayfa: undefined })} className={`rounded-full px-3 py-1 font-bold ${sirala === "populer" ? "bg-mavi-100 text-mavi-800" : "text-slate-500"}`}>En faydalı</Link>
            </span>
          </div>

          {gonderiler.length === 0 ? (
            <div className="kart mt-4 text-center">
              <p className="text-4xl">🌱</p>
              <p className="mt-2 text-lg font-bold">Burada henüz paylaşım yok</p>
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">İlk paylaşımı sen yap; bir soru sor ya da son sınavının nasıl geçtiğini anlat.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <Link href={`/kampus/yeni${dersId ? `?ders=${dersId}` : ""}`} className="btn-ana py-2 text-sm">＋ İlk paylaşımı yap</Link>
                {kapsam === "okul" && <Link href={adres({ kapsam: "tum" })} className="btn-cerceve py-2 text-sm">Diğer üniversitelere bak</Link>}
              </div>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {gonderiler.map((g) => <li key={g.id}><GonderiKarti g={g} okulGoster={kapsam === "tum"} /></li>)}
            </ul>
          )}
          {(sayfa > 1 || dahaVar) && (
            <div className="mt-6 flex justify-between">
              {sayfa > 1 ? <Link href={adres({ sayfa: String(sayfa - 1) })} className="btn-cerceve py-2 text-sm">← Daha yeni</Link> : <span />}
              {dahaVar && <Link href={adres({ sayfa: String(sayfa + 1) })} className="btn-cerceve py-2 text-sm">Daha eski →</Link>}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
