"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { Bolum, Ders, Mufredat } from "@/lib/tipler";

type Durum = { tur: "basari" | "hata" | "bilgi"; mesaj: string } | null;

const satirlar = (metin: string) =>
  metin.split("\n").map((s) => s.replace(/^\s*(\d+[.)]|[-*•])\s*/, "").trim()).filter(Boolean);

function Bildirim({ durum }: { durum: Durum }) {
  if (!durum) return null;
  const renk = { basari: "bg-green-50 text-green-800 border-green-200", hata: "bg-red-50 text-red-800 border-red-200", bilgi: "bg-lacivert-50 text-lacivert-700 border-lacivert-100" }[durum.tur];
  return <p role="status" className={`mt-4 rounded-lg border px-3 py-2 text-sm ${renk}`}>{durum.mesaj}</p>;
}

export default function AdminPaneli({ bolumler, dersler, aiMufredatli }: { bolumler: Bolum[]; dersler: Ders[]; aiMufredatli: string[] }) {
  const router = useRouter();
  const [sifre, setSifre] = useState("");
  const [girisli, setGirisli] = useState(false);
  const [aiHazir, setAiHazir] = useState(false);
  const [girisDurum, setGirisDurum] = useState<Durum>(null);

  const [bolumId, setBolumId] = useState(bolumler[0]?.id ?? "");
  const bolumDersleri = useMemo(() => dersler.filter((d) => d.bolumId === bolumId), [dersler, bolumId]);
  const [dersId, setDersId] = useState("");
  const ders = dersler.find((d) => d.id === dersId);
  const [basliklar, setBasliklar] = useState("");
  const [isleniyor, setIsleniyor] = useState(false);
  const [durum, setDurum] = useState<Durum>(null);
  const [sonMufredat, setSonMufredat] = useState<Mufredat | null>(null);

  const [yeni, setYeni] = useState({ kod: "", ad: "", sinif: 1, donem: "Güz" as "Güz" | "Bahar", basliklar: "" });
  const [yeniDurum, setYeniDurum] = useState<Durum>(null);

  useEffect(() => {
    try {
      const k = sessionStorage.getItem("eu-admin");
      if (k) giris(k);
    } catch {}
  }, []);

  useEffect(() => {
    if (!bolumDersleri.some((d) => d.id === dersId)) setDersId(bolumDersleri[0]?.id ?? "");
  }, [bolumDersleri, dersId]);

  useEffect(() => {
    setBasliklar(ders ? ders.konuBasliklari.join("\n") : "");
    setDurum(null);
    setSonMufredat(null);
  }, [ders]);

  async function giris(s: string) {
    setGirisDurum(null);
    const r = await fetch("/api/admin/giris", { method: "POST", headers: { "x-admin-sifre": s } });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) {
      setGirisDurum({ tur: "hata", mesaj: j.hata ?? "Giriş başarısız." });
      try { sessionStorage.removeItem("eu-admin"); } catch {}
      return;
    }
    setSifre(s);
    setGirisli(true);
    setAiHazir(Boolean(j.aiHazir));
    try { sessionStorage.setItem("eu-admin", s); } catch {}
  }

  async function istek(url: string, method: string, govde: unknown) {
    const r = await fetch(url, { method, headers: { "content-type": "application/json", "x-admin-sifre": sifre }, body: JSON.stringify(govde) });
    const j = await r.json().catch(() => ({ hata: "Sunucu yanıtı okunamadı." }));
    return { ok: r.ok, j };
  }

  async function basliklariKaydet() {
    const liste = satirlar(basliklar);
    if (!liste.length) return setDurum({ tur: "hata", mesaj: "En az bir konu başlığı girin." });
    setIsleniyor(true);
    const { ok, j } = await istek("/api/admin/ders", "PUT", { dersId, konuBasliklari: liste });
    setIsleniyor(false);
    setDurum(ok ? { tur: "basari", mesaj: `${liste.length} başlık kaydedildi.` } : { tur: "hata", mesaj: j.hata });
    if (ok) router.refresh();
  }

  async function mufredatUret() {
    const liste = satirlar(basliklar);
    if (!liste.length) return setDurum({ tur: "hata", mesaj: "En az bir konu başlığı girin." });
    setIsleniyor(true);
    setSonMufredat(null);
    setDurum({ tur: "bilgi", mesaj: "AI 14 haftalık müfredatı hazırlıyor… (yarım dakika kadar sürebilir)" });
    const { ok, j } = await istek("/api/admin/mufredat", "POST", { dersId, konuBasliklari: liste });
    setIsleniyor(false);
    if (!ok) return setDurum({ tur: "hata", mesaj: j.hata });
    setSonMufredat(j.mufredat);
    setDurum({ tur: "basari", mesaj: "Müfredat oluşturuldu ve yayına alındı." });
    router.refresh();
  }

  async function dersEkle(e: React.FormEvent) {
    e.preventDefault();
    const liste = satirlar(yeni.basliklar);
    if (!liste.length) return setYeniDurum({ tur: "hata", mesaj: "En az bir konu başlığı girin." });
    const { ok, j } = await istek("/api/admin/ders", "POST", { bolumId, kod: yeni.kod, ad: yeni.ad, sinif: yeni.sinif, donem: yeni.donem, konuBasliklari: liste });
    if (!ok) return setYeniDurum({ tur: "hata", mesaj: j.hata });
    setYeniDurum({ tur: "basari", mesaj: "Ders eklendi." });
    setYeni({ kod: "", ad: "", sinif: 1, donem: "Güz", basliklar: "" });
    router.refresh();
  }

  if (!girisli) {
    return (
      <div className="kapsayici grid min-h-[60vh] place-items-center py-12">
        <form onSubmit={(e) => { e.preventDefault(); giris(sifre); }} className="kart w-full max-w-sm">
          <h1 className="font-serif text-2xl font-bold">Yönetim Paneli</h1>
          <label className="mt-4 block text-sm font-semibold" htmlFor="sifre">Yönetici şifresi</label>
          <input id="sifre" type="password" value={sifre} onChange={(e) => setSifre(e.target.value)} className="giris-alani mt-1" required />
          <button className="btn-altin mt-4 w-full">Giriş</button>
          <Bildirim durum={girisDurum} />
        </form>
      </div>
    );
  }

  return (
    <div className="kapsayici py-12">
      <h1 className="font-serif text-4xl font-bold">Yönetim Paneli</h1>
      {!aiHazir && (
        <p className="mt-4 rounded-lg border border-altin-300 bg-altin-300/20 px-3 py-2 text-sm">
          ⚠ <b>ANTHROPIC_API_KEY</b> tanımlı değil. Başlıkları kaydedebilirsin ama AI müfredat üretimi çalışmaz.
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <label className="text-sm font-semibold">
          Bölüm
          <select value={bolumId} onChange={(e) => setBolumId(e.target.value)} className="giris-alani mt-1">
            {bolumler.map((b) => <option key={b.id} value={b.id}>{b.ad}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="kart">
          <h2 className="font-serif text-xl font-bold">Konu başlıkları → AI müfredat</h2>
          <label className="mt-4 block text-sm font-semibold">
            Ders
            <select value={dersId} onChange={(e) => setDersId(e.target.value)} className="giris-alani mt-1">
              {bolumDersleri.map((d) => (
                <option key={d.id} value={d.id}>{d.kod} · {d.ad}{aiMufredatli.includes(d.id) ? " ✓" : ""}</option>
              ))}
            </select>
          </label>
          <label className="mt-4 block text-sm font-semibold">
            Konu başlıkları <span className="font-normal text-lacivert-400">(her satıra bir başlık)</span>
            <textarea value={basliklar} onChange={(e) => setBasliklar(e.target.value)} rows={12} className="giris-alani mt-1 font-mono text-sm" />
          </label>
          <p className="mt-1 text-xs text-lacivert-400">{satirlar(basliklar).length} başlık</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={mufredatUret} disabled={isleniyor || !dersId || !aiHazir} className="btn-altin">
              {isleniyor ? "Çalışıyor…" : "✦ AI ile müfredat üret"}
            </button>
            <button onClick={basliklariKaydet} disabled={isleniyor || !dersId} className="btn-cerceve">Sadece başlıkları kaydet</button>
          </div>
          <Bildirim durum={durum} />
          {sonMufredat && (
            <ol className="mt-4 max-h-80 space-y-1 overflow-auto rounded-lg bg-krem-50 p-3 text-sm">
              {sonMufredat.haftalar.map((h) => <li key={h.hafta}><b>{h.hafta}.</b> {h.baslik}</li>)}
            </ol>
          )}
        </section>

        <section className="kart">
          <h2 className="font-serif text-xl font-bold">Yeni ders ekle</h2>
          <form onSubmit={dersEkle} className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-semibold">Ders kodu<input value={yeni.kod} onChange={(e) => setYeni({ ...yeni, kod: e.target.value })} placeholder="BIL305" className="giris-alani mt-1" required /></label>
            <label className="text-sm font-semibold">Ders adı<input value={yeni.ad} onChange={(e) => setYeni({ ...yeni, ad: e.target.value })} placeholder="Bilgisayar Ağları" className="giris-alani mt-1" required /></label>
            <label className="text-sm font-semibold">Sınıf
              <select value={yeni.sinif} onChange={(e) => setYeni({ ...yeni, sinif: Number(e.target.value) })} className="giris-alani mt-1">
                {[1, 2, 3, 4].map((s) => <option key={s} value={s}>{s}. sınıf</option>)}
              </select>
            </label>
            <label className="text-sm font-semibold">Dönem
              <select value={yeni.donem} onChange={(e) => setYeni({ ...yeni, donem: e.target.value as "Güz" | "Bahar" })} className="giris-alani mt-1">
                <option>Güz</option><option>Bahar</option>
              </select>
            </label>
            <label className="text-sm font-semibold sm:col-span-2">Konu başlıkları <span className="font-normal text-lacivert-400">(her satıra bir)</span>
              <textarea value={yeni.basliklar} onChange={(e) => setYeni({ ...yeni, basliklar: e.target.value })} rows={6} className="giris-alani mt-1 font-mono text-sm" required />
            </label>
            <button className="btn-altin sm:col-span-2">Dersi ekle</button>
          </form>
          <Bildirim durum={yeniDurum} />
        </section>
      </div>
    </div>
  );
}
