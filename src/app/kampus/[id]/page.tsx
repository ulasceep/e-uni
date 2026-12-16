import type { Metadata } from "next";
import Ikon from "@/components/Ikon";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Yol from "@/components/Yol";
import { gonderiGetir, GIZLEME_ESIGI, KAMPUS_TURLERI, SINAV_ADLARI, SORU_TIPLERI } from "@/lib/kampus";
import { adminMi, uyelikGerekli } from "@/lib/uyelik";
import { CevapFormu, EnIyiDugmesi, SikayetDugmesi, SilDugmesi, YildizPuani } from "../Bilesenler";
import { YazarSatiri } from "../GonderiKarti";
import GorselIzgarasi from "../GorselIzgarasi";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Kampüs · e-üni" };

export default async function GonderiSayfasi({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const o = await uyelikGerekli(`/kampus/${id}`);
  if (!o.profil) redirect("/giris?hata=profil");
  const admin = adminMi(o);
  const veri = await gonderiGetir(id, o.kullaniciId, o.profil);
  if (!veri) notFound();
  const { gonderi: g, cevaplar } = veri;
  const t = KAMPUS_TURLERI[g.tur];
  const sinavBilgisi = g.tur === "sinav" ? ([
    ["Sınav", g.ek.sinav ? SINAV_ADLARI[g.ek.sinav] : ""],
    ["Dönem", g.ek.donem ?? ""],
    ["Hoca", g.ek.hoca ?? ""],
    ["Soru tipleri", (g.ek.tipler ?? []).map((x) => SORU_TIPLERI[x]).join(", ")],
    ["Ağırlıklı konular", g.ek.konular ?? ""],
  ] as [string, string][]).filter(([, v]) => v) : [];

  return (
    <div className="kapsayici max-w-3xl py-12">
      <Yol parcalar={[{ ad: "Kampüs", href: "/kampus" }, { ad: g.dersAd, href: `/kampus?ders=${g.dersId}` }, { ad: t.ad }]} />

      {g.gizli && (
        <p className="mt-4 rounded-2xl bg-pembe px-4 py-2.5 text-sm text-pembe-koyu">
          Bu paylaşım {GIZLEME_ESIGI} şikayet aldığı için gizlendi; yönetici inceleyene kadar yalnızca {admin ? "sen (yönetici) ve sahibi" : "sen"} görebilirsin.
        </p>
      )}

      <article className="kart mt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`etiket ${t.renk}`}><Ikon ad={t.ikon} boyut={14} />{t.ad}</span>
          <Link href={`/kampus?ders=${g.dersId}`} className="text-xs font-semibold text-mavi-600 hover:underline">{g.dersAd}</Link>
          {g.cozuldu && <span className="etiket bg-nane text-nane-koyu">✓ Çözüldü</span>}
        </div>
        <h1 className="baslik mt-3 text-2xl [overflow-wrap:anywhere] sm:text-3xl">{g.baslik}</h1>
        <div className="mt-2"><YazarSatiri ad={g.yazar.ad} sinif={g.yazar.sinif} tarih={g.olusturulma} dogrulanmis={g.yazar.dogrulanmis} /></div>

        {sinavBilgisi.length > 0 && (
          <dl className="mt-5 grid gap-3 rounded-2xl bg-seftali/40 p-4 text-sm sm:grid-cols-2">
            {sinavBilgisi.map(([k, v]) => <div key={k} className={k === "Ağırlıklı konular" ? "sm:col-span-2" : ""}><dt className="text-xs font-bold text-seftali-koyu">{k}</dt><dd className="mt-0.5 font-semibold text-slate-700">{v}</dd></div>)}
          </dl>
        )}
        <p className="mt-5 whitespace-pre-line break-words leading-relaxed text-slate-700">{g.metin}</p>
        <GorselIzgarasi idler={g.gorseller} />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-mavi-100 pt-4">
          <YildizPuani hedefId={g.id} ortalama={g.puan.ortalama} sayi={g.puan.sayi} benim={g.puan.benim} kendi={g.benimMi} />
          <span className="flex items-center gap-1">
            {!g.benimMi && <SikayetDugmesi hedefId={g.id} />}
            {(g.benimMi || admin) && <SilDugmesi hedefId={g.id} sonra="/kampus" />}
          </span>
        </div>
      </article>

      <section className="mt-8">
        <h2 className="baslik text-xl">{cevaplar.length ? `${cevaplar.length} cevap` : "Henüz cevap yok"}</h2>
        {!cevaplar.length && <p className="mt-1 text-sm text-slate-500">{g.benimMi ? "Arkadaşların cevap yazınca sana bildirim gelecek." : "İlk cevabı sen yaz!"}</p>}
        <ul className="mt-4 space-y-3">
          {cevaplar.map((c) => (
            <li key={c.id} className={`kart p-5 ${c.enIyi ? "ring-2 ring-nane-koyu/40" : ""} ${c.gizli ? "opacity-60" : ""}`}>
              {c.enIyi && <p className="mb-2 text-xs font-bold text-nane-koyu">✓ Soruyu soranın seçtiği en iyi cevap</p>}
              {c.gizli && <p className="mb-2 text-xs font-bold text-pembe-koyu">Şikayet nedeniyle gizlendi</p>}
              <YazarSatiri ad={c.yazar.ad} sinif={c.yazar.sinif} tarih={c.olusturulma} dogrulanmis={c.yazar.dogrulanmis} />
              <p className="mt-3 whitespace-pre-line break-words text-slate-700">{c.metin}</p>
              <GorselIzgarasi idler={c.gorseller} kucuk />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="flex flex-wrap items-center gap-2">
                  <YildizPuani kucuk hedefId={c.id} ortalama={c.puan.ortalama} sayi={c.puan.sayi} benim={c.puan.benim} kendi={c.benimMi} />
                  {g.benimMi && g.tur === "soru" && !c.benimMi && <EnIyiDugmesi cevapId={c.id} secili={c.enIyi} />}
                </span>
                <span className="flex items-center gap-1">
                  {!c.benimMi && <SikayetDugmesi hedefId={c.id} />}
                  {(c.benimMi || admin) && <SilDugmesi hedefId={c.id} />}
                </span>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-6"><CevapFormu gonderiId={g.id} /></div>
      </section>
    </div>
  );
}
