"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { Bolum, Ders, Mufredat } from "@/lib/tipler";
import AramaliSecim from "@/components/AramaliSecim";

type Durum = { tur: "basari" | "hata" | "bilgi"; mesaj: string } | null;

const satirlar = (metin: string) =>
  metin.split("\n").map((s) => s.replace(/^\s*(\d+[.)]|[-*•])\s*/, "").trim()).filter(Boolean);

function Bildirim({ durum }: { durum: Durum }) {
  if (!durum) return null;
  const renk = { basari: "bg-nane text-nane-koyu border-nane-koyu/20", hata: "bg-pembe text-pembe-koyu border-pembe-koyu/20", bilgi: "bg-mavi-100 text-mavi-700 border-mavi-200" }[durum.tur];
  return <p role="status" className={`mt-4 rounded-2xl border px-4 py-2.5 text-sm ${renk}`}>{durum.mesaj}</p>;
}

export default function IcerikPaneli({ bolumler, dersler, aiMufredatli, aiHazir }: { bolumler: Bolum[]; dersler: Ders[]; aiMufredatli: string[]; aiHazir: boolean }) {
  const router = useRouter();

  const [bolumId, setBolumId] = useState(bolumler.find((b) => b.id === "bilgisayar")?.id ?? bolumler[0]?.id ?? "");
  const bolumSecenekleri = useMemo(() => {
    const sayi = new Map<string, number>();
    for (const d of dersler) sayi.set(d.bolumId, (sayi.get(d.bolumId) ?? 0) + 1);
    return [...bolumler]
      .sort((a, b) => (sayi.get(b.id) ?? 0) - (sayi.get(a.id) ?? 0) || a.ad.localeCompare(b.ad, "tr"))
      .map((b) => ({ deger: b.id, ad: b.ad, etiket: `${b.duzey === "onlisans" ? "Önlisans" : "Lisans"}${sayi.get(b.id) ? ` · ${sayi.get(b.id)} ders` : ""}` }));
  }, [bolumler, dersler]);
  const bolumDersleri = useMemo(() => dersler.filter((d) => d.bolumId === bolumId), [dersler, bolumId]);
  const [dersId, setDersId] = useState("");
  const ders = dersler.find((d) => d.id === dersId);
  const [basliklar, setBasliklar] = useState("");
  const [isleniyor, setIsleniyor] = useState(false);
  const [durum, setDurum] = useState<Durum>(null);
  const [sonMufredat, setSonMufredat] = useState<Mufredat | null>(null);

  const [yeni, setYeni] = useState({ kod: "", ad: "", sinif: 1, donem: "Güz" as "Güz" | "Bahar", basliklar: "" });
  const [yeniDurum, setYeniDurum] = useState<Durum>(null);
  const [hazirYukleniyor, setHazirYukleniyor] = useState(false);
  const [hazirDurum, setHazirDurum] = useState<Durum>(null);

  useEffect(() => {
    if (!bolumDersleri.some((d) => d.id === dersId)) setDersId(bolumDersleri[0]?.id ?? "");
  }, [bolumDersleri, dersId]);

  useEffect(() => {
    setBasliklar(ders ? ders.konuBasliklari.join("\n") : "");
    setDurum(null);
    setSonMufredat(null);
  }, [ders]);

  async function istek(url: string, method: string, govde: unknown) {
    const r = await fetch(url, { method, headers: { "content-type": "application/json" }, body: JSON.stringify(govde) });
    const j = await r.json().catch(() => ({ hata: "Sunucu yanıtı okunamadı." }));
    return { ok: r.ok, j };
  }

  async function hazirIcerigiYukle() {
    setHazirYukleniyor(true);
    // Her ders ayrı istekte yüklenir; takılan istek 50 sn sonra hata olarak gösterilir.
    const zamanli = async (url: string, init: RequestInit) => {
      const kontrol = new AbortController();
      const sayac = setTimeout(() => kontrol.abort(), 50_000);
      try {
        const r = await fetch(url, { ...init, signal: kontrol.signal });
        const j = await r.json().catch(() => ({ hata: "Sunucu yanıtı okunamadı." }));
        return { ok: r.ok, j };
      } catch {
        return { ok: false, j: { hata: "Sunucu yanıt vermedi (zaman aşımı)." } };
      } finally {
        clearTimeout(sayac);
      }
    };
    try {
      setHazirDurum({ tur: "bilgi", mesaj: "Hazır dersler kontrol ediliyor…" });
      const liste = await zamanli("/api/admin/icerik-yukle", { method: "GET" });
      if (!liste.ok) return setHazirDurum({ tur: "hata", mesaj: liste.j.hata });
      const hazir = liste.j.hazir as { klasor: string; soru: number; yeni: boolean }[];
      // Önce klasörde artık olmayan derslerin içeriği yayından kaldırılır
      setHazirDurum({ tur: "bilgi", mesaj: "Arşivlenen içerik yayından kaldırılıyor…" });
      const es = await zamanli("/api/admin/icerik-yukle", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ islem: "eslestir" }) });
      if (!es.ok) return setHazirDurum({ tur: "hata", mesaj: es.j.hata });
      const kaldirilan = es.j.kaldirilan as { mufredat: number; soru: number };
      let toplam = 0;
      for (const [i, d] of hazir.entries()) {
        // Ortak dersler onlarca bölüme yazılır; sunucu işi dilimlere böler, "sonraki" bitene kadar tekrar istenir
        let bas: number | null = 0;
        while (bas !== null) {
          const ek = bas ? ` – bölüm ${bas + 1}+` : "";
          setHazirDurum({ tur: "bilgi", mesaj: `${i + 1}/${hazir.length} yükleniyor: ${d.klasor} (${d.soru} soru)${ek}…` });
          const istek = () => zamanli("/api/admin/icerik-yukle", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ klasor: d.klasor, bas }) });
          let r = await istek();
          if (!r.ok) r = await istek(); // geçici bir aksaklıkta bir kez daha denenir (yazım tekrarlanabilir, güvenlidir)
          if (!r.ok) return setHazirDurum({ tur: "hata", mesaj: `${i ? `${i} ders yüklendi. ` : ""}${d.klasor} (bölüm ${bas + 1}'den itibaren): ${r.j.hata}` });
          bas = typeof r.j.sonraki === "number" ? r.j.sonraki : null;
        }
        toplam += d.soru;
      }
      const atlanan = (liste.j.atlanan as { klasor: string; neden: string }[]).map((a) => `${a.klasor} (${a.neden})`).join(", ");
      const yeniSayi = hazir.filter((d) => d.yeni).length;
      const parcalar = [
        hazir.length ? `${hazir.length} ders, ${toplam} soru yüklendi.` : "Yüklenecek hazır ders yok.",
        yeniSayi ? `${yeniSayi} yeni ders oluşturuldu.` : "",
        kaldirilan.mufredat ? `${kaldirilan.mufredat} dersin eski içeriği yayından kaldırıldı (${kaldirilan.soru} soru pasif).` : "",
        atlanan ? `Atlanan: ${atlanan}.` : "",
      ];
      setHazirDurum({ tur: "basari", mesaj: parcalar.filter(Boolean).join(" ") });
      router.refresh();
    } finally {
      setHazirYukleniyor(false);
    }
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

  return (
    <div>
      <h2 className="baslik text-2xl">İçerik</h2>
      {!aiHazir && (
        <p className="mt-4 rounded-2xl bg-limon px-4 py-2.5 text-sm text-limon-koyu">
          ⚠ <b>ANTHROPIC_API_KEY</b> tanımlı değil. Başlıkları kaydedebilirsin ama AI müfredat üretimi çalışmaz.
        </p>
      )}

      <section className="kart mt-6">
        <h2 className="baslik text-xl">İçeriği eşitle</h2>
        <p className="mt-2 text-sm text-slate-600">
          Sitedeki ders içeriğini depodaki <code className="rounded bg-mavi-50 px-1">icerik/</code> klasörüyle aynı hâle getirir: hazır derslerin müfredat, not ve sorularını yükler; klasörden kaldırılan derslerin içeriğini yayından kaldırır. Tekrar basmak güvenlidir, çözülmüş sınavlar bozulmaz.
        </p>
        <button type="button" onClick={hazirIcerigiYukle} disabled={hazirYukleniyor} className="btn-ana mt-4">
          {hazirYukleniyor ? "Eşitleniyor…" : "İçeriği eşitle"}
        </button>
        <Bildirim durum={hazirDurum} />
      </section>

      <div className="mt-6 max-w-md">
        <AramaliSecim
          etiket="Bölüm"
          deger={bolumId}
          degistir={(v) => v && setBolumId(v)}
          yerTutucu="Bölüm ara…"
          secenekler={bolumSecenekleri}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="kart">
          <h2 className="baslik text-xl">Konu başlıkları → AI müfredat</h2>
          <label className="mt-4 block text-sm font-semibold">
            Ders
            <select value={dersId} onChange={(e) => setDersId(e.target.value)} className="giris-alani mt-1">
              {bolumDersleri.map((d) => (
                <option key={d.id} value={d.id}>{d.kod} · {d.ad}{aiMufredatli.includes(d.id) ? " ✓" : ""}</option>
              ))}
            </select>
          </label>
          <label className="mt-4 block text-sm font-semibold">
            Konu başlıkları <span className="font-normal text-slate-600">(her satıra bir başlık)</span>
            <textarea value={basliklar} onChange={(e) => setBasliklar(e.target.value)} rows={12} className="giris-alani mt-1 font-mono text-sm" />
          </label>
          <p className="mt-1 text-xs text-slate-600">{satirlar(basliklar).length} başlık</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={mufredatUret} disabled={isleniyor || !dersId || !aiHazir} className="btn-ana">
              {isleniyor ? "Çalışıyor…" : "✦ AI ile müfredat üret"}
            </button>
            <button onClick={basliklariKaydet} disabled={isleniyor || !dersId} className="btn-cerceve">Sadece başlıkları kaydet</button>
          </div>
          <Bildirim durum={durum} />
          {sonMufredat && (
            <ol className="mt-4 max-h-80 space-y-1 overflow-auto rounded-2xl bg-mavi-50 p-4 text-sm">
              {sonMufredat.haftalar.map((h) => <li key={h.hafta}><b>{h.hafta}.</b> {h.baslik}</li>)}
            </ol>
          )}
        </section>

        <section className="kart">
          <h2 className="baslik text-xl">Yeni ders ekle</h2>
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
            <label className="text-sm font-semibold sm:col-span-2">Konu başlıkları <span className="font-normal text-slate-600">(her satıra bir)</span>
              <textarea value={yeni.basliklar} onChange={(e) => setYeni({ ...yeni, basliklar: e.target.value })} rows={6} className="giris-alani mt-1 font-mono text-sm" required />
            </label>
            <button className="btn-ana sm:col-span-2">Dersi ekle</button>
          </form>
          <Bildirim durum={yeniDurum} />
        </section>
      </div>

    </div>
  );
}
