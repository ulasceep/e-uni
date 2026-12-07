"use client";

import { useRouter } from "next/navigation";
import Ikon from "@/components/Ikon";
import { useState } from "react";
import AramaliSecim from "@/components/AramaliSecim";
import GorselYukleyici from "./GorselYukleyici";

async function islem(govde: unknown): Promise<{ ok: boolean; j: Record<string, unknown> & { hata?: string } }> {
  const r = await fetch("/api/kampus", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(govde) }).catch(() => null);
  const j = (await r?.json().catch(() => null)) ?? { hata: "Bağlantı sorunu, tekrar dene." };
  return { ok: Boolean(r?.ok), j };
}

/** Ders kanalı seçimi: seçince adres değişir (filtreler korunur) */
export function DersSecici({ kanallar, secili, parametreler }: { kanallar: { id: string; ad: string; etiket?: string }[]; secili: string; parametreler: string }) {
  const router = useRouter();
  const secenekler = [{ deger: "tumu", ad: "Tüm dersler", etiket: "hepsi" }, ...kanallar.map((k) => ({ deger: k.id, ad: k.ad, etiket: k.etiket }))];
  return (
    <AramaliSecim
      etiket="Ders"
      secenekler={secenekler}
      deger={secili}
      yerTutucu="Ders ara…"
      degistir={(d) => {
        if (!d) return;
        const p = new URLSearchParams(parametreler);
        if (d === "tumu") p.delete("ders"); else p.set("ders", d);
        p.delete("sayfa");
        router.push(`/kampus${p.size ? `?${p}` : ""}`);
      }}
    />
  );
}

const PUAN_ADI = ["", "Hiç faydalı değil", "Az faydalı", "Fena değil", "Faydalı", "Çok faydalı"];

/** 5 yıldızlı puanlama: üzerine gelince önizler, tıklayınca puan verir (sonradan değiştirilebilir) */
export function YildizPuani({ hedefId, ortalama, sayi, benim, kendi, kucuk = false }: {
  hedefId: string; ortalama: number | null; sayi: number; benim: number | null; kendi: boolean; kucuk?: boolean;
}) {
  const [durum, setDurum] = useState({ ortalama, sayi, benim });
  const [uzerinde, setUzerinde] = useState(0);
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState("");
  const gosterilen = uzerinde || durum.benim || 0;
  const boyut = kucuk ? "text-lg" : "text-2xl";
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      {kendi ? (
        <span className={`${boyut} leading-none tracking-tight`} aria-hidden>
          {[1, 2, 3, 4, 5].map((n) => <span key={n} className={n <= Math.round(durum.ortalama ?? 0) ? "text-amber-400" : "text-mavi-200"}>★</span>)}
        </span>
      ) : (
        <span role="radiogroup" aria-label="Puan ver" className="flex" onMouseLeave={() => setUzerinde(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={durum.benim === n} aria-label={`${n} yıldız: ${PUAN_ADI[n]}`} title={PUAN_ADI[n]} disabled={bekle}
              onMouseEnter={() => setUzerinde(n)} onFocus={() => setUzerinde(n)} onBlur={() => setUzerinde(0)}
              onClick={async () => {
                setBekle(true); setHata("");
                const { ok, j } = await islem({ islem: "puan", hedefId, puan: n });
                if (ok) setDurum({ ortalama: j.ortalama as number | null, sayi: Number(j.sayi), benim: j.benim as number | null });
                else setHata(j.hata ?? "Puan verilemedi.");
                setBekle(false);
              }}
              className={`${boyut} px-0.5 leading-none transition focus:outline-none ${n <= gosterilen ? "text-amber-400" : "text-mavi-200"}`}>
              ★
            </button>
          ))}
        </span>
      )}
      <span className="text-sm text-slate-500">
        {durum.sayi ? <><b className="tabular-nums text-slate-700">{durum.ortalama?.toLocaleString("tr-TR", { minimumFractionDigits: 1 })}</b> · {durum.sayi} puan</> : "Henüz puan yok"}
        {!kendi && (uzerinde ? <span className="ml-2 font-semibold text-amber-600">{PUAN_ADI[uzerinde]}</span> : durum.benim ? <span className="ml-2 text-xs">(sen: {durum.benim}★)</span> : null)}
      </span>
      {hata && <span role="alert" className="w-full text-xs text-pembe-koyu">{hata}</span>}
    </div>
  );
}

const NEDENLER: [string, string][] = [["hakaret", "Hakaret / kaba dil"], ["spam", "Reklam / spam"], ["kopya", "Sınav sırasında kopya"], ["telif", "Telifli materyal"], ["kisisel", "Kişisel bilgi paylaşımı"], ["diger", "Diğer"]];

export function SikayetDugmesi({ hedefId }: { hedefId: string }) {
  const [acik, setAcik] = useState(false);
  const [mesaj, setMesaj] = useState("");
  if (mesaj) return <span className="text-xs font-semibold text-slate-500">{mesaj}</span>;
  return (
    <span className="relative">
      <button type="button" onClick={() => setAcik((a) => !a)} className="rounded-full px-2.5 py-1.5 text-xs font-semibold text-slate-400 transition hover:bg-pembe hover:text-pembe-koyu"><Ikon ad="bayrak" boyut={14} className="mr-1 align-[-2px]" />Şikayet et</button>
      {acik && (
        <span className="absolute right-0 z-20 mt-1 block w-56 rounded-2xl border border-mavi-100 bg-yuzey p-1.5 shadow-kabarik">
          {NEDENLER.map(([k, ad]) => (
            <button key={k} type="button" className="block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-mavi-50"
              onClick={async () => {
                const { ok, j } = await islem({ islem: "sikayet", hedefId, neden: k });
                setAcik(false);
                setMesaj(ok ? "✓ Şikayetin alındı, teşekkürler." : j.hata ?? "Gönderilemedi.");
              }}>{ad}</button>
          ))}
        </span>
      )}
    </span>
  );
}

export function SilDugmesi({ hedefId, sonra }: { hedefId: string; sonra?: string }) {
  const router = useRouter();
  const [bekle, setBekle] = useState(false);
  return (
    <button type="button" disabled={bekle} className="rounded-full px-2.5 py-1.5 text-xs font-semibold text-slate-400 transition hover:bg-pembe hover:text-pembe-koyu"
      onClick={async () => {
        if (!confirm("Silinsin mi? Bu işlem geri alınamaz.")) return;
        setBekle(true);
        const { ok, j } = await islem({ islem: "sil", hedefId });
        if (!ok) { alert(j.hata ?? "Silinemedi."); setBekle(false); return; }
        if (sonra) router.push(sonra);
        router.refresh();
      }}>{bekle ? "…" : <><Ikon ad="cop" boyut={14} className="mr-1 align-[-2px]" />Sil</>}</button>
  );
}

export function EnIyiDugmesi({ cevapId, secili }: { cevapId: string; secili: boolean }) {
  const router = useRouter();
  const [bekle, setBekle] = useState(false);
  return (
    <button type="button" disabled={bekle}
      onClick={async () => { setBekle(true); await islem({ islem: "enIyi", cevapId }); router.refresh(); setBekle(false); }}
      className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${secili ? "bg-nane text-nane-koyu" : "border-2 border-nane text-nane-koyu hover:bg-nane"}`}>
      {secili ? "✓ En iyi cevap (kaldır)" : "✓ En iyi cevap seç"}
    </button>
  );
}

export function CevapFormu({ gonderiId }: { gonderiId: string }) {
  const router = useRouter();
  const [metin, setMetin] = useState("");
  const [gorseller, setGorseller] = useState<string[]>([]);
  const [anahtar, setAnahtar] = useState(0);
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState("");
  return (
    <form className="kart" onSubmit={async (e) => {
      e.preventDefault();
      setBekle(true); setHata("");
      const { ok, j } = await islem({ islem: "cevap", gonderiId, metin, gorseller });
      if (ok) { setMetin(""); setGorseller([]); setAnahtar((k) => k + 1); router.refresh(); } else setHata(j.hata ?? "Gönderilemedi.");
      setBekle(false);
    }}>
      <label htmlFor="cevap" className="font-bold">Cevap yaz</label>
      <textarea id="cevap" value={metin} onChange={(e) => setMetin(e.target.value.slice(0, 3000))} rows={4} required minLength={2}
        placeholder="Açıklayıcı ve saygılı bir cevap yaz. Çözüm adımlarını göstermek herkese yardımcı olur." className="giris-alani mt-2 resize-y" />
      <div className="mt-3"><GorselYukleyici key={anahtar} sinir={2} degisti={setGorseller} /></div>
      {hata && <p role="alert" className="mt-2 text-sm text-pembe-koyu">{hata}</p>}
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-xs tabular-nums text-slate-400">{metin.length} / 3000</span>
        <button disabled={bekle || metin.trim().length < 2} className="btn-ana py-2 text-sm">{bekle ? "Gönderiliyor…" : "Cevabı gönder"}</button>
      </div>
    </form>
  );
}
