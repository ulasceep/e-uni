"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Mevcut = { metin: string; puan: number; durum: "bekliyor" | "onayli" | "reddedildi" } | null;

const DURUM: Record<NonNullable<Mevcut>["durum"], { yazi: string; renk: string }> = {
  bekliyor: { yazi: "Onay bekliyor", renk: "bg-limon text-limon-koyu" },
  onayli: { yazi: "Ana sayfada yayında", renk: "bg-nane text-nane-koyu" },
  reddedildi: { yazi: "Yayımlanmadı", renk: "bg-pembe text-pembe-koyu" },
};

/** Öğrenci panelinde: e-üni hakkında gerçek yorum bırakma (yayın izni + yönetici onayı ile ana sayfada görünür) */
export default function YorumFormu({ mevcut, ornekAd }: { mevcut: Mevcut; ornekAd: { kisa: string; ilk: string } }) {
  const router = useRouter();
  const [acik, setAcik] = useState(!mevcut);
  const [metin, setMetin] = useState(mevcut?.metin ?? "");
  const [puan, setPuan] = useState(mevcut?.puan ?? 0);
  const [adGosterimi, setAdGosterimi] = useState<"kisa" | "ilk">("kisa");
  const [izin, setIzin] = useState(false);
  const [durum, setDurum] = useState<{ tur: "hata" | "tamam"; metin: string } | null>(null);
  const [bekle, setBekle] = useState(false);

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    if (!puan) return setDurum({ tur: "hata", metin: "Bir puan seç." });
    setBekle(true); setDurum(null);
    const r = await fetch("/api/yorum", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ metin, puan, adGosterimi, yayinIzni: izin }) });
    const j = await r.json().catch(() => ({}));
    setBekle(false);
    if (!r.ok) return setDurum({ tur: "hata", metin: j.hata ?? "Gönderilemedi." });
    setDurum({ tur: "tamam", metin: "Teşekkürler! Yorumun onaydan sonra ana sayfada görünecek." });
    setAcik(false); router.refresh();
  }

  async function sil() {
    if (!confirm("Yorumun silinsin ve yayından kaldırılsın mı?")) return;
    await fetch("/api/yorum", { method: "DELETE" });
    setMetin(""); setPuan(0); setAcik(true); router.refresh();
  }

  return (
    <section className="kart mt-10" aria-labelledby="yorum-baslik">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="yorum-baslik" className="text-lg font-bold">e-üni hakkında ne düşünüyorsun?</h2>
          <p className="mt-1 text-sm text-slate-600">Yorumun, izin verirsen ve onaylanırsa ana sayfada adının baş harfleriyle görünür. Yorum metni değiştirilmez.</p>
        </div>
        {mevcut && <span className={`etiket ${DURUM[mevcut.durum].renk}`}>{DURUM[mevcut.durum].yazi}</span>}
      </div>

      {durum && <p role="status" className={`mt-4 rounded-2xl px-4 py-2.5 text-sm ${durum.tur === "hata" ? "bg-pembe text-pembe-koyu" : "bg-nane text-nane-koyu"}`}>{durum.metin}</p>}

      {!acik && mevcut ? (
        <div className="mt-4">
          <p className="text-amber-500" aria-label={`${mevcut.puan} / 5 puan`}>{"★".repeat(mevcut.puan)}<span className="text-slate-300">{"★".repeat(5 - mevcut.puan)}</span></p>
          <p className="mt-1 text-slate-700">“{mevcut.metin}”</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="btn-cerceve py-1.5 text-sm" onClick={() => setAcik(true)}>Düzenle</button>
            <button type="button" className="btn-cerceve py-1.5 text-sm" onClick={sil}>Sil</button>
          </div>
        </div>
      ) : (
        <form onSubmit={gonder} className="mt-4 space-y-4">
          <fieldset>
            <legend className="text-sm font-bold">Puanın</legend>
            <div className="mt-1 flex gap-1" role="radiogroup" aria-label="Puan">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={puan === n} aria-label={`${n} yıldız`}
                  onClick={() => setPuan(n)}
                  className={`grid h-11 w-11 place-items-center rounded-xl text-2xl transition ${n <= puan ? "text-amber-500" : "text-slate-300 hover:text-amber-300"}`}>★</button>
              ))}
            </div>
          </fieldset>
          <label className="block text-sm font-bold">
            Yorumun
            <textarea value={metin} onChange={(e) => setMetin(e.target.value)} required minLength={20} maxLength={400} rows={3}
              placeholder="Örn. hangi derste, nasıl işine yaradı?" className="giris-alani mt-1 resize-y" />
            <span className="mt-1 block text-right text-xs font-normal text-slate-500">{metin.trim().length}/400</span>
          </label>
          <fieldset>
            <legend className="text-sm font-bold">Adın nasıl görünsün?</legend>
            <div className="mt-1 flex flex-wrap gap-4 text-sm">
              <label className="flex items-center gap-2"><input type="radio" name="ad" checked={adGosterimi === "kisa"} onChange={() => setAdGosterimi("kisa")} className="h-4 w-4 accent-mavi-600" />{ornekAd.kisa}</label>
              <label className="flex items-center gap-2"><input type="radio" name="ad" checked={adGosterimi === "ilk"} onChange={() => setAdGosterimi("ilk")} className="h-4 w-4 accent-mavi-600" />{ornekAd.ilk}</label>
            </div>
          </fieldset>
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" checked={izin} onChange={(e) => setIzin(e.target.checked)} required className="mt-0.5 h-4 w-4 shrink-0 accent-mavi-600" />
            <span>Yorumumun; puanım, seçtiğim ad, üniversitem ve bölümümle birlikte e-üni ana sayfasında yayımlanmasına izin veriyorum. İznimi istediğim zaman yorumu silerek geri alabilirim.</span>
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="submit" disabled={bekle} className="btn-ana">{bekle ? "Gönderiliyor…" : mevcut ? "Güncelle" : "Yorumu gönder"}</button>
            {mevcut && <button type="button" className="btn-cerceve" onClick={() => setAcik(false)}>Vazgeç</button>}
          </div>
        </form>
      )}
    </section>
  );
}
