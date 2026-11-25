"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import AramaliSecim from "@/components/AramaliSecim";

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

export function OyDugmesi({ hedefId, oy, oyVerdim, kendi }: { hedefId: string; oy: number; oyVerdim: boolean; kendi: boolean }) {
  const [durum, setDurum] = useState({ oy, oyVerdim });
  const [bekle, setBekle] = useState(false);
  return (
    <button type="button" disabled={kendi || bekle} title={kendi ? "Kendi paylaşımına oy veremezsin" : "Faydalı buldum"}
      aria-pressed={durum.oyVerdim}
      onClick={async () => {
        setBekle(true);
        const { ok, j } = await islem({ islem: "oy", hedefId });
        if (ok) setDurum({ oy: Number(j.oy), oyVerdim: Boolean(j.oyVerdim) });
        setBekle(false);
      }}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold transition disabled:cursor-default ${durum.oyVerdim ? "bg-nane text-nane-koyu" : "bg-mavi-50 text-slate-600 enabled:hover:bg-nane enabled:hover:text-nane-koyu"}`}>
      👍 <span className="tabular-nums">{durum.oy}</span> <span className="hidden sm:inline">Faydalı</span>
    </button>
  );
}

const NEDENLER: [string, string][] = [["hakaret", "Hakaret / kaba dil"], ["spam", "Reklam / spam"], ["kopya", "Sınav sırasında kopya"], ["telif", "Telifli materyal"], ["kisisel", "Kişisel bilgi paylaşımı"], ["diger", "Diğer"]];

export function SikayetDugmesi({ hedefId }: { hedefId: string }) {
  const [acik, setAcik] = useState(false);
  const [mesaj, setMesaj] = useState("");
  if (mesaj) return <span className="text-xs font-semibold text-slate-500">{mesaj}</span>;
  return (
    <span className="relative">
      <button type="button" onClick={() => setAcik((a) => !a)} className="rounded-full px-2.5 py-1.5 text-xs font-semibold text-slate-400 transition hover:bg-pembe hover:text-pembe-koyu">⚑ Şikayet et</button>
      {acik && (
        <span className="absolute right-0 z-20 mt-1 block w-56 rounded-2xl border border-mavi-100 bg-white p-1.5 shadow-kabarik">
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
      }}>{bekle ? "…" : "🗑 Sil"}</button>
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
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState("");
  return (
    <form className="kart" onSubmit={async (e) => {
      e.preventDefault();
      setBekle(true); setHata("");
      const { ok, j } = await islem({ islem: "cevap", gonderiId, metin });
      if (ok) { setMetin(""); router.refresh(); } else setHata(j.hata ?? "Gönderilemedi.");
      setBekle(false);
    }}>
      <label htmlFor="cevap" className="font-bold">Cevap yaz</label>
      <textarea id="cevap" value={metin} onChange={(e) => setMetin(e.target.value.slice(0, 3000))} rows={4} required minLength={2}
        placeholder="Açıklayıcı ve saygılı bir cevap yaz. Çözüm adımlarını göstermek herkese yardımcı olur." className="giris-alani mt-2 resize-y" />
      {hata && <p role="alert" className="mt-2 text-sm text-pembe-koyu">{hata}</p>}
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-xs tabular-nums text-slate-400">{metin.length} / 3000</span>
        <button disabled={bekle || metin.trim().length < 2} className="btn-ana py-2 text-sm">{bekle ? "Gönderiliyor…" : "Cevabı gönder"}</button>
      </div>
    </form>
  );
}
