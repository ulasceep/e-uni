"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { IndirimKodu } from "@/lib/indirim";
import { tlOku } from "@/lib/tlOku";

const tl = (kurus: number) => (kurus / 100).toLocaleString("tr-TR", { maximumFractionDigits: 2 }) + " ₺";
const BOS = { kod: "", tur: "oran" as "oran" | "tutar", deger: "", paketler: [] as string[], sonTarih: "", kullanimSiniri: "", aciklama: "" };

export default function IndirimPaneli({ kodlar, paketler }: { kodlar: IndirimKodu[]; paketler: { id: string; ad: string }[] }) {
  const router = useRouter();
  const [f, setF] = useState(BOS);
  const [mesaj, setMesaj] = useState("");
  const [bekle, setBekle] = useState(false);
  const paketAdi = new Map(paketler.map((p) => [p.id, p.ad]));

  async function istek(govde: object) {
    const r = await fetch("/api/admin/indirim", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(govde) }).catch(() => null);
    const j = await r?.json().catch(() => null);
    return r?.ok ? null : (j?.hata ?? "İşlem yapılamadı.");
  }

  async function ekle(e: React.FormEvent) {
    e.preventDefault();
    setBekle(true);
    const hata = await istek({
      islem: "ekle", kod: f.kod, tur: f.tur, deger: tlOku(f.deger), paketler: f.paketler,
      sonTarih: f.sonTarih || null, kullanimSiniri: f.kullanimSiniri ? Number(f.kullanimSiniri) : null, aciklama: f.aciklama,
    });
    setBekle(false);
    if (hata) return setMesaj(hata);
    setMesaj(`${f.kod.toUpperCase()} eklendi.`);
    setF(BOS);
    router.refresh();
  }

  async function durum(kod: string, aktif: boolean) {
    const hata = await istek({ islem: "durum", kod, aktif });
    if (hata) setMesaj(hata); else router.refresh();
  }

  return (
    <div className="space-y-6">
      <form onSubmit={ekle} className="kart space-y-4">
        <div>
          <h2 className="baslik text-2xl">Yeni indirim kodu</h2>
          <p className="mt-1 text-sm text-slate-600">Öğrenci kodu ödeme ekranında yazar. Her öğrenci bir kodu bir kez kullanabilir; ödenecek tutar en az 1 ₺ kalır.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-sm font-bold">Kod
            <input required value={f.kod} onChange={(e) => setF({ ...f, kod: e.target.value.toUpperCase() })} placeholder="ACILIS20" maxLength={30} className="giris-alani mt-1 uppercase" />
          </label>
          <label className="block text-sm font-bold">İndirim türü
            <select value={f.tur} onChange={(e) => setF({ ...f, tur: e.target.value as "oran" | "tutar" })} className="giris-alani mt-1">
              <option value="oran">Yüzde (%)</option>
              <option value="tutar">Tutar (₺)</option>
            </select>
          </label>
          <label className="block text-sm font-bold">{f.tur === "oran" ? "Oran (%)" : "Tutar (₺)"}
            <input required inputMode="decimal" value={f.deger} onChange={(e) => setF({ ...f, deger: e.target.value })} placeholder={f.tur === "oran" ? "20" : "50"} className="giris-alani mt-1" />
          </label>
          <label className="block text-sm font-bold">Son geçerlilik günü <span className="font-normal text-slate-500">(boş: süresiz)</span>
            <input type="date" value={f.sonTarih} onChange={(e) => setF({ ...f, sonTarih: e.target.value })} className="giris-alani mt-1" />
          </label>
          <label className="block text-sm font-bold">Toplam kullanım sınırı <span className="font-normal text-slate-500">(boş: sınırsız)</span>
            <input inputMode="numeric" value={f.kullanimSiniri} onChange={(e) => setF({ ...f, kullanimSiniri: e.target.value.replace(/\D/g, "") })} className="giris-alani mt-1" />
          </label>
          <label className="block text-sm font-bold">Not <span className="font-normal text-slate-500">(yalnızca sen görürsün)</span>
            <input value={f.aciklama} onChange={(e) => setF({ ...f, aciklama: e.target.value })} maxLength={200} placeholder="ör. Instagram açılış kampanyası" className="giris-alani mt-1" />
          </label>
        </div>
        <fieldset>
          <legend className="text-sm font-bold">Geçerli paketler <span className="font-normal text-slate-500">(hiçbirini seçmezsen tüm paketlerde geçer)</span></legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {paketler.map((p) => {
              const secili = f.paketler.includes(p.id);
              return (
                <button key={p.id} type="button" aria-pressed={secili} onClick={() => setF({ ...f, paketler: secili ? f.paketler.filter((x) => x !== p.id) : [...f.paketler, p.id] })}
                  className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${secili ? "bg-mavi-700 text-white" : "bg-mavi-50 text-mavi-800 hover:bg-mavi-100"}`}>
                  {p.ad}
                </button>
              );
            })}
          </div>
        </fieldset>
        <div className="flex flex-wrap items-center gap-3">
          <button disabled={bekle} className="btn-ana text-sm">{bekle ? "Ekleniyor…" : "Kodu ekle"}</button>
          {mesaj && <p className="text-sm text-slate-700" role="status">{mesaj}</p>}
        </div>
      </form>

      <div className="kart overflow-x-auto">
        <h3 className="font-bold">Kodlar</h3>
        {kodlar.length === 0 ? <p className="mt-3 text-sm text-slate-600">Henüz indirim kodu yok.</p> : (
          <table className="mt-3 w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr><th className="py-1.5 pr-3 font-semibold">Kod</th><th className="pr-3 font-semibold">İndirim</th><th className="pr-3 font-semibold">Paketler</th><th className="pr-3 font-semibold">Son gün</th><th className="pr-3 font-semibold">Kullanım</th><th className="pr-3 font-semibold">Gelir</th><th className="pr-3 font-semibold">Verilen indirim</th><th /></tr>
            </thead>
            <tbody className="divide-y divide-mavi-100">
              {kodlar.map((k) => {
                const doldu = (k.sonTarih && new Date(k.sonTarih) < new Date()) || (k.kullanimSiniri !== null && k.kullanim >= k.kullanimSiniri);
                return (
                  <tr key={k.kod} className={k.aktif && !doldu ? "" : "text-slate-400"}>
                    <td className="py-2 pr-3 font-bold">{k.kod}{k.aciklama && <span className="block text-xs font-normal text-slate-500">{k.aciklama}</span>}</td>
                    <td className="pr-3 tabular-nums">{k.oran ? `%${k.oran}` : tl(k.tutarKurus!)}</td>
                    <td className="pr-3">{k.paketler?.length ? k.paketler.map((p) => paketAdi.get(p) ?? p).join(", ") : "Tümü"}</td>
                    <td className="whitespace-nowrap pr-3 tabular-nums">{k.sonTarih ? new Date(k.sonTarih).toLocaleDateString("tr-TR") : "Süresiz"}</td>
                    <td className="pr-3 tabular-nums">{k.kullanim}{k.kullanimSiniri ? ` / ${k.kullanimSiniri}` : ""}</td>
                    <td className="pr-3 tabular-nums">{tl(k.gelirKurus)}</td>
                    <td className="pr-3 tabular-nums">{tl(k.indirimToplamKurus)}</td>
                    <td className="text-right">
                      <button type="button" onClick={() => durum(k.kod, !k.aktif)} className="rounded-full px-3 py-1 text-xs font-semibold text-mavi-700 hover:bg-mavi-50">
                        {k.aktif ? "Kapat" : "Aç"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
