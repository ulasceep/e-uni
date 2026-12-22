import Zengin from "@/components/Formul";
import Link from "next/link";
import Ikon from "@/components/Ikon";
import type { Metadata } from "next";
import { mufredatGetir, sorulariGetir, tumDersler } from "@/lib/depo";
import { uyelikGerekli } from "@/lib/uyelik";
import { OGRENME_ESIGI, defterGetir, type DefterSatiri } from "@/lib/yanlisDefteri";
import { goreceliGun, kacGunSonra } from "@/lib/zaman";
import SoruMetni from "@/components/SoruMetni";
import { OgrendimDugmesi, TekrarDugmesi } from "./Dugmeler";
import type { Soru } from "@/lib/tipler";
import AltMenu, { ASISTAN_MENUSU } from "@/components/AltMenu";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Yanlış defteri · e-üni", robots: { index: false } };

const TIP_AD = { coktan: "Çoktan seçmeli", dy: "Doğru / Yanlış", klasik: "Klasik" } as const;

function DogruCevap({ s }: { s: Soru }) {
  if (s.tip === "klasik") return <SoruMetni adimli metin={s.ornekCevap} className="mt-1 text-slate-700" />;
  const harf = s.tip === "dy" ? (s.dogru === 0 ? "D" : "Y") : String.fromCharCode(65 + s.dogru);
  return <p className="mt-1 font-semibold text-slate-800">{harf}) <Zengin metin={s.siklar[s.dogru]} /></p>;
}

function SoruKarti({ d, s, haftaAdi }: { d: DefterSatiri; s: Soru; haftaAdi: string }) {
  const gun = kacGunSonra(d.sonrakiTekrar);
  const zamani = gun <= 0;
  return (
    <li className="kart p-5">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="etiket bg-mavi-50 text-slate-600">{d.hafta}. hafta · {haftaAdi}</span>
        <span className="etiket bg-mavi-50 text-slate-600">{TIP_AD[s.tip]}</span>
        <span className="etiket bg-pembe text-pembe-koyu">{d.yanlisSayisi} kez yanlış</span>
        {d.ogrenildi ? (
          <span className="etiket bg-nane text-nane-koyu">Öğrenildi</span>
        ) : (
          <span className={`etiket ${zamani ? "bg-limon text-limon-koyu" : "bg-mavi-50 text-slate-600"}`}>
            {zamani ? "Tekrar zamanı geldi" : `Tekrar: ${goreceliGun(d.sonrakiTekrar)}`}
          </span>
        )}
        {!d.ogrenildi && d.dogruSeri > 0 && (
          <span className="etiket bg-nane text-nane-koyu">{d.dogruSeri}/{OGRENME_ESIGI} doğru</span>
        )}
      </div>
      <SoruMetni metin={s.metin} className="mt-3 font-semibold" />
      <details className="group mt-3">
        <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm font-bold text-mavi-600 hover:underline">
          <span className="transition group-open:rotate-90">›</span> Doğru cevap ve açıklama
        </summary>
        <div className="mt-3 grid gap-3 text-sm md:grid-cols-2">
          <div className="rounded-2xl bg-nane p-3">
            <p className="font-bold text-nane-koyu">{s.tip === "klasik" ? "Örnek cevap" : "Doğru cevap"}</p>
            <DogruCevap s={s} />
          </div>
          <div className="rounded-2xl bg-mavi-50 p-3">
            <p className="font-bold text-mavi-700">Açıklama</p>
            <SoruMetni adimli metin={s.aciklama} className="mt-1 text-slate-700" />
          </div>
        </div>
      </details>
      <div className="mt-3 flex justify-end"><OgrendimDugmesi soruId={d.soruId} ogrenildi={Boolean(d.ogrenildi)} /></div>
    </li>
  );
}

export default async function YanlisDefteri({ searchParams }: { searchParams: Promise<{ ders?: string; goster?: string; tumu?: string }> }) {
  const oturum = await uyelikGerekli("/yanlislar");
  const { ders: secili, goster, tumu } = await searchParams;
  const sinir = tumu ? 60 : 15;
  const [{ acik, ogrenilen }, dersler] = await Promise.all([defterGetir(oturum.kullaniciId), tumDersler()]);
  const dersHarita = new Map(dersler.map((d) => [d.id, d]));
  const zamaniGelen = acik.filter((d) => kacGunSonra(d.sonrakiTekrar) <= 0).length;

  // Ders bazında grupla (en çok tekrar bekleyen ders önce)
  const gruplar = new Map<string, DefterSatiri[]>();
  for (const d of acik) gruplar.set(d.dersId, [...(gruplar.get(d.dersId) ?? []), d]);
  const dersSirasi = [...gruplar.entries()]
    .map(([id, l]) => ({ id, l, gelen: l.filter((d) => kacGunSonra(d.sonrakiTekrar) <= 0).length }))
    .sort((a, b) => b.gelen - a.gelen || b.l.length - a.l.length);

  // Sorular ders seçilince listelenir (tek ders varsa doğrudan o); sayfa uzun bir listeyle açılmaz
  const tekDers = dersSirasi.length === 1 ? dersSirasi[0].id : undefined;
  const aktifDers = secili ?? tekDers;
  const gosterilecek = goster === "ogrenilen" ? ogrenilen : aktifDers ? acik.filter((d) => d.dersId === aktifDers) : [];
  const gorunen = gosterilecek.slice(0, sinir);
  const [soruListesi, mufredatListesi] = await Promise.all([
    sorulariGetir(gorunen.map((d) => d.soruId)),
    Promise.all([...new Set(gorunen.map((d) => d.dersId))].map(async (id) => [id, await mufredatGetir(id)] as const)),
  ]);
  const sorular = new Map(soruListesi.map((s) => [s.id, s]));
  const mufredatlar = new Map(mufredatListesi);
  const haftaAdi = (dersId: string, h: number) => mufredatlar.get(dersId)?.haftalar.find((m) => m.hafta === h)?.baslik ?? "";

  return (
    <div className="kapsayici py-12">
      <AltMenu ogeler={ASISTAN_MENUSU} aktif="/yanlislar">
      <p className="text-sm font-bold text-mavi-600">Çalışma araçları</p>
      <h1 className="baslik text-4xl">Yanlış defteri</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Yanlış yaptığın ve boş bıraktığın sorular burada toplanır. Her soru belli aralıklarla tekrar karşına çıkar;
        art arda {OGRENME_ESIGI} kez doğru yaptığında öğrenilmiş sayılır ve defterden çıkar.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="kart border-none bg-limon">
          <p className="text-sm font-bold text-limon-koyu">Tekrar zamanı gelen</p>
          <p className="mt-1 text-4xl font-bold text-limon-koyu tabular-nums">{zamaniGelen}</p>
        </div>
        <div className="kart border-none bg-pembe">
          <p className="text-sm font-bold text-pembe-koyu">Defterde</p>
          <p className="mt-1 text-4xl font-bold text-pembe-koyu tabular-nums">{acik.length}</p>
        </div>
        <Link href={goster === "ogrenilen" ? "/yanlislar" : "/yanlislar?goster=ogrenilen"} className="kart border-none bg-nane transition-colors">
          <p className="text-sm font-bold text-nane-koyu">Öğrenilen</p>
          <p className="mt-1 text-4xl font-bold text-nane-koyu tabular-nums">{ogrenilen.length}</p>
          <p className="mt-1 text-xs font-semibold text-nane-koyu">{goster === "ogrenilen" ? "← Açık sorulara dön" : "Listeyi gör →"}</p>
        </Link>
      </div>

      {acik.length === 0 && goster !== "ogrenilen" ? (
        <div className="kart mt-8 text-center">
          <Ikon ad="hedef" boyut={32} className="mx-auto text-mavi-600" />
          <p className="mt-2 text-lg font-bold">Defterin boş</p>
          <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">Sınav çözdükçe yanlış yaptığın sorular buraya otomatik eklenir.</p>
          <Link href="/testler" className="btn-ana mt-4">Sınav çöz</Link>
        </div>
      ) : goster !== "ogrenilen" ? (
        <>
          <h2 className="baslik mt-10 text-2xl">Derslere göre</h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {dersSirasi.map(({ id, l, gelen }) => {
              const ders = dersHarita.get(id);
              return (
                <li key={id} className={`kart flex flex-col gap-3 p-5 ${aktifDers === id && dersSirasi.length > 1 ? "ring-4 ring-mavi-200" : ""}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-mavi-600">{ders?.kod}</p>
                      <p className="truncate font-bold">{ders?.ad ?? id}</p>
                      <p className="mt-1 text-sm text-slate-600">
                        {l.length} soru{gelen > 0 && <> · <b className="text-limon-koyu">{gelen} tanesinin tekrar zamanı geldi</b></>}
                      </p>
                    </div>
                    {dersSirasi.length > 1 && (
                      <Link href={secili === id ? "/yanlislar" : `/yanlislar?ders=${id}#sorular`} className="shrink-0 text-sm font-bold text-mavi-600 hover:underline">
                        {secili === id ? "Gizle" : "Soruları gör"}
                      </Link>
                    )}
                  </div>
                  <TekrarDugmesi dersId={id} adet={l.length} vurgulu={gelen > 0} />
                </li>
              );
            })}
          </ul>
        </>
      ) : null}

      {goster !== "ogrenilen" && !aktifDers && acik.length > 0 && (
        <p className="mt-6 rounded-2xl bg-yuzey px-4 py-3 text-sm text-slate-600 shadow-kart">Soruları ve doğru cevaplarını görmek için bir derste <b>Soruları gör</b>&apos;e bas.</p>
      )}

      {gosterilecek.length > 0 && (
        <>
          <h2 id="sorular" className="baslik mt-10 scroll-mt-24 text-2xl">
            {goster === "ogrenilen" ? "Öğrendiğin sorular" : `${dersHarita.get(aktifDers!)?.ad ?? aktifDers} soruları`}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {gosterilecek.length > sinir ? `${gosterilecek.length} sorudan ilk ${sinir} tanesi (tekrar zamanı en yakın olanlar)` : `${gosterilecek.length} soru`}
          </p>
          <ul className="mt-4 space-y-4">
            {gosterilecek.slice(0, sinir).map((d) => {
              const s = sorular.get(d.soruId);
              return s ? <SoruKarti key={d.soruId} d={d} s={s} haftaAdi={haftaAdi(d.dersId, d.hafta)} /> : null;
            })}
          </ul>
          {gosterilecek.length > sinir && !tumu && (
            <div className="mt-6 text-center">
              <Link href={`/yanlislar?${new URLSearchParams({ ...(goster ? { goster } : {}), ...(secili ? { ders: secili } : {}), tumu: "1" }).toString()}#sorular`} className="btn-cerceve">
                Daha fazla göster
              </Link>
            </div>
          )}
        </>
      )}
      {goster === "ogrenilen" && ogrenilen.length === 0 && <p className="mt-8 text-slate-600">Henüz öğrenilmiş soru yok. Tekrar sınavlarını çözdükçe burası dolacak.</p>}
      </AltMenu>
    </div>
  );
}
