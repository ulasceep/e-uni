import type { Metadata } from "next";
import Ikon from "@/components/Ikon";
import Link from "next/link";
import { aiHazirMi } from "@/lib/ai";
import { bolumDersleri } from "@/lib/depo";
import { ogrencininDersleri } from "@/lib/okulMufredati";
import { aylikKullanim, notlariListele, type KisiselNot } from "@/lib/notAsistani";
import { uyelikGerekli } from "@/lib/uyelik";
import { goreceliGun } from "@/lib/zaman";
import NotYukle from "./NotYukle";
import AltMenu, { ASISTAN_MENUSU } from "@/components/AltMenu";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Not Asistanı · e-üni" };

const DURUM: Record<KisiselNot["durum"], [string, string]> = {
  yukleniyor: ["Yükleniyor", "bg-mavi-50 text-mavi-700"],
  isleniyor: ["Hazırlanıyor…", "bg-limon text-limon-koyu"],
  hazir: ["Hazır", "bg-nane text-nane-koyu"],
  hata: ["Hata", "bg-pembe text-pembe-koyu"],
};

export default async function NotlarSayfasi({ searchParams }: { searchParams: Promise<{ ders?: string }> }) {
  const oturum = await uyelikGerekli("/asistan/notlar");
  const { ders: dersFiltresi } = await searchParams;
  const [notlar, kullanim, dersler] = await Promise.all([
    notlariListele(oturum.kullaniciId),
    aylikKullanim(oturum.kullaniciId),
    bolumDersleri(oturum.profil.bolumId).then((l) => ogrencininDersleri(oturum.profil, l)),
  ]);
  const dersAdi = new Map(dersler.map((d) => [d.id, d.ad]));
  // Notlarım: derse göre filtre (yalnızca notu olan dersler listelenir)
  const notluDersler = [...new Set(notlar.map((n) => n.dersId).filter((id): id is string => Boolean(id && dersAdi.has(id))))];
  const filtre = dersFiltresi && notluDersler.includes(dersFiltresi) ? dersFiltresi : null;
  const gosterilen = filtre ? notlar.filter((n) => n.dersId === filtre) : notlar;
  const cip = (etkin: boolean) => `rounded-full px-3 py-1.5 text-sm font-bold transition ${etkin ? "bg-dugme text-white" : "bg-mavi-50 text-mavi-700 hover:bg-mavi-100"}`;

  return (
    <div className="kapsayici py-12">
      <AltMenu ogeler={ASISTAN_MENUSU} aktif="/asistan/notlar">
      <p className="text-sm font-semibold text-seftali-koyu">e-üni Asistan</p>
      <h1 className="baslik mt-2 text-4xl">Notlarını sınava hazır hale getir</h1>
      <p className="mt-1 max-w-2xl text-slate-600">
        Kendi ders notunu, hocanın slaytını ya da defterinin fotoğrafını yükle; asistan senin için <b>özet</b>, <b>ezber kartları</b> ve
        hocanın sorabileceği tarzda <b>örnek vize</b> hazırlasın.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <section>
          {aiHazirMi() ? (
            <NotYukle dersler={dersler.map((d) => ({ id: d.id, ad: `${d.kod} · ${d.ad}` }))} kalan={kullanim.kalan} />
          ) : (
            <div className="kart text-center">
              <Ikon ad="arac" boyut={32} className="mx-auto text-mavi-600" />
              <p className="mt-2 text-lg font-bold">Not asistanı çok yakında açılıyor</p>
              <p className="mt-1 text-sm text-slate-600">Son hazırlıkları yapıyoruz. Bu sırada derslerine ve testlerine devam edebilirsin.</p>
            </div>
          )}
        </section>
        <aside className="space-y-4">
          <div className="kart">
            <p className="text-sm font-bold text-slate-500">Bu ayki hakkın</p>
            <p className="mt-1 text-3xl font-bold tabular-nums">{kullanim.kalan} <span className="text-base font-semibold text-slate-400">/ {kullanim.sinir} not</span></p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-mavi-50">
              <div className="h-full rounded-full bg-mavi-500" style={{ width: `${(kullanim.kalan / kullanim.sinir) * 100}%` }} />
            </div>
            <p className="mt-2 text-xs text-slate-500">Hakkın her ayın 1&apos;inde yenilenir. Hata veren yüklemeler hakkından düşmez.</p>
          </div>
          <div className="kart text-sm text-slate-600">
            <p className="font-bold text-mavi-900">İpuçları</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Her konuyu ayrı not olarak yüklersen kartlar ve sorular daha odaklı olur.</li>
              <li>Fotoğrafları aydınlık ortamda, sayfayı düz tutarak çek.</li>
              <li>Ders seçersen asistan notunu o dersin konularıyla ilişkilendirir.</li>
            </ul>
          </div>
        </aside>
      </div>

      <section className="mt-12">
        <h2 className="baslik text-2xl">Notlarım</h2>
        {notluDersler.length > 0 && (
          <nav aria-label="Derse göre filtrele" className="mt-4 flex flex-wrap gap-2">
            <Link href="/asistan/notlar" aria-current={!filtre ? "page" : undefined} className={cip(!filtre)}>Tümü ({notlar.length})</Link>
            {notluDersler.map((id) => (
              <Link key={id} href={`/asistan/notlar?ders=${id}`} aria-current={filtre === id ? "page" : undefined} className={cip(filtre === id)}>
                {dersAdi.get(id)} ({notlar.filter((n) => n.dersId === id).length})
              </Link>
            ))}
          </nav>
        )}
        {notlar.length === 0 ? (
          <p className="kart mt-4 text-center text-sm text-slate-500">Henüz not yüklemedin. İlk notunu yukarıdan yükleyebilirsin.</p>
        ) : (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {gosterilen.map((n) => {
              const [ad, renk] = DURUM[n.durum];
              return (
                <li key={n.id}>
                  <Link href={`/asistan/notlar/${n.id}`} className="kart flex h-full flex-col gap-2 p-4 transition hover:shadow-kabarik">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-bold text-mavi-900">{n.baslik}</span>
                      <span className={`etiket shrink-0 ${renk}`}>{ad}</span>
                    </div>
                    {n.dersId && dersAdi.has(n.dersId) && <span className="text-xs font-semibold text-mavi-600">{dersAdi.get(n.dersId)}</span>}
                    <span className="mt-auto text-xs text-slate-500">
                      {n.durum === "hazir" ? `${n.kartlar.length} kart · ${n.vize.length} soru · ` : ""}{goreceliGun(n.olusturulma)}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
      </AltMenu>
    </div>
  );
}
