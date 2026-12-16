"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Uyari } from "@/components/FormKutusu";

export type HocaDersi = {
  id: string; baslik: string; dersAdi: string; tarih: string; sureDk: number; kapasite: number; katilimci: number;
  baglanti: string; durum: "yayinda" | "iptal"; asama: "yaklasan" | "suruyor" | "bitti"; pay: string;
};
const BOS = { dersId: "", baslik: "", aciklama: "", tarih: "", sureDk: "60", kapasite: "30", baglanti: "" };

export default function HocaPaneli({ dersler, liste }: { dersler: { id: string; ad: string }[]; liste: HocaDersi[] }) {
  const router = useRouter();
  const [f, setF] = useState(BOS);
  const [hata, setHata] = useState("");
  const [mesaj, setMesaj] = useState("");
  const [bekle, setBekle] = useState(false);
  const [duzenlenen, setDuzenlenen] = useState<{ id: string; baglanti: string } | null>(null);
  const alan = (k: keyof typeof BOS) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  async function istek(yontem: "POST" | "PATCH", govde: object) {
    const r = await fetch("/api/hoca/ders", { method: yontem, headers: { "content-type": "application/json" }, body: JSON.stringify(govde) }).catch(() => null);
    const j = await r?.json().catch(() => null);
    return r?.ok ? null : (j?.hata ?? "İşlem yapılamadı.");
  }

  async function olustur(e: React.FormEvent) {
    e.preventDefault();
    setHata(""); setMesaj("");
    // Saat Türkiye saatiyle girilir (hoca yurt dışında olsa da), Türkiye'de yaz saati yok: +03:00
    const bas = new Date(`${f.tarih}:00+03:00`);
    if (Number.isNaN(bas.getTime())) return setHata("Tarih ve saati seç.");
    setBekle(true);
    const h = await istek("POST", { ...f, baslangic: bas.toISOString(), sureDk: Number(f.sureDk), kapasite: Number(f.kapasite) });
    setBekle(false);
    if (h) return setHata(h);
    setF(BOS);
    setMesaj("Ders yayında. Bölümündeki öğrenciler Canlı dersler sayfasında görüyor.");
    router.refresh();
  }

  async function baglantiKaydet(e: React.FormEvent) {
    e.preventDefault();
    if (!duzenlenen) return;
    const h = await istek("PATCH", duzenlenen);
    if (h) return alert(h);
    setDuzenlenen(null);
    router.refresh();
  }

  async function iptal(d: HocaDersi) {
    const uyari = d.katilimci > 0 ? `Bu derse ${d.katilimci} öğrenci kayıtlı; ücretleri iade edilecek. ` : "";
    if (!confirm(`${uyari}“${d.baslik}” dersini iptal etmek istiyor musun?`)) return;
    const h = await istek("PATCH", { id: d.id, iptal: true });
    if (h) return alert(h);
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <form onSubmit={olustur} className="kart space-y-4">
        <h2 className="text-lg font-bold">Yeni canlı ders</h2>
        <label className="block text-sm font-bold">Ders
          <select required value={f.dersId} onChange={alan("dersId")} className="giris-alani mt-1">
            <option value="">Seç</option>
            {dersler.map((d) => <option key={d.id} value={d.id}>{d.ad}</option>)}
          </select>
        </label>
        <label className="block text-sm font-bold">Başlık
          <input required minLength={3} maxLength={120} value={f.baslik} onChange={alan("baslik")} placeholder="Ör. Vize öncesi soru çözümü: türev uygulamaları" className="giris-alani mt-1" />
        </label>
        <label className="block text-sm font-bold">Açıklama <span className="font-normal text-slate-500">(isteğe bağlı)</span>
          <textarea maxLength={1000} rows={3} value={f.aciklama} onChange={alan("aciklama")} placeholder="Hangi konular işlenecek, öğrenci derse ne hazırlayıp gelmeli?" className="giris-alani mt-1" />
        </label>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-sm font-bold">Tarih ve saat <span className="font-normal text-slate-500">(TR saati)</span>
            <input type="datetime-local" required value={f.tarih} onChange={alan("tarih")} className="giris-alani mt-1" />
          </label>
          <label className="block text-sm font-bold">Süre
            <select value={f.sureDk} onChange={alan("sureDk")} className="giris-alani mt-1">
              {[45, 60, 90, 120, 180].map((d) => <option key={d} value={d}>{d} dakika</option>)}
            </select>
          </label>
          <label className="block text-sm font-bold">Kontenjan
            <input type="number" required min={1} max={500} value={f.kapasite} onChange={alan("kapasite")} className="giris-alani mt-1" />
          </label>
        </div>
        <label className="block text-sm font-bold">Ders bağlantısı <span className="font-normal text-slate-500">(Zoom, Google Meet, Teams)</span>
          <input type="url" required value={f.baglanti} onChange={alan("baglanti")} placeholder="https://meet.google.com/..." className="giris-alani mt-1" />
          <span className="mt-1 block text-xs font-normal text-slate-500">Yalnızca kaydolan öğrenciler, ders başlamadan 30 dakika önce görür.</span>
        </label>
        {hata && <Uyari tur="hata">{hata}</Uyari>}
        {mesaj && <Uyari tur="basari">{mesaj}</Uyari>}
        <button disabled={bekle} className="btn-ana">{bekle ? "Yayınlanıyor…" : "Dersi yayınla"}</button>
      </form>

      <section>
        <h2 className="text-lg font-bold">Derslerim</h2>
        {liste.length === 0 ? (
          <p className="mt-2 text-sm text-slate-600">Henüz ders açmadın.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {liste.map((d) => (
              <li key={d.id} className={`kart ${d.durum === "iptal" || d.asama === "bitti" ? "opacity-70" : ""}`}>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-sm text-slate-500">{d.dersAdi}</p>
                    <Link href={`/canli/${d.id}`} className="font-bold hover:underline">{d.baslik}</Link>
                    <p className="mt-1 text-sm text-slate-600">{d.tarih} · {d.sureDk} dk</p>
                  </div>
                  <div className="shrink-0 text-sm sm:text-right">
                    <p className="font-semibold tabular-nums">{d.katilimci} / {d.kapasite} öğrenci</p>
                    <p className="text-slate-500">{d.durum === "iptal" ? "İptal edildi" : d.asama === "bitti" ? `Bitti · payın ${d.pay}` : d.asama === "suruyor" ? "Şu an sürüyor" : `Payın şimdilik ${d.pay}`}</p>
                  </div>
                </div>
                {d.durum === "yayinda" && d.asama !== "bitti" && (
                  duzenlenen?.id === d.id ? (
                    <form onSubmit={baglantiKaydet} className="mt-3 flex flex-col gap-2 sm:flex-row">
                      <input type="url" required value={duzenlenen.baglanti} onChange={(e) => setDuzenlenen({ id: d.id, baglanti: e.target.value })} className="giris-alani" aria-label="Yeni ders bağlantısı" />
                      <div className="flex gap-2">
                        <button className="btn-ana text-sm">Kaydet</button>
                        <button type="button" onClick={() => setDuzenlenen(null)} className="btn-cerceve text-sm">Vazgeç</button>
                      </div>
                    </form>
                  ) : (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button onClick={() => setDuzenlenen({ id: d.id, baglanti: d.baglanti })} className="btn-cerceve text-sm">Bağlantıyı değiştir</button>
                      {d.asama === "yaklasan" && <button onClick={() => iptal(d)} className="btn-cerceve text-sm">İptal et</button>}
                    </div>
                  )
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
