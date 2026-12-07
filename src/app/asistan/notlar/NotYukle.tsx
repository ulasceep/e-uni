"use client";

import { useRouter } from "next/navigation";
import Ikon from "@/components/Ikon";
import { useRef, useState } from "react";

type Mod = "pdf" | "resim" | "metin";
type Ders = { id: string; ad: string };

const MB = 1024 * 1024;
const MODLAR: [Mod, string, string][] = [
  ["pdf", "PDF", "Ders notu, slayt ya da kitap bölümü (en fazla 30 sayfa)"],
  ["resim", "Fotoğraf", "Defter ya da tahta fotoğrafları (en fazla 10 adet)"],
  ["metin", "Yazı", "Notunu yapıştır ya da yaz"],
];

/** Fotoğrafı en uzun kenarı 1600 px olacak şekilde küçültür (yükleme hızı ve maliyet için) */
async function resmiKucult(dosya: File): Promise<Blob> {
  const bmp = await createImageBitmap(dosya).catch(() => null);
  if (!bmp) return dosya;
  const oran = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * oran);
  c.height = Math.round(bmp.height * oran);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((r) => c.toBlob((b) => r(b ?? dosya), "image/jpeg", 0.85));
}

const boyutYaz = (b: number) => (b < MB ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / MB).toFixed(1)} MB`);

export default function NotYukle({ dersler, kalan }: { dersler: Ders[]; kalan: number }) {
  const router = useRouter();
  const [mod, setMod] = useState<Mod>("pdf");
  const [baslik, setBaslik] = useState("");
  const [dersId, setDersId] = useState("");
  const [dosyalar, setDosyalar] = useState<File[]>([]);
  const [metin, setMetin] = useState("");
  const [ilerleme, setIlerleme] = useState<{ yuzde: number; mesaj: string } | null>(null);
  const [hata, setHata] = useState("");
  const [surukle, setSurukle] = useState(false);
  const girdi = useRef<HTMLInputElement>(null);

  const dosyaEkle = (liste: FileList | File[]) => {
    setHata("");
    const yeni = [...liste];
    if (mod === "pdf") {
      const pdf = yeni.find((f) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf"));
      if (!pdf) return setHata("Lütfen bir PDF dosyası seç.");
      if (pdf.size > 15 * MB) return setHata("PDF en fazla 15 MB olabilir.");
      setDosyalar([pdf]);
    } else {
      const resimler = yeni.filter((f) => f.type.startsWith("image/"));
      if (!resimler.length) return setHata("Lütfen fotoğraf seç (JPG, PNG, WEBP).");
      setDosyalar((d) => {
        const hepsi = [...d, ...resimler];
        if (hepsi.length > 10) setHata("En fazla 10 fotoğraf yükleyebilirsin; ilk 10 tanesi alındı.");
        return hepsi.slice(0, 10);
      });
    }
  };

  const modDegistir = (m: Mod) => { setMod(m); setDosyalar([]); setHata(""); };
  const hazir = mod === "metin" ? metin.trim().length >= 100 : dosyalar.length > 0;

  async function gonder() {
    setHata("");
    setIlerleme({ yuzde: 0, mesaj: "Hazırlanıyor…" });
    try {
      // 1) Gönderilecek içerikleri hazırla
      let parcalar: { ad: string; tur: Mod; mime: string; veri: Blob }[];
      if (mod === "metin") parcalar = [{ ad: "not.txt", tur: "metin", mime: "text/plain", veri: new Blob([metin.trim()], { type: "text/plain" }) }];
      else if (mod === "pdf") parcalar = [{ ad: dosyalar[0].name, tur: "pdf", mime: "application/pdf", veri: dosyalar[0] }];
      else {
        parcalar = [];
        for (const [i, f] of dosyalar.entries()) {
          setIlerleme({ yuzde: Math.round((i / dosyalar.length) * 10), mesaj: `Fotoğraflar hazırlanıyor (${i + 1}/${dosyalar.length})…` });
          const b = await resmiKucult(f);
          parcalar.push({ ad: f.name, tur: "resim", mime: b.type || "image/jpeg", veri: b });
        }
      }

      // 2) Not kaydını aç
      const r = await fetch("/api/notlar", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ baslik, dersId: dersId || null, dosyalar: parcalar.map((p) => ({ ad: p.ad, tur: p.tur, mime: p.mime, boyut: p.veri.size })) }),
      });
      const j = await r.json().catch(() => ({ hata: "Sunucu yanıtı okunamadı." }));
      if (!r.ok) throw new Error(j.hata ?? "Not oluşturulamadı.");
      const { id, parcaBayt } = j as { id: string; parcaBayt: number };

      // 3) Dosyaları parça parça yükle
      const toplam = parcalar.reduce((t, p) => t + p.veri.size, 0);
      let giden = 0;
      for (const [d, p] of parcalar.entries()) {
        for (let s = 0, sira = 0; s < p.veri.size; s += parcaBayt, sira++) {
          const dilim = p.veri.slice(s, s + parcaBayt);
          let deneme = 0;
          for (;;) {
            const y = await fetch(`/api/notlar/${id}/parca?dosya=${d}&sira=${sira}`, { method: "PUT", headers: { "content-type": "application/octet-stream" }, body: dilim }).catch(() => null);
            if (y?.ok) break;
            if (++deneme >= 3) throw new Error((await y?.json().catch(() => null))?.hata ?? "Yükleme yarıda kesildi. İnternet bağlantını kontrol edip tekrar dene.");
            await new Promise((ok) => setTimeout(ok, 1000 * deneme));
          }
          giden += dilim.size;
          setIlerleme({ yuzde: 10 + Math.round((giden / toplam) * 85), mesaj: `Yükleniyor… ${boyutYaz(giden)} / ${boyutYaz(toplam)}` });
        }
      }

      // 4) İşlemeyi başlat
      setIlerleme({ yuzde: 98, mesaj: "Asistana gönderiliyor…" });
      const b = await fetch(`/api/notlar/${id}/isle`, { method: "POST" });
      if (!b.ok) throw new Error((await b.json().catch(() => null))?.hata ?? "İşlem başlatılamadı.");
      router.push(`/asistan/notlar/${id}`);
    } catch (e) {
      setHata(e instanceof Error ? e.message : "Bir sorun oluştu.");
      setIlerleme(null);
    }
  }

  const kilitli = Boolean(ilerleme);

  return (
    <div className="kart">
      <div role="tablist" aria-label="Not türü" className="grid grid-cols-3 gap-2 rounded-2xl bg-mavi-50 p-1">
        {MODLAR.map(([m, ad]) => (
          <button key={m} type="button" role="tab" aria-selected={mod === m} disabled={kilitli} onClick={() => modDegistir(m)}
            className={`whitespace-nowrap rounded-xl px-1 py-2 text-xs font-bold transition sm:px-2 sm:text-sm ${mod === m ? "bg-yuzey text-mavi-800 shadow-kart" : "text-slate-500 hover:text-mavi-700"}`}>
            {ad}
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-xs text-slate-500">{MODLAR.find((x) => x[0] === mod)![2]}</p>

      <div className="mt-4">
        {mod === "metin" ? (
          <>
            <label htmlFor="not-metni" className="sr-only">Not metni</label>
            <textarea id="not-metni" value={metin} onChange={(e) => setMetin(e.target.value.slice(0, 60000))} disabled={kilitli} rows={10}
              placeholder="Ders notunu buraya yapıştır… (en az 100 karakter)" className="giris-alani min-h-48 resize-y font-normal" />
            <p className="mt-1 text-right text-xs tabular-nums text-slate-400">{metin.length.toLocaleString("tr-TR")} / 60.000</p>
          </>
        ) : (
          <div
            onDragOver={(e) => { e.preventDefault(); setSurukle(true); }}
            onDragLeave={() => setSurukle(false)}
            onDrop={(e) => { e.preventDefault(); setSurukle(false); if (!kilitli) dosyaEkle(e.dataTransfer.files); }}
            className={`rounded-3xl border-2 border-dashed p-6 text-center transition ${surukle ? "border-mavi-400 bg-mavi-50" : "border-mavi-200"}`}
          >
            <input ref={girdi} type="file" className="hidden" multiple={mod === "resim"}
              accept={mod === "pdf" ? "application/pdf,.pdf" : "image/*"}
              onChange={(e) => { if (e.target.files) dosyaEkle(e.target.files); e.target.value = ""; }} />
            <Ikon ad={mod === "pdf" ? "belge" : "kamera"} boyut={32} className="mx-auto text-mavi-600" />
            <p className="mt-1 text-sm text-slate-600">Dosyayı buraya sürükle ya da</p>
            <button type="button" disabled={kilitli} onClick={() => girdi.current?.click()} className="btn-cerceve mt-2 px-4 py-1.5 text-sm">
              {mod === "pdf" ? "PDF seç" : dosyalar.length ? "Fotoğraf ekle" : "Fotoğraf seç / çek"}
            </button>
            {dosyalar.length > 0 && (
              <ul className="mt-4 space-y-1.5 text-left">
                {dosyalar.map((f, i) => (
                  <li key={`${f.name}-${i}`} className="flex items-center gap-2 rounded-xl bg-mavi-50 px-3 py-1.5 text-sm">
                    <span className="min-w-0 flex-1 truncate">{f.name}</span>
                    <span className="shrink-0 text-xs tabular-nums text-slate-500">{boyutYaz(f.size)}</span>
                    <button type="button" disabled={kilitli} aria-label={`${f.name} dosyasını kaldır`} onClick={() => setDosyalar((d) => d.filter((_, j) => j !== i))}
                      className="shrink-0 rounded-full px-2 text-slate-400 hover:bg-yuzey hover:text-pembe-koyu">✕</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="not-baslik" className="text-sm font-semibold">Başlık <span className="font-normal text-slate-400">(isteğe bağlı)</span></label>
          <input id="not-baslik" value={baslik} onChange={(e) => setBaslik(e.target.value.slice(0, 120))} disabled={kilitli} placeholder="ör. Türev kuralları" className="giris-alani mt-1" />
        </div>
        <div>
          <label htmlFor="not-ders" className="text-sm font-semibold">Ders <span className="font-normal text-slate-400">(isteğe bağlı)</span></label>
          <select id="not-ders" value={dersId} onChange={(e) => setDersId(e.target.value)} disabled={kilitli} className="giris-alani mt-1">
            <option value="">Ders seçme</option>
            {dersler.map((d) => <option key={d.id} value={d.id}>{d.ad}</option>)}
          </select>
        </div>
      </div>

      {hata && <p role="alert" className="mt-4 rounded-2xl bg-pembe px-4 py-2 text-sm text-pembe-koyu">{hata}</p>}

      {ilerleme ? (
        <div className="mt-5" aria-live="polite">
          <div className="h-3 overflow-hidden rounded-full bg-mavi-50">
            <div className="h-full rounded-full bg-mavi-500 transition-[width]" style={{ width: `${ilerleme.yuzde}%` }} />
          </div>
          <p className="mt-2 text-center text-sm text-slate-600">{ilerleme.mesaj}</p>
        </div>
      ) : (
        <button type="button" disabled={!hazir || kalan <= 0} onClick={gonder} className="btn-ana mt-5 w-full py-3">
          {kalan <= 0 ? "Bu ayki hakkın doldu" : "Özet, kart ve örnek vize hazırla"}
        </button>
      )}
    </div>
  );
}
