import { Suspense } from "react";
import AltMenu, { BUGUN_MENUSU } from "@/components/AltMenu";
import Ikon from "@/components/Ikon";
import type { Metadata } from "next";
import { mufredatGetir, mufredatliDersIdleri, tumDersler } from "@/lib/depo";
import { SINAV_TURLERI, planOlustur } from "@/lib/calismaPlani";
import { adminMi, bolumErisimi, uyelikGerekli } from "@/lib/uyelik";
import { ogrencininDersleri } from "@/lib/okulMufredati";
import { gunAdi, trGun, trSaat } from "@/lib/zaman";
import { GorevSatiri, SinavEkleFormu, SinavSilDugmesi } from "./Bilesenler";
import NotGir from "./NotGir";
import { notBekleyenler, sinavTahminleri } from "@/lib/sinavTahmini";
import { TAHMIN_ICIN_SORU } from "@/lib/tahmin";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sınav takvimi ve çalışma planı · e-üni", robots: { index: false } };

function geriSayimStili(kalan: number) {
  if (kalan <= 1) return { zemin: "border-pembe-koyu/40", yazi: "text-pembe-koyu" };
  if (kalan <= 3) return { zemin: "border-seftali-koyu/40", yazi: "text-seftali-koyu" };
  return { zemin: "border-mavi-100", yazi: "text-mavi-700" };
}

function kalanMetni(kalan: number) {
  if (kalan === 0) return { sayi: "Bugün", alt: "başarılar" };
  if (kalan === 1) return { sayi: "Yarın", alt: "son tekrar günü" };
  return { sayi: String(kalan), alt: "gün kaldı" };
}

export default async function TakvimSayfasi() {
  const oturum = await uyelikGerekli("/takvim");
  const bugun = trGun();
  const [plan, dersler, hazirIdler] = await Promise.all([planOlustur(oturum.kullaniciId), tumDersler(), mufredatliDersIdleri()]);
  const [tahminler, notsuz] = await Promise.all([sinavTahminleri(oturum.kullaniciId, plan.sinavlar), notBekleyenler(oturum.kullaniciId)]);
  const dersAdi = new Map(dersler.map((d) => [d.id, d.ad]));
  const erisilen = adminMi(oturum) ? dersler : await ogrencininDersleri(oturum.profil, dersler.filter((d) => d.bolumId === oturum.profil.bolumId));
  const secenekDersler = await Promise.all(
    erisilen
      .filter((d) => hazirIdler.has(d.id) && bolumErisimi(oturum, d.bolumId))
      .sort((a, b) => a.sinif - b.sinif || a.kod.localeCompare(b.kod))
      .map(async (d) => ({ id: d.id, ad: d.ad, kod: d.kod, haftalar: ((await mufredatGetir(d.id))?.haftalar ?? []).map((h) => ({ hafta: h.hafta, baslik: h.baslik })) })),
  );
  const bugunOrani = plan.bugun.toplam ? Math.round((plan.bugun.tamam / plan.bugun.toplam) * 100) : 0;

  return (
    <Suspense>{/* Yavaş bağlantıda sayfanın baştan çizilmesini önler (#418) */}
    <div className="kapsayici py-12">
      <AltMenu ogeler={BUGUN_MENUSU} aktif="/takvim">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="baslik text-4xl">Sınav takvimi ve çalışma planı</h1>
      </div>
      <p className="mt-2 max-w-2xl text-slate-600">
        Sınavını ekle, günlük planın hazır olsun.
      </p>

      {notsuz.length > 0 && (
        <NotGir sinavlar={notsuz.map((s) => ({ id: s.id, ad: `${dersAdi.get(s.dersId) ?? "Ders"} ${SINAV_TURLERI[s.tur].toLocaleLowerCase("tr-TR")}`, tarih: gunAdi(trGun(s.tarih), { day: "numeric", month: "long" }) }))} />
      )}

      {/* Yaklaşan sınavlar */}
      <section className="mt-8">
        {plan.sinavlar.length > 0 && (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {plan.sinavlar.map((s) => {
              const st = geriSayimStili(s.kalanGun);
              const k = kalanMetni(s.kalanGun);
              const t = tahminler.get(s.id);
              const oran = s.ilerleme.toplam ? Math.round((s.ilerleme.tamam / s.ilerleme.toplam) * 100) : 0;
              return (
                <li key={s.id} className={`relative overflow-hidden rounded-3xl border bg-yuzey p-5 shadow-kart ${st.zemin}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className={`text-xs font-bold ${st.yazi}`}>{SINAV_TURLERI[s.tur]} · {s.dersKod}</p>
                      <p className="mt-0.5 truncate text-lg font-bold text-mavi-900">{s.dersAdi}</p>
                    </div>
                    <SinavSilDugmesi id={s.id} ad={`${s.dersAdi} ${SINAV_TURLERI[s.tur]}`} />
                  </div>
                  <div className="mt-3 flex items-end gap-2">
                    <span className={`text-5xl font-bold leading-none tabular-nums ${st.yazi}`}>{k.sayi}</span>
                    <span className={`pb-1 text-sm font-bold ${st.yazi}`}>{k.alt}</span>
                  </div>
                  <p className="mt-2 text-sm text-mavi-900/80">
                    {gunAdi(trGun(s.tarih))} · {trSaat(s.tarih)} · Hafta {s.haftalar.join(", ")}
                  </p>
                  <div className="mt-3">
                    <div className="flex justify-between text-xs font-bold text-mavi-900/70"><span>Hazırlık</span><span>{s.ilerleme.tamam}/{s.ilerleme.toplam} görev</span></div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-mavi-50">
                      <div className="h-full rounded-full bg-mavi-500 transition-[width]" style={{ width: `${Math.max(oran, 3)}%` }} />
                    </div>
                  </div>
                  <div className="mt-4 border-t border-mavi-100 pt-3 text-sm">
                    {t ? (
                      <>
                        <p className="flex items-baseline justify-between gap-2"><span className="font-bold">Tahmini notun</span><span><b className="text-xl tabular-nums text-mavi-700">{t.puan}</b> <span className="tabular-nums text-slate-500">({t.alt}–{t.ust})</span></span></p>
                        {t.oncelik.kazanc > 0 && <p className="mt-1 text-slate-600">En çok {t.oncelik.hafta}. hafta kazandırır: yaklaşık +{t.oncelik.kazanc} puan.</p>}
                      </>
                    ) : (
                      <p className="text-slate-600">Not tahmini için {TAHMIN_ICIN_SORU} soru çöz.</p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        <div className={plan.sinavlar.length ? "mt-5" : ""}>
          {plan.sinavlar.length === 0 && (
            <div className="kart mb-5 text-center">
              <Ikon ad="takvim" boyut={32} className="mx-auto text-mavi-600" />
              <p className="mt-2 text-lg font-bold">Takviminde sınav yok</p>
                          </div>
          )}
          <SinavEkleFormu dersler={secenekDersler} bugun={bugun} />
        </div>
      </section>

      {/* Günlük plan */}
      {plan.gunler.length > 0 && (
        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="baslik text-2xl">Günlük plan</h2>
            {plan.bugun.toplam > 0 && (
              <p className="text-sm font-semibold text-slate-600">
                Bugün: <b className="text-mavi-700">{plan.bugun.tamam}/{plan.bugun.toplam}</b> görev{plan.bugun.dakika > 0 && <> · kalan ~{plan.bugun.dakika} dk</>}
              </p>
            )}
          </div>
          {plan.bugun.toplam > 0 && (
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-yuzey shadow-kart">
              <div className="h-full rounded-full bg-mavi-500 transition-[width]" style={{ width: `${Math.max(bugunOrani, 2)}%` }} />
            </div>
          )}
          <ol className="mt-6 space-y-8">
            {plan.gunler.map((g) => {
              const buGun = g.gun === bugun;
              return (
                <li key={g.gun} className="relative">
                  <div className="flex items-baseline gap-3">
                    <p className={`text-lg font-bold ${buGun ? "text-mavi-600" : "text-mavi-900"}`}>{buGun ? "Bugün" : gunAdi(g.gun, { weekday: "long" })}</p>
                    <p className="text-sm text-slate-500">{gunAdi(g.gun, { day: "numeric", month: "long" })}</p>
                  </div>
                  {g.sinavlar.map((s) => (
                    <p key={s.id} className="mt-2 flex items-center gap-2 rounded-2xl bg-[#1b3558] px-4 py-2.5 text-sm font-semibold text-white">
                      <Ikon ad="hedef" boyut={16} className="text-[#ffb08a]" /> {s.dersAdi} {SINAV_TURLERI[s.tur].toLocaleLowerCase("tr-TR")} sınavı · {trSaat(s.tarih)}
                    </p>
                  ))}
                  {g.gorevler.length > 0 ? (
                    <ul className="mt-3 space-y-2">
                      {g.gorevler.map((x) => (
                        <GorevSatiri key={x.anahtar} g={{ anahtar: x.anahtar, tip: x.tip, baslik: x.baslik, aciklama: x.aciklama, dersAdi: x.dersAdi, href: x.href, sureDk: x.sureDk, tamam: x.tamam, otomatik: x.otomatik, bugun: buGun }} />
                      ))}
                    </ul>
                  ) : (
                    g.sinavlar.length === 0 && <p className="mt-2 text-sm text-slate-500">Bu gün için görev yok.</p>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <details className="mt-12 max-w-2xl text-sm text-slate-600">
        <summary className="cursor-pointer font-bold text-mavi-700">Plan ve tahmin nasıl hazırlanıyor?</summary>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>Zorlandığın ve başlamadığın haftalar öne alınır, iyi olduklarını sona doğru tekrar edersin.</li>
          <li>Yapamadığın görev ertesi güne kayar.</li>
          <li>Not tahmini çözdüğün sorulardan hesaplanır, kesin sonuç değildir.</li>
        </ul>
      </details>
      </AltMenu>
    </div>
    </Suspense>
  );
}
