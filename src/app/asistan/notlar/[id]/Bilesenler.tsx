"use client";

import Zengin from "@/components/Formul";
import { useRouter } from "next/navigation";
import Ikon from "@/components/Ikon";
import { useEffect, useState, type ReactNode } from "react";
import type { NotVizeSorusu } from "@/lib/ai";

const ADIMLAR = ["Notların okunuyor", "Önemli kavramlar çıkarılıyor", "Özet yazılıyor", "Ezber kartları hazırlanıyor", "Örnek vize soruları yazılıyor"];

/** İşlem sürerken durumu yoklar; bitince sayfayı yeniler */
export function Bekleyen({ id }: { id: string }) {
  const router = useRouter();
  const [adim, setAdim] = useState(0);
  useEffect(() => {
    const a = setInterval(() => setAdim((x) => Math.min(x + 1, ADIMLAR.length - 1)), 12_000);
    const y = setInterval(async () => {
      const r = await fetch(`/api/notlar/${id}`, { cache: "no-store" }).catch(() => null);
      const j = await r?.json().catch(() => null);
      if (j && j.durum !== "isleniyor") router.refresh();
    }, 4000);
    return () => { clearInterval(a); clearInterval(y); };
  }, [id, router]);
  return (
    <div className="kart mx-auto mt-8 max-w-xl text-center" aria-live="polite">
      <div className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-mavi-100 border-t-mavi-500" aria-hidden />
      <p className="mt-4 text-lg font-bold">Asistan notlarını hazırlıyor</p>
      <ul className="mx-auto mt-4 max-w-xs space-y-1.5 text-left text-sm">
        {ADIMLAR.map((a, i) => (
          <li key={a} className={i < adim ? "text-nane-koyu" : i === adim ? "font-bold text-mavi-800" : "text-slate-400"}>
            {i < adim ? "✓" : i === adim ? "•" : "○"} {a}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-slate-500">Genellikle 1-2 dakika sürer. Sayfadan ayrılabilirsin; hazır olunca Notlarım listesinde görünür.</p>
    </div>
  );
}

export function SilDugmesi({ id }: { id: string }) {
  const router = useRouter();
  const [bekle, setBekle] = useState(false);
  return (
    <button type="button" disabled={bekle} className="rounded-full px-3 py-1.5 text-sm font-semibold text-slate-500 transition hover:bg-pembe hover:text-pembe-koyu disabled:opacity-50"
      onClick={async () => {
        if (!confirm("Bu not ve hazırlanan tüm içerik silinsin mi?")) return;
        setBekle(true);
        const r = await fetch(`/api/notlar/${id}`, { method: "DELETE" });
        if (r.ok) { router.push("/asistan/notlar"); router.refresh(); } else setBekle(false);
      }}>
      {bekle ? "Siliniyor…" : "Notu sil"}
    </button>
  );
}

export function TekrarDene({ id }: { id: string }) {
  const router = useRouter();
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState("");
  return (
    <div>
      <button type="button" disabled={bekle} className="btn-ana" onClick={async () => {
        setBekle(true); setHata("");
        const r = await fetch(`/api/notlar/${id}/isle`, { method: "POST" });
        if (r.ok) router.refresh();
        else { setHata((await r.json().catch(() => null))?.hata ?? "Başlatılamadı."); setBekle(false); }
      }}>{bekle ? "Başlatılıyor…" : "↻ Tekrar dene"}</button>
      {hata && <p role="alert" className="mt-2 text-sm text-pembe-koyu">{hata}</p>}
    </div>
  );
}

// ---------------- Hazır not: sekmeler ----------------
type Sekme = "ozet" | "kartlar" | "vize" | "kavramlar";

export function NotCalisma({ id, ozet, kartlar, bilinen, vize, kavramlar }: {
  id: string; ozet: ReactNode; kartlar: { on: string; arka: string }[]; bilinen: number[]; vize: NotVizeSorusu[]; kavramlar: { terim: string; tanim: string }[];
}) {
  const [sekme, setSekme] = useState<Sekme>("ozet");
  const sekmeler: [Sekme, string][] = [["ozet", "Özet"], ["kartlar", `Ezber kartları (${kartlar.length})`], ["vize", `Örnek vize (${vize.length})`], ["kavramlar", `Kavramlar (${kavramlar.length})`]];
  return (
    <div className="mt-6">
      <div role="tablist" aria-label="Not içeriği" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 pt-1">
        {sekmeler.map(([s, ad]) => (
          <button key={s} type="button" role="tab" aria-selected={sekme === s} onClick={() => setSekme(s)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${sekme === s ? "bg-dugme text-white" : "border border-mavi-100 bg-yuzey text-slate-600 hover:text-mavi-700"}`}>
            {ad}
          </button>
        ))}
      </div>
      <div className="mt-5" role="tabpanel">
        {sekme === "ozet" && <article className="kart">{ozet}</article>}
        {sekme === "kartlar" && <Kartlar id={id} kartlar={kartlar} bilinenIlk={bilinen} />}
        {sekme === "vize" && <OrnekVize sorular={vize} />}
        {sekme === "kavramlar" && (
          <dl className="grid gap-3 sm:grid-cols-2">
            {kavramlar.map((k) => (
              <div key={k.terim} className="kart p-4">
                <dt className="font-bold text-mavi-900">{k.terim}</dt>
                <dd className="mt-1 text-sm text-slate-600">{k.tanim}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}

function Kartlar({ id, kartlar, bilinenIlk }: { id: string; kartlar: { on: string; arka: string }[]; bilinenIlk: number[] }) {
  const [bilinen, setBilinen] = useState(() => new Set(bilinenIlk));
  const [yalnizBilinmeyen, setYalnizBilinmeyen] = useState(false);
  const deste = kartlar.map((k, i) => ({ ...k, i })).filter((k) => !yalnizBilinmeyen || !bilinen.has(k.i));
  const [sira, setSira] = useState(0);
  const [cevrik, setCevrik] = useState(false);
  const yer = deste.length ? sira % deste.length : 0;
  const kart = deste[yer];

  const isaretle = (bildim: boolean) => {
    if (!kart) return;
    setBilinen((b) => { const y = new Set(b); if (bildim) y.add(kart.i); else y.delete(kart.i); return y; });
    fetch(`/api/notlar/${id}/kart`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kart: kart.i, bildim }) }).catch(() => {});
    setCevrik(false);
    // "Yalnızca bilmediklerim" açıkken bilinen kart desteden çıkar; sıra aynı kalınca sonraki karta geçilmiş olur
    if (!(yalnizBilinmeyen && bildim)) setSira((s) => (s + 1) % Math.max(deste.length, 1));
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-semibold text-slate-600"><span className="text-nane-koyu">✓ {bilinen.size}</span> / {kartlar.length} kart biliniyor</span>
        <label className="flex cursor-pointer items-center gap-2 text-slate-600">
          <input type="checkbox" checked={yalnizBilinmeyen} onChange={(e) => { setYalnizBilinmeyen(e.target.checked); setSira(0); setCevrik(false); }} className="h-4 w-4 accent-mavi-500" />
          Yalnızca bilmediklerim
        </label>
      </div>
      {!kart ? (
        <div className="kart mt-4 text-center">
          <Ikon ad="onay" boyut={32} className="mx-auto text-mavi-600" />
          <p className="mt-2 font-bold">Tüm kartları biliyorsun</p>
          <button type="button" className="btn-cerceve mt-3 text-sm" onClick={() => setYalnizBilinmeyen(false)}>Tüm kartları göster</button>
        </div>
      ) : (
        <>
          <button type="button" onClick={() => setCevrik((c) => !c)} aria-label={cevrik ? "Kartın ön yüzünü göster" : "Cevabı göster"}
            className="mt-4 block w-full [perspective:1200px]">
            <span className={`relative block min-h-64 w-full transition-transform duration-500 [transform-style:preserve-3d] ${cevrik ? "[transform:rotateY(180deg)]" : ""}`}>
              <span className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-yuzey p-8 text-center shadow-kabarik [backface-visibility:hidden]">
                <span className="text-xs font-bold text-mavi-600">Soru</span>
                <span className="mt-3 text-xl font-bold text-mavi-900"><Zengin metin={kart.on} /></span>
                <span className="mt-6 text-xs text-slate-400">Cevabı görmek için dokun</span>
              </span>
              <span className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-[#1b3558] p-8 text-center text-white shadow-kabarik [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <span className="text-xs font-semibold text-[#ffb08a]">Cevap</span>
                <span className="mt-3 text-lg font-semibold"><Zengin metin={kart.arka} /></span>
              </span>
            </span>
          </button>
          <div className="mt-4 flex items-center justify-between gap-2">
            <button type="button" aria-label="Önceki kart" className="btn-cerceve px-4" onClick={() => { setCevrik(false); setSira((s) => (s - 1 + deste.length) % deste.length); }}>←</button>
            <span className="text-sm tabular-nums text-slate-500">{yer + 1} / {deste.length}</span>
            <button type="button" aria-label="Sonraki kart" className="btn-cerceve px-4" onClick={() => { setCevrik(false); setSira((s) => (s + 1) % deste.length); }}>→</button>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <button type="button" onClick={() => isaretle(false)} className="rounded-full bg-seftali px-4 py-2.5 font-bold text-seftali-koyu transition hover:brightness-95">↻ Tekrar bakacağım</button>
            <button type="button" onClick={() => isaretle(true)} className="rounded-full bg-nane px-4 py-2.5 font-bold text-nane-koyu transition hover:brightness-95">✓ Bildim</button>
          </div>
        </>
      )}
    </div>
  );
}

function OrnekVize({ sorular }: { sorular: NotVizeSorusu[] }) {
  const [cevaplar, setCevaplar] = useState<Record<number, number>>({});
  const [acik, setAcik] = useState<Record<number, boolean>>({});
  const [bitti, setBitti] = useState(false);
  const objektif = sorular.map((s, i) => ({ s, i })).filter((x) => x.s.tip !== "klasik");
  const dogru = objektif.filter((x) => cevaplar[x.i] === x.s.dogru).length;

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <p className="text-sm text-slate-600">Soruları cevapla, sonra <b>Kontrol et</b>&apos;e bas. Klasik sorularda kendi cevabını düşünüp örnek cevapla karşılaştır.</p>
      {sorular.map((s, i) => {
        const secilen = cevaplar[i];
        return (
          <div key={i} className="kart">
            <p className="text-xs font-bold text-mavi-600">Soru {i + 1} · {s.tip === "coktan" ? "Çoktan seçmeli" : s.tip === "dy" ? "Doğru / Yanlış" : "Klasik"}</p>
            <p className="mt-2 whitespace-pre-line font-semibold text-mavi-900"><Zengin metin={s.metin} /></p>
            {s.tip !== "klasik" ? (
              <div className="mt-3 grid gap-2">
                {s.siklar.map((sik, j) => {
                  const renk = !bitti
                    ? secilen === j ? "border-mavi-400 bg-mavi-50" : "border-mavi-100 hover:border-mavi-300"
                    : j === s.dogru ? "border-nane-koyu bg-nane" : secilen === j ? "border-pembe-koyu bg-pembe" : "border-mavi-100 opacity-70";
                  return (
                    <button key={j} type="button" disabled={bitti} onClick={() => setCevaplar((c) => ({ ...c, [i]: j }))}
                      className={`flex items-start gap-3 rounded-2xl border-2 px-4 py-2.5 text-left text-sm transition ${renk}`}>
                      <span className="font-bold text-mavi-700">{s.tip === "coktan" ? String.fromCharCode(65 + j) + ")" : ""}</span>
                      <span><Zengin metin={sik} /></span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-3">
                <button type="button" onClick={() => setAcik((a) => ({ ...a, [i]: !a[i] }))} className="btn-cerceve px-4 py-1.5 text-sm">
                  {acik[i] || bitti ? "Örnek cevabı gizle" : "Örnek cevabı göster"}
                </button>
                {(acik[i] || bitti) && <p className="mt-3 whitespace-pre-line rounded-2xl bg-nane/60 px-4 py-3 text-sm text-slate-700">{s.ornekCevap}</p>}
              </div>
            )}
            {bitti && s.aciklama && <p className="mt-3 rounded-2xl bg-mavi-50 px-4 py-2.5 text-sm text-slate-700"><b className="font-semibold text-mavi-900">Açıklama:</b> <Zengin metin={s.aciklama} /></p>}
          </div>
        );
      })}
      <div className="kart sticky bottom-4 flex flex-wrap items-center justify-between gap-3">
        {bitti ? (
          <>
            <p className="font-bold">Sonuç: <span className="text-mavi-700">{dogru} / {objektif.length}</span> doğru{objektif.length ? ` (%${Math.round((dogru / objektif.length) * 100)})` : ""}</p>
            <button type="button" className="btn-cerceve text-sm" onClick={() => { setCevaplar({}); setAcik({}); setBitti(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}>↺ Yeniden çöz</button>
          </>
        ) : (
          <>
            <p className="text-sm text-slate-600">{Object.keys(cevaplar).length} / {objektif.length} soru cevaplandı</p>
            <button type="button" className="btn-ana" onClick={() => setBitti(true)}>Kontrol et</button>
          </>
        )}
      </div>
    </div>
  );
}
