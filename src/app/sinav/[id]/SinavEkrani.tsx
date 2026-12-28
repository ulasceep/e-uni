"use client";

import Zengin from "@/components/Formul";
import { useRouter } from "next/navigation";
import Ikon from "@/components/Ikon";
import { useCallback, useEffect, useRef, useState } from "react";
import type { AcikSoru, Cevap } from "@/lib/tipler";
import SoruMetni from "@/components/SoruMetni";

const TIP_AD = { coktan: "Çoktan seçmeli", dy: "Doğru / Yanlış", klasik: "Klasik" } as const;

function sureYaz(ms: number) {
  const t = Math.max(0, Math.floor(ms / 1000));
  const s = Math.floor(t / 3600), d = Math.floor((t % 3600) / 60), sn = t % 60;
  return `${s ? `${s}:` : ""}${String(d).padStart(2, "0")}:${String(sn).padStart(2, "0")}`;
}

export default function SinavEkrani({ sinavId, dersAdi, bitis, sunucuZamani, sorular, not }: {
  sinavId: string; dersAdi: string; bitis: string; sunucuZamani: string; sorular: AcikSoru[]; not?: string;
}) {
  const router = useRouter();
  const depoAnahtari = `eu-sinav-${sinavId}`;
  const [cevaplar, setCevaplar] = useState<Record<string, Cevap>>({});
  const [aktif, setAktif] = useState(0);
  const [kalan, setKalan] = useState<number | null>(null);
  const [onay, setOnay] = useState(false);
  const [gonderiliyor, setGonderiliyor] = useState(false);
  const [hata, setHata] = useState("");
  const gonderildi = useRef(false);
  const kayma = useRef(0);
  // Kayıt durumu: cevaplar hem cihazda hem sunucuda saklanır (sayfa kapanırsa ya da başka cihazdan açılırsa kaldığı yerden devam)
  const [kayit, setKayit] = useState<"bos" | "kaydediliyor" | "kaydedildi" | "cihazda">("bos");
  const hazir = useRef(false);
  const kirli = useRef(false);
  const sonCevaplar = useRef(cevaplar);
  sonCevaplar.current = cevaplar;
  const taslakAdresi = `/api/sinav/${sinavId}/taslak`;

  // Açılışta cihazdaki ve sunucudaki taslaktan hangisi yeniyse o yüklenir
  useEffect(() => {
    kayma.current = new Date(sunucuZamani).getTime() - Date.now();
    let yerel: { t: number; c: Record<string, Cevap> } | null = null;
    try {
      const k = localStorage.getItem(depoAnahtari);
      if (k) {
        const v = JSON.parse(k);
        yerel = v && typeof v === "object" && "c" in v ? v : { t: 0, c: v };
      }
    } catch {}
    if (yerel) setCevaplar(yerel.c);
    let iptal = false;
    fetch(taslakAdresi, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { cevaplar: Record<string, Cevap> | null; guncelleme: string | null } | null) => {
        if (iptal) return;
        if (j?.cevaplar && j.guncelleme && new Date(j.guncelleme).getTime() > (yerel?.t ?? 0)) {
          setCevaplar(j.cevaplar);
          setKayit("kaydedildi");
        } else if (yerel && Object.keys(yerel.c).length) kirli.current = true; // cihazdaki daha yeni: sunucuya gönderilsin
      })
      .catch(() => undefined)
      .finally(() => { if (!iptal) hazir.current = true; });
    return () => { iptal = true; };
  }, [depoAnahtari, sunucuZamani, taslakAdresi]);

  const sunucuyaKaydet = useCallback(async () => {
    if (!kirli.current || gonderildi.current) return;
    kirli.current = false;
    setKayit("kaydediliyor");
    try {
      const r = await fetch(taslakAdresi, { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ cevaplar: sonCevaplar.current }) });
      if (!r.ok) throw new Error();
      setKayit("kaydedildi");
    } catch {
      kirli.current = true;
      setKayit("cihazda");
    }
  }, [taslakAdresi]);

  // Her değişiklik hemen cihaza, birkaç saniye içinde sunucuya yazılır
  useEffect(() => {
    if (!hazir.current) return;
    try { localStorage.setItem(depoAnahtari, JSON.stringify({ t: Date.now(), c: cevaplar })); } catch {}
    kirli.current = true;
    const z = setTimeout(sunucuyaKaydet, 2500);
    return () => clearTimeout(z);
  }, [cevaplar, depoAnahtari, sunucuyaKaydet]);

  // Bağlantı gelince ya da 20 saniyede bir bekleyen kayıt yeniden denenir; sayfa kapanırken son hâl gönderilir
  useEffect(() => {
    const z = setInterval(sunucuyaKaydet, 20_000);
    const cevrimici = () => sunucuyaKaydet();
    const kapanis = () => {
      if (!kirli.current || gonderildi.current) return;
      try {
        navigator.sendBeacon(taslakAdresi, new Blob([JSON.stringify({ cevaplar: sonCevaplar.current })], { type: "application/json" }));
        kirli.current = false;
      } catch {}
    };
    const gorunurluk = () => { if (document.visibilityState === "hidden") kapanis(); };
    window.addEventListener("online", cevrimici);
    window.addEventListener("pagehide", kapanis);
    document.addEventListener("visibilitychange", gorunurluk);
    return () => {
      clearInterval(z);
      window.removeEventListener("online", cevrimici);
      window.removeEventListener("pagehide", kapanis);
      document.removeEventListener("visibilitychange", gorunurluk);
    };
  }, [sunucuyaKaydet, taslakAdresi]);

  const teslimEt = useCallback(async () => {
    if (gonderildi.current) return;
    gonderildi.current = true;
    setGonderiliyor(true);
    setHata("");
    try {
      const r = await fetch(`/api/sinav/${sinavId}/bitir`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ cevaplar: Object.values(cevaplar) }),
      });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).hata ?? "Teslim edilemedi.");
      try { localStorage.removeItem(depoAnahtari); } catch {}
      router.replace(`/sinav/${sinavId}/sonuc`);
    } catch (e) {
      gonderildi.current = false;
      setGonderiliyor(false);
      setHata(e instanceof TypeError ? "İnternet bağlantın yok; cevapların bu cihazda duruyor. Bağlanınca tekrar dene." : `${(e as Error).message} Tekrar dene.`);
    }
  }, [cevaplar, depoAnahtari, router, sinavId]);

  // Geri sayım; süre bitince otomatik teslim
  const teslimRef = useRef(teslimEt);
  teslimRef.current = teslimEt;
  useEffect(() => {
    const hedef = new Date(bitis).getTime();
    const tik = () => {
      const k = hedef - (Date.now() + kayma.current);
      setKalan(k);
      if (k <= 0 && hazir.current) teslimRef.current(); // kayıtlı cevaplar yüklenmeden teslim edilmez
    };
    tik();
    const z = setInterval(tik, 1000);
    return () => clearInterval(z);
  }, [bitis]);

  // Sayfadan yanlışlıkla çıkmayı engelle
  useEffect(() => {
    const uyar = (e: BeforeUnloadEvent) => { if (!gonderildi.current) e.preventDefault(); };
    window.addEventListener("beforeunload", uyar);
    return () => window.removeEventListener("beforeunload", uyar);
  }, []);

  const soru = sorular[aktif];
  const cevaplandi = (s: AcikSoru) => {
    const c = cevaplar[s.id];
    return s.tip === "klasik" ? Boolean(c?.metin?.trim()) : c?.secim !== undefined;
  };
  const bosSayisi = sorular.filter((s) => !cevaplandi(s)).length;
  const az = kalan !== null && kalan < 5 * 60_000;

  if (!soru) return <div className="kapsayici py-16 text-center">Bu sınavda soru yok.</div>;

  return (
    <div className="kapsayici py-8">
      <div className="sticky top-16 z-30 -mx-4 mb-6 flex items-center justify-between gap-4 border-b border-mavi-100 bg-mavi-50/90 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-2xl sm:border">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{dersAdi}</p>
          <p className="text-xs text-slate-500">
            {sorular.length - bosSayisi}/{sorular.length} cevaplandı
            {kayit !== "bos" && (
              <span aria-live="polite" className={kayit === "cihazda" ? "text-limon-koyu" : ""}>
                {" · "}{kayit === "kaydediliyor" ? "Kaydediliyor…" : kayit === "kaydedildi" ? "Kaydedildi" : "Bu cihazda saklandı, bağlantı gelince kaydedilecek"}
              </span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span aria-live="off" className={`etiket text-sm tabular-nums ${az ? "bg-pembe text-pembe-koyu" : "border border-mavi-100 bg-yuzey text-mavi-700"}`}>
            <Ikon ad="saat" boyut={14} />{kalan === null ? "--:--" : sureYaz(kalan)}
          </span>
          <button onClick={() => setOnay(true)} disabled={gonderiliyor} className="btn-ana px-4 py-2 text-sm">Bitir</button>
        </div>
      </div>

      {not && <p className="mb-4 rounded-2xl bg-limon px-4 py-2.5 text-sm text-limon-koyu">{not}</p>}
      {hata && <p role="alert" className="mb-4 rounded-2xl bg-pembe px-4 py-2.5 text-sm text-pembe-koyu">{hata}</p>}

      <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
        <section className="kart min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="etiket bg-mavi-100 text-mavi-700">Soru {aktif + 1} / {sorular.length}</span>
            <span className="etiket bg-mavi-50 text-slate-600">{TIP_AD[soru.tip]}</span>
            <span className={`etiket ${soru.hafta <= 7 ? "bg-mavi-100 text-mavi-700" : "bg-seftali text-seftali-koyu"}`}>{soru.hafta}. hafta</span>
          </div>
          <SoruMetni metin={soru.metin} className="mt-4 text-lg font-semibold leading-relaxed" />

          {soru.tip === "klasik" ? (
            <textarea
              value={cevaplar[soru.id]?.metin ?? ""}
              onChange={(e) => setCevaplar((c) => ({ ...c, [soru.id]: { soruId: soru.id, metin: e.target.value } }))}
              maxLength={5000}
              rows={9}
              placeholder="Cevabını buraya yaz…"
              className="giris-alani mt-5"
            />
          ) : (
            <div role="radiogroup" className={`mt-5 grid gap-2 ${soru.tip === "dy" ? "sm:grid-cols-2" : ""}`}>
              {soru.siklar.map((sik, i) => {
                const secili = cevaplar[soru.id]?.secim === i;
                return (
                  <button
                    key={i}
                    role="radio"
                    aria-checked={secili}
                    onClick={() => setCevaplar((c) => ({ ...c, [soru.id]: { soruId: soru.id, secim: i } }))}
                    className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition ${secili ? "border-mavi-400 bg-mavi-100" : "border-mavi-100 hover:border-mavi-200 hover:bg-mavi-50"}`}
                  >
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${secili ? "bg-dugme text-white" : "bg-mavi-50 text-mavi-700"}`}>
                      {soru.tip === "dy" ? (i === 0 ? "D" : "Y") : String.fromCharCode(65 + i)}
                    </span>
                    <span className="whitespace-pre-line"><Zengin metin={sik} /></span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="mt-6 flex justify-between gap-2">
            <button onClick={() => setAktif((a) => Math.max(0, a - 1))} disabled={aktif === 0} className="btn-cerceve">← Önceki</button>
            {aktif < sorular.length - 1 ? (
              <button onClick={() => setAktif((a) => a + 1)} className="btn-ana">Sonraki →</button>
            ) : (
              <button onClick={() => setOnay(true)} className="btn-ana">Sınavı bitir</button>
            )}
          </div>
        </section>

        <aside className="kart lg:sticky lg:top-40 lg:self-start">
          <p className="text-sm font-bold">Sorular</p>
          <div className="mt-3 grid grid-cols-6 gap-2 lg:grid-cols-5">
            {sorular.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setAktif(i)}
                aria-label={`Soru ${i + 1}${cevaplandi(s) ? ", cevaplandı" : ""}`}
                className={`grid aspect-square place-items-center rounded-xl text-sm font-bold transition ${i === aktif ? "ring-2 ring-mavi-400 ring-offset-2" : ""} ${cevaplandi(s) ? "bg-dugme text-white" : "bg-mavi-50 text-mavi-700 hover:bg-mavi-100"}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <p className="mt-4 flex items-center gap-2 text-xs text-slate-500"><span className="h-3 w-3 rounded bg-mavi-500" /> Cevaplandı <span className="ml-2 h-3 w-3 rounded bg-mavi-50 ring-1 ring-mavi-100" /> Boş</p>
        </aside>
      </div>

      {(onay || gonderiliyor) && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#0a111f]/40 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="onay-baslik">
          <div className="kart w-full max-w-sm text-center">
            {gonderiliyor ? (
              <>
                <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-mavi-100 border-t-mavi-500" />
                <p id="onay-baslik" className="baslik mt-4 text-lg">Değerlendiriliyor…</p>
                <p className="mt-1 text-sm text-slate-600">Klasik cevaplar varsa AI puanlıyor.</p>
              </>
            ) : (
              <>
                <p id="onay-baslik" className="baslik text-xl">Sınavı bitir?</p>
                <p className="mt-2 text-slate-600">
                  {bosSayisi > 0 ? <><b className="text-pembe-koyu">{bosSayisi} soru</b> boş. Teslim ettikten sonra değiştiremezsin.</> : "Tüm soruları cevapladın."}
                </p>
                <div className="mt-5 flex justify-center gap-2">
                  <button onClick={() => setOnay(false)} className="btn-cerceve">Devam et</button>
                  <button onClick={() => { setOnay(false); teslimEt(); }} className="btn-ana">Teslim et</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
