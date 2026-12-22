"use client";

import { useRef, useState } from "react";
import Ikon from "@/components/Ikon";
import type { CozumSonucu } from "@/lib/ai";
import { kucult } from "@/lib/gorselKucult";

const DURUM = {
  dogru: { ad: "Doğru", sinif: "bg-nane text-nane-koyu" },
  hatali: { ad: "Hatalı", sinif: "bg-pembe text-pembe-koyu" },
  belirsiz: { ad: "Okunamadı", sinif: "bg-limon text-limon-koyu" },
} as const;

/** Kâğıttaki çözümün fotoğrafını kontrol ettirir. Okunan metin gösterilir ki yanlış okuma öğrenciyi yanıltmasın. */
export default function CozumKontrolu({ soruId }: { soruId: string }) {
  const [sonuc, setSonuc] = useState<(CozumSonucu & { id: string | null }) | null>(null);
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState("");
  const [geri, setGeri] = useState<boolean | null>(null);
  const girdi = useRef<HTMLInputElement>(null);

  async function gonder(dosya: File) {
    setHata(""); setBekle(true); setGeri(null);
    const form = new FormData();
    form.append("soruId", soruId);
    form.append("dosya", await kucult(dosya), "cozum.jpg");
    const r = await fetch("/api/cozum", { method: "POST", body: form }).catch(() => null);
    const j = await r?.json().catch(() => null);
    setBekle(false);
    if (!r?.ok) return setHata(j?.hata ?? "Çözüm kontrol edilemedi, tekrar dene.");
    setSonuc(j);
  }
  async function okuma(dogru: boolean) {
    setGeri(dogru);
    await fetch("/api/cozum", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: sonuc?.id, dogru }) }).catch(() => null);
  }
  const ilkHata = sonuc?.satirlar.findIndex((s) => s.durum === "hatali") ?? -1;

  return (
    <div className="mt-3">
      <button type="button" disabled={bekle} onClick={() => girdi.current?.click()} className="btn-cerceve px-4 py-1.5 text-sm">
        <Ikon ad="kamera" boyut={16} className="mr-1.5" />{bekle ? "Çözümün okunuyor…" : sonuc ? "Başka fotoğraf gönder" : "Kâğıttaki çözümünü kontrol ettir"}
      </button>
      <input ref={girdi} type="file" accept="image/*" aria-label="Çözüm fotoğrafı" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) gonder(f); e.target.value = ""; }} />
      {!sonuc && <p className="mt-1 text-xs text-slate-500">Fotoğraf yapay zekâ ile okunur, saklanmaz. Adın ve numaran görünmesin.</p>}
      {hata && <p role="alert" className="mt-2 text-sm text-pembe-koyu">{hata}</p>}
      {sonuc && (
        <div role="status" className="mt-3 rounded-2xl border border-mavi-100 p-4 text-sm">
          <p className="font-bold">{ilkHata >= 0 ? `İlk hata ${ilkHata + 1}. satırda` : sonuc.satirlar.some((s) => s.durum === "belirsiz") ? "Bazı satırlar okunamadı" : "Hatalı satır bulunmadı"}</p>
          <p className="mt-1 text-slate-600">{sonuc.sonuc}</p>
          <ol className="mt-3 space-y-2">
            {sonuc.satirlar.map((s, i) => (
              <li key={i} className={`rounded-xl px-3 py-2 ${i === ilkHata ? "bg-pembe/50" : "bg-mavi-50"}`}>
                <span className="flex items-start gap-2">
                  <span className="tabular-nums text-slate-500">{i + 1}.</span>
                  <span className="min-w-0 flex-1 break-words font-semibold text-slate-800">{s.metin}</span>
                  <span className={`etiket shrink-0 ${DURUM[s.durum].sinif}`}>{DURUM[s.durum].ad}</span>
                </span>
                {s.aciklama && <span className="mt-1 block text-slate-700">{s.aciklama}</span>}
              </li>
            ))}
          </ol>
          {sonuc.ipucu && <p className="mt-3 text-slate-700"><b className="font-semibold text-mavi-900">İpucu:</b> {sonuc.ipucu}</p>}
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-mavi-100 pt-3 text-xs text-slate-600">
            {geri === null && sonuc.id ? (
              <>Yazını doğru okudu mu?
                <button type="button" onClick={() => okuma(true)} className="btn-cerceve px-3 py-1 text-xs">Evet</button>
                <button type="button" onClick={() => okuma(false)} className="btn-cerceve px-3 py-1 text-xs">Hayır</button></>
            ) : geri === false ? "Yanlış okunan satırların değerlendirmesini dikkate alma; daha net bir fotoğrafla yeniden deneyebilirsin."
              : "Yapay zekâ yanılabilir; örnek cevapla da karşılaştır."}
          </div>
        </div>
      )}
    </div>
  );
}
