"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import AramaliSecim from "@/components/AramaliSecim";

type Sonuc = { push?: { gonderilen: number; bitti: boolean }; eposta?: { gonderilen: number; bitti: boolean; hata?: string } };
type Gecmis = { id: string; baslik: string; metin: string; href: string | null; hedef: { universite?: string; bolumId?: string; uyelik?: string }; kanallar: string[]; sonuc: Sonuc; olusturulma: string };
const KANAL_AD: Record<string, string> = { site: "Site içi", push: "Telefon", eposta: "E-posta" };

async function istek(govde: unknown) {
  const r = await fetch("/api/admin/duyurular", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(govde) });
  return { ok: r.ok, j: await r.json().catch(() => ({ hata: "Sunucu yanıtı okunamadı." })) };
}

export default function DuyuruPaneli({ gecmis, universiteler, bolumler, pushHazir, epostaHazir }: {
  gecmis: Gecmis[]; universiteler: string[]; bolumler: { id: string; ad: string }[]; pushHazir: boolean; epostaHazir: boolean;
}) {
  const router = useRouter();
  const [f, setF] = useState({ baslik: "", metin: "", href: "", universite: "", bolumId: "", uyelik: "" });
  const [kanallar, setKanallar] = useState<string[]>(["site"]);
  const [sayilar, setSayilar] = useState<{ kisi: number; push: number; eposta: number } | null>(null);
  const [bekle, setBekle] = useState(false);
  const [mesaj, setMesaj] = useState<{ tur: "ok" | "hata"; m: string } | null>(null);
  const hedef = useMemo(() => ({ universite: f.universite, bolumId: f.bolumId, uyelik: f.uyelik }), [f.universite, f.bolumId, f.uyelik]);

  useEffect(() => {
    let iptal = false;
    istek({ islem: "onizle", hedef }).then(({ ok, j }) => { if (!iptal && ok) setSayilar(j); });
    return () => { iptal = true; };
  }, [hedef]);

  const kanalDegistir = (k: string) => setKanallar((l) => (l.includes(k) ? l.filter((x) => x !== k) : [...l, k]));
  const ozet = (s: Sonuc) => [s.push && `Telefon: ${s.push.gonderilen}${s.push.bitti ? "" : " (devam ediyor)"}`, s.eposta && `E-posta: ${s.eposta.gonderilen}${s.eposta.hata ? " (hata)" : s.eposta.bitti ? "" : " (devam ediyor)"}`].filter(Boolean).join(" · ");

  return (
    <div className="space-y-6">
      <form className="kart space-y-4" onSubmit={async (e) => {
        e.preventDefault();
        if (!kanallar.length) return setMesaj({ tur: "hata", m: "En az bir kanal seç." });
        if (!confirm(`Duyuru ${sayilar?.kisi ?? "?"} öğrenciye gönderilecek. Emin misin?`)) return;
        setBekle(true); setMesaj(null);
        const { ok, j } = await istek({ islem: "gonder", hedef, baslik: f.baslik, metin: f.metin, href: f.href || undefined, kanallar });
        setBekle(false);
        if (!ok) return setMesaj({ tur: "hata", m: j.hata ?? "Gönderilemedi." });
        setMesaj({ tur: "ok", m: `Duyuru yayında. ${ozet(j.sonuc)}` });
        setF({ ...f, baslik: "", metin: "", href: "" });
        router.refresh();
      }}>
        <div>
          <p className="font-bold">Yeni duyuru</p>
          <p className="mt-1 text-sm text-slate-500">Site içi duyurular öğrencinin zil menüsünde 14 gün görünür. Telefon bildirimi, bildirimlere izin verenlere gider. E-posta yalnızca duyuru e-postalarına izin verenlere gider ve her e-postada abonelikten çıkma bağlantısı bulunur.</p>
        </div>
        <label className="block text-sm font-semibold">Başlık
          <input required minLength={3} maxLength={120} value={f.baslik} onChange={(e) => setF({ ...f, baslik: e.target.value })} placeholder="ör. Final haftası için yeni testler eklendi" className="giris-alani mt-1" />
        </label>
        <label className="block text-sm font-semibold">Metin
          <textarea required minLength={3} maxLength={1000} rows={4} value={f.metin} onChange={(e) => setF({ ...f, metin: e.target.value })} className="giris-alani mt-1 resize-y" />
        </label>
        <label className="block text-sm font-semibold">Bağlantı <span className="font-normal text-slate-500">(isteğe bağlı: /kampus ya da https://…)</span>
          <input value={f.href} onChange={(e) => setF({ ...f, href: e.target.value })} placeholder="/uyelik" className="giris-alani mt-1" />
        </label>
        <div className="grid gap-3 sm:grid-cols-3">
          <AramaliSecim etiket="Üniversite (boş = tümü)" deger={f.universite} degistir={(v) => setF({ ...f, universite: v })} secenekler={universiteler.map((u) => ({ deger: u, ad: u }))} yerTutucu="Tüm üniversiteler" />
          <AramaliSecim etiket="Bölüm (boş = tümü)" deger={f.bolumId} degistir={(v) => setF({ ...f, bolumId: v })} secenekler={bolumler.map((b) => ({ deger: b.id, ad: b.ad }))} yerTutucu="Tüm bölümler" />
          <label className="block text-sm font-semibold">Üyelik
            <select value={f.uyelik} onChange={(e) => setF({ ...f, uyelik: e.target.value })} className="giris-alani mt-1">
              <option value="">Herkes</option><option value="uye">Yalnızca üyeler</option><option value="uyesiz">Üyeliği olmayanlar</option>
            </select>
          </label>
        </div>
        <fieldset>
          <legend className="text-sm font-semibold">Kanallar</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {(["site", "push", "eposta"] as const).map((k) => {
              const kapali = (k === "push" && !pushHazir) || (k === "eposta" && !epostaHazir);
              return (
                <label key={k} className={`flex items-center gap-2 rounded-full border-2 px-3 py-1.5 text-sm font-semibold ${kanallar.includes(k) ? "border-mavi-400 bg-mavi-50" : "border-mavi-100"} ${kapali ? "opacity-50" : "cursor-pointer"}`}>
                  <input type="checkbox" disabled={kapali} checked={kanallar.includes(k)} onChange={() => kanalDegistir(k)} className="h-4 w-4 accent-mavi-500" />
                  {KANAL_AD[k]}{kapali ? " (kurulmadı)" : ""}
                </label>
              );
            })}
          </div>
        </fieldset>
        {sayilar && (
          <p className="rounded-2xl bg-mavi-50 px-4 py-2 text-sm text-slate-700">Hedef: <b>{sayilar.kisi}</b> öğrenci · telefon bildirimi açık <b>{sayilar.push}</b> cihaz · e-posta izni veren <b>{sayilar.eposta}</b> kişi</p>
        )}
        {kanallar.includes("eposta") && (
          <p className="rounded-2xl bg-limon px-4 py-2 text-xs text-limon-koyu">Kampanya / tanıtım içeren e-postalar “ticari elektronik ileti” sayılır: göndermeden önce İleti Yönetim Sistemi&apos;ne (İYS) kayıt olmalısın.</p>
        )}
        {mesaj && <p role="status" className={`rounded-2xl px-4 py-2 text-sm ${mesaj.tur === "ok" ? "bg-nane text-nane-koyu" : "bg-pembe text-pembe-koyu"}`}>{mesaj.m}</p>}
        <button disabled={bekle} className="btn-ana">{bekle ? "Gönderiliyor…" : "Duyuruyu gönder"}</button>
      </form>

      <section className="kart">
        <p className="font-bold">Geçmiş duyurular</p>
        {gecmis.length === 0 ? <p className="mt-2 text-sm text-slate-500">Henüz duyuru yok.</p> : (
          <ul className="mt-3 divide-y divide-mavi-100">
            {gecmis.map((d) => {
              const yarim = (d.sonuc.push && !d.sonuc.push.bitti) || (d.sonuc.eposta && !d.sonuc.eposta.bitti && !d.sonuc.eposta.hata);
              return (
                <li key={d.id} className="py-3 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <b>{d.baslik}</b>
                    <span className="text-xs text-slate-500">{new Date(d.olusturulma).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })}</span>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-slate-600">{d.metin}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {d.kanallar.map((k) => KANAL_AD[k]).join(" · ")} · {[d.hedef.universite, bolumler.find((b) => b.id === d.hedef.bolumId)?.ad, d.hedef.uyelik === "uye" ? "üyeler" : d.hedef.uyelik === "uyesiz" ? "üyeliği olmayanlar" : ""].filter(Boolean).join(", ") || "Herkes"}
                    {ozet(d.sonuc) && ` · ${ozet(d.sonuc)}`}
                    {d.sonuc.eposta?.hata && <span className="text-pembe-koyu"> · {d.sonuc.eposta.hata}</span>}
                  </p>
                  {yarim && (
                    <button type="button" className="btn-cerceve mt-2 px-3 py-1 text-xs" onClick={async () => { await istek({ islem: "devam", id: d.id }); router.refresh(); }}>Kalanları gönder</button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
