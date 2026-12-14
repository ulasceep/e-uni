import type { Metadata } from "next";
import Ikon from "@/components/Ikon";
import Link from "next/link";
import { redirect } from "next/navigation";
import { akisGetir, kampusNabzi, kanallar, KAMPUS_TURLERI, type KampusTuru } from "@/lib/kampus";
import { bolumGetir } from "@/lib/depo";
import { uyelikGerekli } from "@/lib/uyelik";
import { DersSecici } from "./Bilesenler";
import GonderiKarti, { Avatar } from "./GonderiKarti";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Kampüs · e-üni" };

type Parametre = { ders?: string; tur?: string; sirala?: string; sayfa?: string };

/** "Yıldız Teknik Üniversitesi" → "YTÜ" (kapaktaki okul rozeti) */
function okulKisaltmasi(ad: string): string {
  const kelimeler = ad.replace(/[()]/g, " ").split(/\s+/).filter((k) => k && !/^(ve|ile)$/i.test(k));
  const harfler = kelimeler.map((k) => k[0]).join("").toLocaleUpperCase("tr-TR");
  return harfler.slice(0, 4) || "Ü";
}

export default async function KampusSayfasi({ searchParams }: { searchParams: Promise<Parametre> }) {
  const o = await uyelikGerekli("/kampus");
  if (!o.profil) redirect("/giris?hata=profil");
  const profil = o.profil;
  const q = await searchParams;
  const [liste, bolum] = await Promise.all([kanallar(profil), bolumGetir(profil.bolumId)]);
  const dersId = q.ders && (q.ders === "genel" || liste.some((k) => k.id === q.ders) || profil.rol === "admin") ? q.ders : null;
  const tur = q.tur && q.tur in KAMPUS_TURLERI ? (q.tur as KampusTuru) : null;
  const sirala = q.sirala === "puan" ? "puan" : "yeni";
  const sayfa = Math.max(1, Math.min(50, Number(q.sayfa) || 1));
  const [{ gonderiler, dahaVar }, nabiz] = await Promise.all([
    akisGetir(profil, o.kullaniciId, { dersId, tur, sirala, sayfa }),
    kampusNabzi(profil).catch(() => null),
  ]);

  // Filtre bağlantıları: değişen parametre dışındakiler korunur
  const adres = (degisen: Partial<Parametre>) => {
    const p = new URLSearchParams();
    const birlesik = { ders: dersId ?? undefined, tur: tur ?? undefined, sirala: sirala === "puan" ? "puan" : undefined, ...degisen };
    for (const [k, v] of Object.entries(birlesik)) if (v) p.set(k, v);
    return `/kampus${p.size ? `?${p}` : ""}`;
  };
  const mevcut = new URLSearchParams(Object.entries({ tur, sirala: sirala === "puan" ? "puan" : null }).filter(([, v]) => v) as [string, string][]).toString();
  const secili = liste.find((k) => k.id === dersId);
  const kanalAdi = new Map(liste.map((k) => [k.id, k.kod ? `${k.kod} · ${k.ad}` : k.ad]));
  const ilkAd = profil.ad.split(/\s+/)[0];
  const benimAdim = `${ilkAd} ${profil.soyad.slice(0, 1)}.`;
  const yeniHref = (t?: KampusTuru) => {
    const p = new URLSearchParams();
    if (dersId) p.set("ders", dersId);
    if (t) p.set("tur", t);
    return `/kampus/yeni${p.size ? `?${p}` : ""}`;
  };
  const sekme = (etkin: boolean) =>
    `shrink-0 border-b-[3px] px-1 pb-3 pt-1 text-sm font-bold transition ${etkin ? "border-mavi-600 text-mavi-800" : "border-transparent text-slate-600 hover:text-mavi-700"}`;
  const kanal = (etkin: boolean) =>
    `flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition ${etkin ? "bg-mavi-100 font-bold text-mavi-800" : "text-slate-700 hover:bg-mavi-50"}`;

  return (
    <div className="kapsayici py-8 sm:py-10">
      {/* ============ Kampüs kapağı ============ */}
      <section className="kart overflow-hidden p-0" aria-labelledby="kampus-baslik">
        <div className="relative h-28 bg-[#1b3558] sm:h-36">
          <p className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white"><Ikon ad="kampus" boyut={16} />Yalnızca okulundaki öğrenciler görür</p>
        </div>
        <div className="relative px-5 pb-1 sm:px-8">
          {/* Yalnızca okul rozeti kapağın üstüne taşar; ad ve bölüm beyaz alanda kalır */}
          <div className="flex items-end justify-between gap-4">
            <span aria-hidden className="-mt-10 grid h-20 w-20 shrink-0 place-items-center rounded-3xl border-4 border-yuzey bg-yuzey text-xl font-bold tracking-tight text-mavi-700 shadow-kabarik sm:-mt-12 sm:h-24 sm:w-24 sm:text-2xl">
              {okulKisaltmasi(profil.universite)}
            </span>
            <Link href={yeniHref()} className="btn-ana mt-3">＋ Paylaş</Link>
          </div>
          <div className="mt-3 min-w-0">
            <h1 id="kampus-baslik" className="baslik text-2xl sm:text-3xl">{profil.universite}</h1>
            <p className="text-sm font-semibold text-slate-600">{bolum?.ad ?? "Bölümün"} · Kampüs</p>
          </div>
          {nabiz && (
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600">
              <span><b className="text-slate-800">{nabiz.uye}</b> öğrenci</span>
              <span><b className="text-slate-800">{nabiz.paylasim}</b> paylaşım</span>
              <span><b className="text-slate-800">{nabiz.katilan}</b> kişi katkı verdi</span>
              {nabiz.buHafta > 0 && <span className="font-semibold text-seftali-koyu">Bu hafta {nabiz.buHafta} yeni paylaşım</span>}
            </p>
          )}
          <nav aria-label="Paylaşım türü" className="-mx-1 mt-4 flex gap-6 overflow-x-auto px-1">
            <Link href={adres({ tur: undefined, sayfa: undefined })} aria-current={!tur ? "page" : undefined} className={sekme(!tur)}>Akış</Link>
            {(Object.keys(KAMPUS_TURLERI) as KampusTuru[]).map((t) => (
              <Link key={t} href={adres({ tur: t, sayfa: undefined })} aria-current={tur === t ? "page" : undefined} className={sekme(tur === t)}>{KAMPUS_TURLERI[t].cogul}</Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)_280px]">
        {/* ============ Kanallar ============ */}
        <aside className="min-w-0 space-y-4" aria-label="Ders kanalları">
          <div className="kart p-4 lg:hidden">
            <DersSecici kanallar={liste.map((k) => ({ id: k.id, ad: k.kod ? `${k.kod} · ${k.ad}` : k.ad, etiket: k.sinif ? `${k.sinif}. sınıf` : undefined }))} secili={dersId ?? "tumu"} parametreler={mevcut} />
          </div>
          {/* Kanal listesi kapalı gelir; tıklayınca açılır */}
          <details className="kart group hidden p-3 lg:block">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-xl px-3 py-2 hover:bg-mavi-50">
              <span className="min-w-0">
                <span className="block text-xs font-bold text-slate-500">Kanallar</span>
                <span className="block truncate text-sm font-bold text-mavi-800"># {secili ? kanalAdi.get(secili.id) : dersId === "genel" ? "Bölüm geneli" : "Tüm dersler"}</span>
              </span>
              <span aria-hidden className="shrink-0 text-slate-500 transition group-open:rotate-180">▾</span>
            </summary>
            <nav aria-label="Kanallar">
            <ul className="mt-2 max-h-[60vh] space-y-0.5 overflow-y-auto overscroll-contain">
              <li><Link href={adres({ ders: undefined, sayfa: undefined })} aria-current={!dersId ? "page" : undefined} className={kanal(!dersId)}><span aria-hidden className="text-slate-500">#</span> Tüm dersler</Link></li>
              {liste.map((k) => (
                <li key={k.id}>
                  <Link href={adres({ ders: k.id, sayfa: undefined })} aria-current={dersId === k.id ? "page" : undefined} className={kanal(dersId === k.id)}>
                    <span aria-hidden className="text-slate-500">#</span>
                    <span className="min-w-0 truncate">{k.kod ? <><span className="font-semibold">{k.kod}</span> {k.ad}</> : k.ad}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {liste.length <= 1 && <p className="px-3 pt-2 text-xs text-slate-500">Bölümünün ders listesi hazırlanıyor; şimdilik bölüm genelinde paylaşım yapabilirsin.</p>}
            </nav>
          </details>
        </aside>

        {/* ============ Akış ============ */}
        <section className="min-w-0" aria-labelledby="akis-baslik">
          <h2 id="akis-baslik" className="sr-only">Paylaşımlar</h2>
          <div className="kart p-4">
            <div className="flex items-center gap-3">
              <Avatar ad={benimAdim} />
              <Link href={yeniHref()} className="flex-1 rounded-full border-2 border-mavi-100 bg-mavi-50 px-4 py-2.5 text-sm text-slate-600 transition hover:border-mavi-200 hover:text-slate-800">
                Bir soru sor ya da deneyimini paylaş, {ilkAd}…
              </Link>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 sm:pl-[52px]">
              {(Object.keys(KAMPUS_TURLERI) as KampusTuru[]).map((t) => (
                <Link key={t} href={yeniHref(t)} className="inline-flex items-center gap-1.5 rounded-full border border-mavi-100 bg-yuzey px-3 py-1.5 text-xs font-semibold text-mavi-700 transition-colors hover:border-mavi-300"><Ikon ad={KAMPUS_TURLERI[t].ikon} boyut={16} />{KAMPUS_TURLERI[t].ad}</Link>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 text-sm">
            <p className="min-w-0 truncate font-bold text-slate-700">{secili ? `# ${kanalAdi.get(secili.id)}` : dersId ? "Ders" : "Bölümündeki tüm paylaşımlar"}</p>
            <span className="flex shrink-0 gap-1 whitespace-nowrap" role="group" aria-label="Sıralama">
              <Link href={adres({ sirala: undefined, sayfa: undefined })} aria-current={sirala === "yeni" ? "true" : undefined} className={`rounded-full px-3 py-1 font-bold ${sirala === "yeni" ? "bg-mavi-100 text-mavi-800" : "text-slate-600"}`}>En yeni</Link>
              <Link href={adres({ sirala: "puan", sayfa: undefined })} aria-current={sirala === "puan" ? "true" : undefined} className={`rounded-full px-3 py-1 font-bold ${sirala === "puan" ? "bg-mavi-100 text-mavi-800" : "text-slate-600"}`}>★ En faydalı</Link>
            </span>
          </div>

          {gonderiler.length === 0 ? (
            <div className="kart mt-3 text-center">
              <Ikon ad="mesaj" boyut={32} className="mx-auto text-mavi-600" />
              <p className="mt-2 text-lg font-bold">Burada henüz paylaşım yok</p>
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">İlk paylaşımı sen yap; bir soru sor ya da son sınavının nasıl geçtiğini anlat.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <Link href={yeniHref()} className="btn-ana py-2 text-sm">＋ İlk paylaşımı yap</Link>
              </div>
            </div>
          ) : (
            <ul className="mt-3 space-y-4">
              {gonderiler.map((g) => <li key={g.id}><GonderiKarti g={g} /></li>)}
            </ul>
          )}
          {(sayfa > 1 || dahaVar) && (
            <div className="mt-6 flex justify-between">
              {sayfa > 1 ? <Link href={adres({ sayfa: String(sayfa - 1) })} className="btn-cerceve py-2 text-sm">← Daha yeni</Link> : <span />}
              {dahaVar && <Link href={adres({ sayfa: String(sayfa + 1) })} className="btn-cerceve py-2 text-sm">Daha eski →</Link>}
            </div>
          )}
        </section>

        {/* ============ Kampüsün nabzı ============ */}
        <aside className="min-w-0 space-y-4 lg:col-start-2 xl:col-start-auto" aria-label="Kampüsün nabzı">
          {nabiz && nabiz.enFaydali.length > 0 && (
            <div className="kart p-5">
              <p className="font-bold text-mavi-900">En faydalı paylaşımlar</p>
              <ol className="mt-3 space-y-3">
                {nabiz.enFaydali.map((g, i) => (
                  <li key={g.id} className="flex gap-3">
                    <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mavi-50 text-xs font-semibold tabular-nums text-mavi-700">{i + 1}</span>
                    <span className="min-w-0">
                      <Link href={`/kampus/${g.id}`} className="line-clamp-2 text-sm font-semibold text-slate-800 hover:text-mavi-700 hover:underline">{g.baslik}</Link>
                      <span className="text-xs text-slate-500"><span aria-hidden className="text-amber-500">★</span> {g.ortalama.toLocaleString("tr-TR", { minimumFractionDigits: 1 })} ({g.sayi} puan) · {g.cevap} cevap</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
          {nabiz && nabiz.hareketli.length > 0 && (
            <div className="kart p-5">
              <p className="font-bold text-mavi-900">Hareketli kanallar</p>
              <ul className="mt-3 space-y-1">
                {nabiz.hareketli.map((h) => (
                  <li key={h.dersId}>
                    <Link href={adres({ ders: h.dersId, sayfa: undefined })} className="flex items-center justify-between gap-2 rounded-xl px-2 py-1.5 text-sm hover:bg-mavi-50">
                      <span className="min-w-0 truncate"><span aria-hidden className="text-slate-500"># </span>{kanalAdi.get(h.dersId) ?? h.dersId}</span>
                      <span className="shrink-0 text-xs font-bold text-slate-500">{h.sayi} paylaşım</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <details className="kart p-5 text-sm text-slate-600" open={!nabiz || nabiz.paylasim < 5}>
            <summary className="cursor-pointer font-bold text-mavi-900">Kampüs kuralları</summary>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Saygılı ol; hakaret ve kaba dil kaldırılır.</li>
              <li>Hocalar hakkında kişisel yorum değil, sınavın nasıl olduğunu paylaş.</li>
              <li>Paylaşımları yıldızla puanla; en faydalılar öne çıksın.</li>
              <li>Sınav sırasında paylaşım yapmak kopyadır.</li>
              <li>Hocanın slaytını, kitap sayfalarını paylaşma; kendi notunu paylaş.</li>
            </ul>
          </details>
        </aside>
      </div>
    </div>
  );
}
