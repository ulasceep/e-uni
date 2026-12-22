"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import HocaTarzi, { type TarzSecimi } from "./HocaTarzi";

type Secenek<T> = { deger: T; ad: string; alt?: string };

const ZORLUKLAR: Secenek<string>[] = [
  { deger: "kolay", ad: "Kolay", alt: "Temel kavramlar" },
  { deger: "orta", ad: "Orta", alt: "Tipik sınav" },
  { deger: "zor", ad: "Zor", alt: "Ayırt edici" },
  { deger: "karisik", ad: "Karışık", alt: "Hepsinden" },
];
const SAYILAR: Secenek<number>[] = [10, 20, 30].map((n) => ({ deger: n, ad: `${n} soru` }));
const SURELER: Secenek<number>[] = [30, 60, 90].map((n) => ({ deger: n, ad: `${n} dk` }));
const TIPLER: Secenek<string>[] = [
  { deger: "coktan", ad: "Çoktan seçmeli", alt: "5 şık" },
  { deger: "dy", ad: "Doğru / Yanlış" },
  { deger: "klasik", ad: "Klasik", alt: "AI puanlar" },
];

function SecimGrubu<T extends string | number>({ baslik, secenekler, secili, sec, coklu = false }: {
  baslik: string; secenekler: Secenek<T>[]; secili: T[]; sec: (d: T) => void; coklu?: boolean;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-bold">{baslik}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {secenekler.map((s) => {
          const aktif = secili.includes(s.deger);
          return (
            <button
              key={String(s.deger)}
              type="button"
              role={coklu ? "checkbox" : "radio"}
              aria-checked={aktif}
              onClick={() => sec(s.deger)}
              className={`rounded-2xl border-2 px-4 py-2 text-left transition ${aktif ? "border-mavi-400 bg-mavi-100 text-mavi-800" : "border-mavi-100 bg-yuzey text-slate-600 hover:border-mavi-200"}`}
            >
              <span className="block text-sm font-bold">{coklu && (aktif ? "✓ " : "")}{s.ad}</span>
              {s.alt && <span className={`block text-xs ${aktif ? "text-mavi-700" : "text-slate-500"}`}>{s.alt}</span>}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function SinavKurulum({ dersId, haftalar, baslangicSecimi, baslangicZorluk, aiHazir, soruluHaftalar = null, ucretsizHafta = null, tarz: ilkTarz }: {
  tarz: (TarzSecimi & { kaynak: "kendin" | "okul"; kisi: number }) | null;
  dersId: string; haftalar: { hafta: number; baslik: string }[]; baslangicSecimi: number[]; baslangicZorluk: string; aiHazir: boolean;
  /** Ücretsiz denemede açık tek hafta; diğer haftalar "Üyelikle açılır" görünür */
  ucretsizHafta?: number | null;
  soruluHaftalar?: number[] | null; // null: her hafta seçilebilir
}) {
  const secilebilir = (h: number) => !soruluHaftalar || soruluHaftalar.includes(h);
  const router = useRouter();
  const [secili, setSecili] = useState<Set<number>>(new Set(baslangicSecimi));
  const [zorluk, setZorluk] = useState(baslangicZorluk);
  const [sayi, setSayi] = useState(10);
  const [sure, setSure] = useState(30);
  const [tipler, setTipler] = useState<string[]>(["coktan", "dy"]);
  const [tarz, setTarz] = useState<TarzSecimi | null>(null); // dolu: sınav hocanın tarzında hazırlanır
  const tarzSayisi = tarz ? tarz.coktan + tarz.dy + tarz.klasik : 0;
  const [yukleniyor, setYukleniyor] = useState(false);
  const [hata, setHata] = useState("");

  const haftaDegistir = (h: number) => setSecili((s) => { const y = new Set(s); if (y.has(h)) y.delete(h); else y.add(h); return y; });
  const tipDegistir = (t: string) => setTipler((l) => (l.includes(t) ? (l.length > 1 ? l.filter((x) => x !== t) : l) : [...l, t]));

  // Tek tıkla prova: gerçek sınav gibi karışık zorluk, 30 soru, 60 dakika, bütün soru tipleri
  const prova = (l: number[]) => {
    setTarz(null);
    setSecili(new Set(l.filter((h) => haftalar.some((x) => x.hafta === h) && secilebilir(h))));
    setZorluk("karisik"); setSayi(30); setSure(60); setTipler(["coktan", "dy", "klasik"]);
  };

  async function baslat() {
    setHata("");
    if (!secili.size) return setHata("En az bir hafta seç.");
    setYukleniyor(true);
    try {
      const r = await fetch("/api/sinav", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ dersId, haftalar: [...secili], zorluk, sayi, sureDk: sure, tipler, tarz: tarz ? { dagilim: { coktan: tarz.coktan, dy: tarz.dy, klasik: tarz.klasik }, agirlikli: tarz.agirlikli } : undefined }),
      });
      const j = await r.json().catch(() => ({ hata: "Sunucu yanıtı okunamadı." }));
      if (!r.ok) throw new Error(j.hata ?? "Sınav oluşturulamadı.");
      router.push(`/sinav/${j.id}`);
    } catch (e) {
      setHata((e as Error).message);
      setYukleniyor(false);
    }
  }

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="kart space-y-6">
        <div className="rounded-2xl bg-seftali p-4">
          <p className="text-sm font-bold text-mavi-900">Sınav provası</p>
          <p className="mt-0.5 text-xs text-slate-600">Gerçek sınav gibi: karışık zorluk, 30 soru, 60 dakika. Sonunda hangi haftalara dönmen gerektiğini görürsün.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => prova([1, 2, 3, 4, 5, 6, 7])} className="btn-cerceve text-sm">Vize provası (1-7)</button>
            <button type="button" onClick={() => prova([8, 9, 10, 11, 12, 13, 14])} className="btn-cerceve text-sm">Final provası (8-14)</button>
          </div>
        </div>
        <HocaTarzi dersId={dersId} ilk={ilkTarz} haftalar={haftalar} etkin={tarz !== null} kullan={setTarz} />
        <fieldset>
          <legend className="text-sm font-bold">Sınav kapsamı (haftalar)</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {[{ ad: "Vize (1-7)", l: [1, 2, 3, 4, 5, 6, 7] }, { ad: "Final (8-14)", l: [8, 9, 10, 11, 12, 13, 14] }, { ad: "Tümü", l: haftalar.map((h) => h.hafta) }].map((k) => (
              <button key={k.ad} type="button" onClick={() => setSecili(new Set(k.l.filter((h) => haftalar.some((x) => x.hafta === h) && secilebilir(h))))} className="rounded-full bg-mavi-50 px-3 py-1.5 text-xs font-bold text-mavi-700 hover:bg-mavi-100">
                {k.ad}
              </button>
            ))}
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {haftalar.map((h) => {
              const aktif = secili.has(h.hafta);
              const acik = secilebilir(h.hafta);
              return (
                <label key={h.hafta} className={`flex items-center gap-3 rounded-2xl border-2 px-3 py-2 text-sm transition ${!acik ? "cursor-not-allowed border-dashed border-mavi-100 opacity-60" : aktif ? "cursor-pointer border-mavi-300 bg-mavi-50" : "cursor-pointer border-mavi-100 hover:border-mavi-200"}`}>
                  <input type="checkbox" checked={aktif} disabled={!acik} onChange={() => haftaDegistir(h.hafta)} className="h-4 w-4 accent-mavi-500" />
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-xl text-xs font-bold ${h.hafta <= 7 ? "bg-mavi-100 text-mavi-700" : "bg-seftali text-seftali-koyu"}`}>{h.hafta}</span>
                  <span className="min-w-0 flex-1 font-semibold">{h.baslik}</span>
                  {!acik && <span className="etiket shrink-0 bg-mavi-50 text-slate-500">{ucretsizHafta !== null && h.hafta !== ucretsizHafta ? "Üyelikle açılır" : "Sorular yakında"}</span>}
                </label>
              );
            })}
          </div>
        </fieldset>
        <SecimGrubu baslik="Zorluk" secenekler={ZORLUKLAR} secili={[zorluk]} sec={setZorluk} />
        {!tarz && <SecimGrubu baslik="Soru tipleri" secenekler={TIPLER} secili={tipler} sec={tipDegistir} coklu />}
        <div className="grid gap-6 sm:grid-cols-2">
          {!tarz && <SecimGrubu baslik="Soru sayısı" secenekler={SAYILAR} secili={[sayi]} sec={setSayi} />}
          <SecimGrubu baslik="Süre" secenekler={SURELER} secili={[sure]} sec={setSure} />
        </div>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="kart">
          <p className="baslik text-lg">Özet</p>
          <dl className="mt-3 space-y-1.5 text-sm">
            {[
              ["Haftalar", secili.size ? [...secili].sort((a, b) => a - b).join(", ") : "—"],
              ["Zorluk", ZORLUKLAR.find((z) => z.deger === zorluk)?.ad],
              ["Soru", `${tarz ? tarzSayisi : sayi} soru`],
              ["Süre", `${sure} dakika`],
              ["Tipler", tarz ? "Hocanın tarzı" : tipler.map((t) => TIPLER.find((x) => x.deger === t)?.ad).join(", ")],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3"><dt className="text-slate-500">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>
            ))}
          </dl>
          {!aiHazir && (
            <p className="mt-4 rounded-2xl bg-limon px-3 py-2 text-xs text-limon-koyu">{ucretsizHafta !== null ? "Ücretsiz denemede hazır sorular kullanılır; klasik cevapların puanlanması üyelikle açılır." : "Şu an hazır soru havuzu kullanılır; klasik cevaplar otomatik puanlanmaz."}</p>
          )}
          <button onClick={baslat} disabled={yukleniyor} className="btn-ana mt-5 w-full">
            {yukleniyor ? "Hazırlanıyor…" : "Sınavı başlat →"}
          </button>
          {hata && <p role="alert" className="mt-3 rounded-2xl bg-pembe px-3 py-2 text-sm text-pembe-koyu">{hata}</p>}
        </div>
      </aside>

      {yukleniyor && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-mavi-50/80 backdrop-blur-sm" role="status" aria-live="polite">
          <div className="kart max-w-sm text-center">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-mavi-100 border-t-mavi-500" />
            <p className="baslik mt-4 text-lg">Sorular hazırlanıyor</p>
            <p className="mt-1 text-sm text-slate-600">AI seçtiğin haftalar için soru üretiyor olabilir. Bu 30-60 saniye sürebilir.</p>
          </div>
        </div>
      )}
    </div>
  );
}
