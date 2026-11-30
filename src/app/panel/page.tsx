import Link from "next/link";
import type { Metadata } from "next";
import { bolumGetir, kullaniciSinavlari, tumDersler } from "@/lib/depo";
import { toplamPuan } from "@/lib/sinav";
import { adminMi, erisimVarMi, girisGerekli } from "@/lib/uyelik";
import { analizEt } from "@/lib/asistan";
import OneriKartlari from "@/components/asistan/OneriKartlari";
import { SINAV_TURLERI, planOlustur } from "@/lib/calismaPlani";
import { defterOzeti } from "@/lib/yanlisDefteri";
import { trGun } from "@/lib/zaman";
import YorumFormu from "@/components/yorum/YorumFormu";
import { dersSecimi } from "@/lib/okulMufredati";
import { paketDersleriKilitli } from "@/lib/dersErisimi";
import { kendiYorumum, kisaAd, YORUM_ICIN_SINAV } from "@/lib/yorumlar";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Ana sayfam · e-üni" };

export default async function PanelSayfasi() {
  const oturum = await girisGerekli("/panel");
  const erisim = erisimVarMi(oturum);
  const [sinavlar, dersler, bolum, analiz, plan, defter, yorum, secim] = await Promise.all([
    kullaniciSinavlari(oturum.kullaniciId, 100),
    tumDersler(),
    oturum.profil ? bolumGetir(oturum.profil.bolumId) : undefined,
    erisim ? analizEt(oturum.kullaniciId) : null,
    // Güncelleme tabloları yoksa (SQL çalıştırılmadıysa) bu kartlar gizlenir, panel yine açılır
    erisim ? planOlustur(oturum.kullaniciId).catch(() => null) : null,
    erisim ? defterOzeti(oturum.kullaniciId).catch(() => null) : null,
    kendiYorumum(oturum.kullaniciId),
    oturum.profil && !adminMi(oturum) ? dersSecimi(oturum.kullaniciId) : null,
  ]);
  const siradaki = plan?.sinavlar[0];
  const dersAdi = new Map(dersler.map((d) => [d.id, d]));
  const biten = sinavlar.filter((s) => s.durum === "bitti" && s.sonuclar);
  const puanlar = biten.map((s) => ({ s, p: toplamPuan(s.sonuclar!).yuzde }));
  const ortalama = puanlar.length ? Math.round(puanlar.reduce((t, x) => t + x.p, 0) / puanlar.length) : null;

  const dersBazli = new Map<string, number[]>();
  for (const { s, p } of puanlar) dersBazli.set(s.dersId, [...(dersBazli.get(s.dersId) ?? []), p]);

  const u = oturum.uyelik;

  // "Sıradaki adımın": öğrencinin şu an yapması gereken tek şey (karar yorgunluğu olmasın)
  const yarim = sinavlar.find((s) => s.durum !== "bitti" && new Date(s.bitis).getTime() > Date.now());
  const bugunGorev = plan?.gunler.find((g) => g.gun === trGun())?.gorevler.find((g) => !g.tamam);
  const bolumHref = oturum.profil ? `/dersler/${oturum.profil.bolumId}` : "/dersler";
  const paketSecimiBekliyor = Boolean(oturum.profil) && !adminMi(oturum) && u.kapsam === "secili" && !(await paketDersleriKilitli(oturum));
  const siradakiAdim: { ust: string; baslik: string; aciklama: string; href: string; dugme: string } =
    yarim ? { ust: "Yarım kalan sınav", baslik: `${dersAdi.get(yarim.dersId)?.ad ?? "Sınav"} · ${yarim.soruIdleri.length} soru`, aciklama: "Süre dolmadan kaldığın yerden devam et.", href: `/sinav/${yarim.id}`, dugme: "Sınava dön" }
    : paketSecimiBekliyor ? { ust: u.paketAd ?? "Paketin", baslik: `Paketinin ${u.dersSiniri} dersini seç`, aciklama: "Bu dönem aldığın dersleri seçip onayla; seçtiğin dersler tamamen açılır.", href: "/dersler/sec", dugme: "Derslerimi seç" }
    : oturum.profil && !adminMi(oturum) && secim === null ? { ust: "Hoş geldin", baslik: "Derslerini seç", aciklama: "Bu dönem aldığın dersleri işaretle; testler, plan ve Kampüs sana göre gelsin.", href: "/dersler/sec", dugme: "Derslerimi seç" }
    : bugunGorev ? { ust: "Bugünün sıradaki görevi", baslik: bugunGorev.baslik, aciklama: `${bugunGorev.dersAdi} · ~${bugunGorev.sureDk} dk · ${bugunGorev.aciklama}`, href: bugunGorev.href, dugme: "Başla" }
    : !erisim && !adminMi(oturum) ? { ust: "Ücretsiz deneme", baslik: "Derslerinin 1. haftasını ücretsiz çalış", aciklama: "Konu anlatımını oku, haftanın testini çöz; beğenirsen üyeliğe geç.", href: bolumHref, dugme: "Derslerime git" }
    : plan && plan.sinavlar.length === 0 ? { ust: "Planını kuralım", baslik: "Sınav tarihlerini ekle", aciklama: "Vize ve finallerine göre her gün ne çalışacağını senin için planlayalım.", href: "/takvim", dugme: "Tarih ekle" }
    : { ust: "Çalışmaya devam", baslik: "Kısa bir test çöz", aciklama: "Haftalarını seç, zorluğu belirle; anında puan ve açıklama.", href: "/testler", dugme: "Test oluştur" };
  const kalanGun = u.bitis ? Math.max(0, Math.ceil((new Date(u.bitis).getTime() - Date.now()) / 86_400_000)) : 0;

  return (
    <div className="kapsayici py-12">
      <h1 className="baslik text-4xl">Merhaba{oturum.profil ? `, ${oturum.profil.ad}` : ""} 👋</h1>
      <p className="mt-1 text-slate-600">{bolum?.ad}{oturum.profil ? ` · ${oturum.profil.sinif}. sınıf · ${oturum.profil.universite}` : ""}</p>

      <Link href={siradakiAdim.href} className="group mt-6 flex flex-col gap-4 rounded-3xl bg-gradient-to-br from-[#1d5fa8] to-[#5b47c7] p-6 text-white shadow-kabarik transition hover:-translate-y-0.5 sm:flex-row sm:items-center sm:justify-between">
        <span className="min-w-0">
          <span className="block text-xs font-bold uppercase tracking-wider text-white/80">Sıradaki adımın · {siradakiAdim.ust}</span>
          <span className="mt-1 block text-xl font-extrabold sm:text-2xl">{siradakiAdim.baslik}</span>
          <span className="mt-1 block text-sm text-white/90">{siradakiAdim.aciklama}</span>
        </span>
        <span className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-yuzey px-6 py-2.5 font-bold text-mavi-800 transition group-hover:translate-x-0.5 sm:self-auto">{siradakiAdim.dugme} →</span>
      </Link>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <div className={`kart border-none ${u.aktif || adminMi(oturum) ? "bg-nane" : "bg-limon"}`}>
          <p className="text-sm font-bold">Üyelik</p>
          {adminMi(oturum) ? (
            <p className="mt-2 text-2xl font-extrabold text-nane-koyu">Yönetici</p>
          ) : u.aktif ? (
            <>
              <p className="mt-2 text-2xl font-extrabold text-nane-koyu">{u.paketAd ?? "Aktif"}</p>
              <p className="text-sm text-nane-koyu">{new Date(u.bitis!).toLocaleDateString("tr-TR")} tarihine kadar · {kalanGun} gün kaldı</p>
              <Link href="/uyelik" className="mt-3 inline-block text-sm font-bold text-nane-koyu underline">Süreyi uzat</Link>
            </>
          ) : (
            <>
              <p className="mt-2 text-2xl font-extrabold text-limon-koyu">Aktif değil</p>
              <Link href="/uyelik" className="btn-ana mt-3 py-2 text-sm">Üyelik al</Link>
            </>
          )}
          {u.ingilizceBitis && (
            <p className="mt-3 border-t border-black/5 pt-3 text-sm"><b>İngilizce Hazırlık</b> · {new Date(u.ingilizceBitis).toLocaleDateString("tr-TR")} tarihine kadar. İçerikler hazırlanıyor.</p>
          )}
        </div>
        <div className="kart">
          <p className="text-sm font-bold text-slate-500">Çözülen sınav</p>
          <p className="mt-2 text-4xl font-extrabold">{biten.length}</p>
        </div>
        <div className="kart">
          <p className="text-sm font-bold text-slate-500">Ortalama puan</p>
          <p className="mt-2 text-4xl font-extrabold">{ortalama ?? "—"}</p>
        </div>
      </div>

      {plan && defter && (
        <section className="mt-8 grid gap-4 md:grid-cols-3">
          <Link href="/takvim" className="kart flex items-center gap-4 transition hover:-translate-y-0.5 hover:shadow-kabarik">
            <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-lila text-xl">🎯</span>
            <span className="min-w-0">
              <span className="block text-sm font-bold text-slate-500">Sıradaki sınav</span>
              {siradaki ? (
                <>
                  <span className="block truncate font-extrabold">{siradaki.dersAdi} {SINAV_TURLERI[siradaki.tur].toLocaleLowerCase("tr-TR")}</span>
                  <span className="block text-sm font-bold text-lila-koyu">{siradaki.kalanGun === 0 ? "Bugün!" : siradaki.kalanGun === 1 ? "Yarın" : `${siradaki.kalanGun} gün kaldı`}</span>
                </>
              ) : (
                <span className="block font-extrabold text-mavi-600">Sınav tarihi ekle →</span>
              )}
            </span>
          </Link>
          <Link href="/takvim" className="kart flex items-center gap-4 transition hover:-translate-y-0.5 hover:shadow-kabarik">
            <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mavi-100 text-xl">🗓️</span>
            <span className="min-w-0">
              <span className="block text-sm font-bold text-slate-500">Bugünün planı</span>
              {plan.bugun.toplam ? (
                <>
                  <span className="block font-extrabold">{plan.bugun.tamam}/{plan.bugun.toplam} görev</span>
                  <span className="block text-sm text-slate-600">{plan.bugun.dakika ? `~${plan.bugun.dakika} dk kaldı` : "Hepsi tamam 🎉"}</span>
                </>
              ) : (
                <span className="block font-extrabold text-slate-600">Bugün görev yok</span>
              )}
            </span>
          </Link>
          <Link href="/yanlislar" className="kart flex items-center gap-4 transition hover:-translate-y-0.5 hover:shadow-kabarik">
            <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-pembe text-xl font-extrabold text-pembe-koyu">✎</span>
            <span className="min-w-0">
              <span className="block text-sm font-bold text-slate-500">Yanlış defteri</span>
              <span className="block font-extrabold">{defter.acik} soru</span>
              <span className={`block text-sm ${defter.zamaniGelen ? "font-bold text-limon-koyu" : "text-slate-600"}`}>{defter.zamaniGelen ? `${defter.zamaniGelen} tanesi tekrar bekliyor` : "Tekrar bekleyen yok"}</span>
            </span>
          </Link>
        </section>
      )}

      {analiz && (
        <section className="mt-10">
          <div className="flex items-end justify-between gap-3">
            <h2 className="baslik text-2xl">✦ Asistanın önerileri</h2>
            <Link href="/asistan" className="text-sm font-bold text-mavi-600 hover:underline">Tüm analiz →</Link>
          </div>
          <div className="mt-4"><OneriKartlari oneriler={analiz.oneriler} sinir={2} /></div>
        </section>
      )}

      {dersBazli.size > 0 && (
        <section className="mt-10">
          <h2 className="baslik text-2xl">Ders bazında</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {[...dersBazli.entries()].map(([id, l]) => {
              const ort = Math.round(l.reduce((a, b) => a + b, 0) / l.length);
              return (
                <li key={id} className="kart p-4">
                  <div className="flex justify-between gap-2 text-sm"><span className="font-bold">{dersAdi.get(id)?.ad ?? id}</span><span className="tabular-nums">%{ort} · {l.length} sınav</span></div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-mavi-50">
                    <div className={`h-full rounded-full ${ort >= 70 ? "bg-nane-koyu" : ort >= 50 ? "bg-limon-koyu" : "bg-pembe-koyu"}`} style={{ width: `${Math.max(ort, 3)}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="mt-10">
        <div className="flex items-end justify-between gap-3">
          <h2 className="baslik text-2xl">Son sınavlar</h2>
          {(u.aktif || adminMi(oturum)) && <Link href="/testler" className="btn-ana py-2 text-sm">Yeni sınav</Link>}
        </div>
        {sinavlar.length === 0 ? (
          <p className="mt-4 text-slate-600">Henüz sınav çözmedin.</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {sinavlar.slice(0, 20).map((s) => {
              const bitti = s.durum === "bitti" && s.sonuclar;
              const p = bitti ? toplamPuan(s.sonuclar!).yuzde : null;
              return (
                <li key={s.id}>
                  <Link href={bitti ? `/sinav/${s.id}/sonuc` : `/sinav/${s.id}`} className="kart flex items-center gap-4 p-4 transition hover:shadow-kabarik">
                    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-extrabold ${p === null ? "bg-mavi-50 text-mavi-700" : p >= 70 ? "bg-nane text-nane-koyu" : p >= 50 ? "bg-limon text-limon-koyu" : "bg-pembe text-pembe-koyu"}`}>
                      {p ?? "…"}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-bold">{dersAdi.get(s.dersId)?.ad ?? s.dersId}</span>
                      <span className="text-sm text-slate-500">{new Date(s.baslangic).toLocaleString("tr-TR", { dateStyle: "medium", timeStyle: "short" })} · {s.soruIdleri.length} soru · Hafta {s.haftalar.join(", ")}</span>
                    </span>
                    {!bitti && <span className="etiket bg-limon text-limon-koyu">Devam ediyor</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Gerçek öğrenci yorumu: siteyi kullanmış (sınav bitirmiş) öğrenciden istenir */}
      {oturum.profil && !adminMi(oturum) && (yorum || biten.length >= YORUM_ICIN_SINAV) && (
        <YorumFormu
          mevcut={yorum && { metin: yorum.metin, puan: yorum.puan, durum: yorum.durum }}
          ornekAd={{ kisa: kisaAd(oturum.profil.ad, oturum.profil.soyad), ilk: oturum.profil.ad.trim().split(/\s+/)[0] }}
        />
      )}
    </div>
  );
}
