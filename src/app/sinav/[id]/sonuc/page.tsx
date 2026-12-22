import Zengin from "@/components/Formul";
import Link from "next/link";
import Ikon from "@/components/Ikon";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { dersGetir, mufredatGetir, sinavGetir } from "@/lib/depo";
import { sinavSorulari, toplamPuan } from "@/lib/sinav";
import SoruMetni from "@/components/SoruMetni";
import HataBildir from "@/components/HataBildir";
import { erisimVarMi, girisGerekli } from "@/lib/uyelik";
import { analizEt } from "@/lib/asistan";
import EksikKonular from "@/components/asistan/EksikKonular";
import OneriKartlari from "@/components/asistan/OneriKartlari";
import { aiHazirMi } from "@/lib/ai";
import CozumKontrolu from "./CozumKontrolu";
import { eksikKonular } from "@/lib/eksikKonu";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sınav sonucu · e-üni", robots: { index: false } };

const TIP_AD = { coktan: "Çoktan seçmeli", dy: "Doğru / Yanlış", klasik: "Klasik" } as const;

function puanRengi(y: number) {
  if (y >= 70) return { zemin: "bg-nane", yazi: "text-nane-koyu", mesaj: "Sınava hazırsın" };
  if (y >= 50) return { zemin: "bg-limon", yazi: "text-limon-koyu", mesaj: "İyi gidiyor, eksik haftaları tekrar et" };
  return { zemin: "bg-pembe", yazi: "text-pembe-koyu", mesaj: "Biraz daha çalışma lazım, aşağıdaki açıklamalara göz at" };
}

export default async function SonucSayfasi({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const oturum = await girisGerekli(`/sinav/${id}/sonuc`);
  const sinav = await sinavGetir(id);
  if (!sinav || sinav.kullaniciId !== oturum.kullaniciId) notFound();
  if (sinav.durum !== "bitti" || !sinav.sonuclar) redirect(`/sinav/${id}`);

  const [ders, sorular, mufredat, analiz] = await Promise.all([
    dersGetir(sinav.dersId), sinavSorulari(sinav), mufredatGetir(sinav.dersId),
    erisimVarMi(oturum) ? analizEt(oturum.kullaniciId) : null,
  ]);
  const eksikler = analiz && oturum.profil ? await eksikKonular(analiz, { ...oturum, profil: oturum.profil }, sinav.dersId) : [];
  const cozumAcik = analiz !== null && aiHazirMi();
  // Bu dersle ilgili asistan önerileri
  const dersOnerileri = (analiz?.oneriler ?? []).filter((o) => o.eylem?.href.includes(`ders=${sinav.dersId}`) || (ders ? o.baslik.includes(ders.ad) : false));
  const sonucHarita = new Map(sinav.sonuclar.map((s) => [s.soruId, s]));
  const cevapHarita = new Map((sinav.cevaplar ?? []).map((c) => [c.soruId, c]));
  const ozet = toplamPuan(sinav.sonuclar);
  const renk = puanRengi(ozet.yuzde);

  // Hafta bazlı başarı
  const haftaPuan = new Map<number, { alinan: number; toplam: number }>();
  for (const s of sorular) {
    const r = sonucHarita.get(s.id);
    if (!r || r.puanlanmadi) continue;
    const h = haftaPuan.get(s.hafta) ?? { alinan: 0, toplam: 0 };
    h.alinan += r.puan;
    h.toplam += 10;
    haftaPuan.set(s.hafta, h);
  }
  const haftalar = [...haftaPuan.entries()].sort((a, b) => a[0] - b[0]);
  const haftaAdi = (h: number) => mufredat?.haftalar.find((m) => m.hafta === h)?.baslik ?? `${h}. hafta`;
  const zayif = haftalar.filter(([, p]) => p.alinan / p.toplam < 0.5).map(([h]) => h);

  return (
    <div className="kapsayici py-12">
      <p className="text-sm font-bold text-mavi-600">{ders?.kod} · {sinav.tur === "tekrar" ? "Yanlış defteri tekrarı" : "Sınav sonucu"}</p>
      <h1 className="baslik text-4xl">{ders?.ad}</h1>

      <div className="mt-8 grid gap-6 md:grid-cols-[280px_1fr]">
        <div className={`kart flex flex-col items-center justify-center text-center ${renk.zemin} border-none`}>
          <p className={`text-6xl font-bold tabular-nums ${renk.yazi}`}>{ozet.yuzde}</p>
          <p className={`text-sm font-bold ${renk.yazi}`}>/ 100 puan</p>
          <p className="mt-3 text-sm text-mavi-900">{renk.mesaj}</p>
        </div>

        <div className="kart">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-nane p-3"><p className="text-2xl font-bold text-nane-koyu">{ozet.dogru}</p><p className="text-xs text-nane-koyu">Doğru</p></div>
            <div className="rounded-2xl bg-pembe p-3"><p className="text-2xl font-bold text-pembe-koyu">{ozet.yanlis}</p><p className="text-xs text-pembe-koyu">Yanlış / boş</p></div>
            <div className="rounded-2xl bg-mavi-100 p-3"><p className="text-2xl font-bold text-mavi-700">{sorular.filter((s) => s.tip === "klasik").length}</p><p className="text-xs text-mavi-700">Klasik</p></div>
          </div>
          {haftalar.length > 0 && (
            <>
              <p className="mt-5 text-sm font-bold">Haftalara göre başarı</p>
              <ul className="mt-2 space-y-2">
                {haftalar.map(([h, p]) => {
                  const y = Math.round((p.alinan / p.toplam) * 100);
                  return (
                    <li key={h} className="text-sm">
                      <div className="flex justify-between gap-2"><span className="truncate">{h}. {haftaAdi(h)}</span><span className="font-bold tabular-nums">%{y}</span></div>
                      <div className="mt-1 h-2 overflow-hidden rounded-full bg-mavi-50">
                        <div className={`h-full rounded-full ${y >= 70 ? "bg-nane-koyu" : y >= 50 ? "bg-limon-koyu" : "bg-pembe-koyu"}`} style={{ width: `${Math.max(y, 3)}%` }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      </div>

      {(sinav.not || sinav.gecTeslim) && (
        <p className="mt-6 rounded-2xl bg-limon px-4 py-3 text-sm text-limon-koyu">
          {sinav.gecTeslim && "Sınav süre dolduktan sonra teslim edildi. "}{sinav.not}
        </p>
      )}

      {ozet.yanlis > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-3xl bg-yuzey p-5 shadow-kart">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-pembe text-pembe-koyu"><Ikon ad="kalem" /></span>
          <div className="min-w-0 flex-1">
            <p className="font-bold">{ozet.yanlis} soru yanlış defterine eklendi</p>
            <p className="text-sm text-slate-600">Bu sorular belli aralıklarla tekrar karşına çıkacak; art arda 2 kez doğru yapınca defterden çıkar.</p>
          </div>
          <Link href={`/yanlislar?ders=${sinav.dersId}`} className="btn-cerceve px-4 py-1.5 text-sm">Yanlış defteri →</Link>
        </div>
      )}

      {zayif.length > 0 && (
        <div className="mt-6 rounded-3xl bg-yuzey p-5 shadow-kart">
          <p className="font-bold">Tekrar etmen gereken haftalar</p>
          <p className="mt-1 text-sm text-slate-600">{zayif.map((h) => `${h}. ${haftaAdi(h)}`).join(" · ")}</p>
          <Link href={`/testler?ders=${sinav.dersId}&haftalar=${zayif.join(",")}`} className="btn-cerceve mt-3 text-sm">Sadece bu haftalardan sınav ol</Link>
        </div>
      )}

      {eksikler.length > 0 && <div className="mt-8"><EksikKonular liste={eksikler.slice(0, 2)} /></div>}

      {dersOnerileri.length > 0 && (
        <section className="mt-8">
          <div className="flex items-end justify-between gap-3">
            <h2 className="baslik text-xl">Asistanın önerileri</h2>
            <a href="/asistan" className="text-sm font-bold text-mavi-600 hover:underline">Tüm analiz →</a>
          </div>
          <div className="mt-3"><OneriKartlari oneriler={dersOnerileri} sinir={2} /></div>
        </section>
      )}

      <h2 className="baslik mt-12 text-2xl">Cevap anahtarı</h2>
      <ol className="mt-4 space-y-4">
        {sorular.map((s, i) => {
          const r = sonucHarita.get(s.id);
          const c = cevapHarita.get(s.id);
          const durum = s.tip === "klasik"
            ? r?.puanlanmadi ? { ad: "Puanlanmadı", sinif: "bg-mavi-50 text-slate-600" } : { ad: `${r?.puan ?? 0}/10`, sinif: (r?.puan ?? 0) >= 5 ? "bg-nane text-nane-koyu" : "bg-pembe text-pembe-koyu" }
            : r?.dogruMu ? { ad: "Doğru", sinif: "bg-nane text-nane-koyu" } : c?.secim === undefined ? { ad: "Boş", sinif: "bg-mavi-50 text-slate-600" } : { ad: "Yanlış", sinif: "bg-pembe text-pembe-koyu" };
          return (
            <li key={s.id} className="kart">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="etiket bg-mavi-100 text-mavi-700">Soru {i + 1}</span>
                <span className="etiket bg-mavi-50 text-slate-600">{TIP_AD[s.tip]} · {s.hafta}. hafta</span>
                <span className={`etiket ml-auto ${durum.sinif}`}>{durum.ad}</span>
              </div>
              <SoruMetni metin={s.metin} className="mt-3 font-semibold" />

              {s.tip !== "klasik" ? (
                <ul className={`mt-3 grid gap-2 text-sm ${s.tip === "dy" ? "sm:grid-cols-2" : ""}`}>
                  {s.siklar.map((sik, j) => {
                    const dogru = j === s.dogru;
                    const secildi = c?.secim === j;
                    return (
                      <li key={j} className={`flex items-center gap-2 rounded-2xl border-2 px-3 py-2 ${dogru ? "border-nane-koyu/30 bg-nane font-semibold" : secildi ? "border-pembe-koyu/30 bg-pembe" : "border-mavi-50"}`}>
                        <span className="font-bold">{s.tip === "dy" ? (j === 0 ? "D" : "Y") : String.fromCharCode(65 + j)})</span> <span><Zengin metin={sik} /></span>
                        {dogru && <span className="ml-auto text-nane-koyu">✓</span>}
                        {secildi && !dogru && <span className="ml-auto text-pembe-koyu">senin cevabın</span>}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="mt-3 grid gap-3 text-sm md:grid-cols-2">
                  <div className="rounded-2xl bg-mavi-50 p-3">
                    <p className="font-bold text-mavi-700">Senin cevabın</p>
                    <p className="mt-1 whitespace-pre-line text-slate-700">{c?.metin?.trim() || "(boş)"}</p>
                  </div>
                  <div className="rounded-2xl bg-nane p-3">
                    <p className="font-bold text-nane-koyu">Örnek cevap</p>
                    <SoruMetni adimli metin={s.ornekCevap} className="mt-1 text-slate-700" />
                  </div>
                  {r?.geriBildirim && (
                    <p className="rounded-2xl border-l-2 border-marka-seftali bg-mavi-50 p-3 md:col-span-2"><b className="font-semibold text-mavi-900">Asistanın geri bildirimi:</b> {r.geriBildirim}</p>
                  )}
                </div>
              )}
              <div className="mt-3 rounded-2xl bg-mavi-50 p-3 text-sm"><b className="text-mavi-700">Açıklama:</b> <SoruMetni adimli metin={s.aciklama} /></div>
              {cozumAcik && s.tip !== "dy" && (s.tip === "klasik" || !r?.dogruMu) && <CozumKontrolu soruId={s.id} />}
              <HataBildir soruId={s.id} />
            </li>
          );
        })}
      </ol>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href={`/testler?ders=${sinav.dersId}&haftalar=${sinav.haftalar.join(",")}`} className="btn-ana">Yeni sınav oluştur</Link>
        {ders && <Link href={`/dersler/${ders.bolumId}/${ders.id}`} className="btn-cerceve">Derse dön</Link>}
      </div>
    </div>
  );
}
