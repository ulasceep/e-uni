"use client";

import Link from "next/link";
import Ikon, { type IkonAdi } from "@/components/Ikon";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";

type DersSecenek = { id: string; ad: string; kod: string; haftalar: { hafta: number; baslik: string }[] };

const TURLER = [
  { deger: "vize", ad: "Vize", varsayilan: [1, 2, 3, 4, 5, 6, 7] },
  { deger: "final", ad: "Final", varsayilan: Array.from({ length: 14 }, (_, i) => i + 1) },
  { deger: "butunleme", ad: "Bütünleme", varsayilan: Array.from({ length: 14 }, (_, i) => i + 1) },
  { deger: "quiz", ad: "Quiz", varsayilan: [] as number[] },
  { deger: "diger", ad: "Diğer", varsayilan: [] as number[] },
] as const;

const HAZIR = [
  { ad: "1-7", l: [1, 2, 3, 4, 5, 6, 7] },
  { ad: "8-14", l: [8, 9, 10, 11, 12, 13, 14] },
  { ad: "Tümü", l: Array.from({ length: 14 }, (_, i) => i + 1) },
];

async function istek(url: string, method: string, govde?: unknown) {
  const r = await fetch(url, { method, headers: { "content-type": "application/json" }, body: govde ? JSON.stringify(govde) : undefined });
  const j = await r.json().catch(() => ({ hata: "Sunucu yanıtı okunamadı." }));
  return { ok: r.ok, j };
}

export function SinavEkleFormu({ dersler, bugun }: { dersler: DersSecenek[]; bugun: string }) {
  const router = useRouter();
  const [acik, setAcik] = useState(false);
  const [dersId, setDersId] = useState(dersler[0]?.id ?? "");
  const [tur, setTur] = useState<(typeof TURLER)[number]["deger"]>("vize");
  const [gun, setGun] = useState("");
  const [saat, setSaat] = useState("10:00");
  const [secili, setSecili] = useState<Set<number>>(new Set(TURLER[0].varsayilan));
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState("");
  const [yenileniyor, gecis] = useTransition();
  const ders = useMemo(() => dersler.find((d) => d.id === dersId), [dersler, dersId]);

  if (!dersler.length) {
    return <p className="kart text-sm text-slate-600">Takvime ekleyebileceğin, müfredatı hazır bir ders henüz yok.</p>;
  }
  if (!acik) {
    return <button type="button" onClick={() => setAcik(true)} className="btn-ana">＋ Sınav ekle</button>;
  }

  const degistir = (h: number) => setSecili((s) => { const y = new Set(s); if (y.has(h)) y.delete(h); else y.add(h); return y; });

  async function kaydet(e: React.FormEvent) {
    e.preventDefault();
    if (!gun) return setHata("Sınav tarihini seç.");
    if (!secili.size) return setHata("Sınavın kapsadığı en az bir hafta seç.");
    setBekle(true);
    setHata("");
    const { ok, j } = await istek("/api/takvim", "POST", { dersId, tur, gun, saat, haftalar: [...secili] });
    if (!ok) {
      setBekle(false);
      return setHata(j.hata);
    }
    // Form, yeni plan sunucudan gelene kadar açık kalır; güncelleme tek geçişte uygulanır
    gecis(() => {
      router.refresh();
      setAcik(false);
      setGun("");
      setBekle(false);
    });
  }

  return (
    <form onSubmit={kaydet} className="kart">
      <div className="flex items-center justify-between gap-3">
        <p className="baslik text-xl">Yeni sınav</p>
        <button type="button" onClick={() => setAcik(false)} className="rounded-full px-3 py-1 text-sm font-semibold text-slate-500 hover:bg-mavi-50">Vazgeç</button>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold sm:col-span-2">
          Ders
          <select value={dersId} onChange={(e) => setDersId(e.target.value)} className="giris-alani mt-1">
            {dersler.map((d) => <option key={d.id} value={d.id}>{d.kod} · {d.ad}</option>)}
          </select>
        </label>
        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-semibold">Sınav türü</legend>
          <div className="mt-1 flex flex-wrap gap-2">
            {TURLER.map((t) => (
              <button
                key={t.deger}
                type="button"
                onClick={() => { setTur(t.deger); if (t.varsayilan.length) setSecili(new Set(t.varsayilan)); }}
                className={`rounded-full px-4 py-1.5 text-sm font-bold transition ${tur === t.deger ? "bg-dugme text-white" : "bg-mavi-50 text-mavi-700 hover:bg-mavi-100"}`}
                aria-pressed={tur === t.deger}
              >
                {t.ad}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="text-sm font-semibold">
          Tarih
          <input type="date" min={bugun} value={gun} onChange={(e) => setGun(e.target.value)} className="giris-alani mt-1" required />
        </label>
        <label className="text-sm font-semibold">
          Saat
          <input type="time" value={saat} onChange={(e) => setSaat(e.target.value)} className="giris-alani mt-1" required />
        </label>
      </div>
      <fieldset className="mt-5">
        <legend className="text-sm font-semibold">Hangi haftalardan sorumlusun?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {HAZIR.map((h) => (
            <button key={h.ad} type="button" onClick={() => setSecili(new Set(h.l))} className="rounded-full bg-mavi-100 px-3 py-1 text-xs font-bold text-mavi-700 hover:brightness-95">{h.ad}</button>
          ))}
          {secili.size > 0 && <button type="button" onClick={() => setSecili(new Set())} className="rounded-full px-3 py-1 text-xs font-semibold text-slate-500 hover:text-mavi-600">Temizle</button>}
        </div>
        <div className="mt-3 grid grid-cols-7 gap-2">
          {(ders?.haftalar ?? []).map((h) => (
            <button
              key={h.hafta}
              type="button"
              title={h.baslik}
              aria-pressed={secili.has(h.hafta)}
              aria-label={`${h.hafta}. hafta: ${h.baslik}`}
              onClick={() => degistir(h.hafta)}
              className={`h-10 rounded-2xl text-sm font-bold transition ${secili.has(h.hafta) ? "bg-dugme text-white shadow-kabarik" : "bg-mavi-50 text-mavi-700 hover:bg-mavi-100"}`}
            >
              {h.hafta}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-500">Hocanın açıkladığı sınav konularını seç; plan buna göre hazırlanır.</p>
      </fieldset>
      {hata && <p role="alert" className="mt-4 rounded-2xl bg-pembe px-4 py-2.5 text-sm text-pembe-koyu">{hata}</p>}
      <button disabled={bekle || yenileniyor} className="btn-ana mt-5 w-full sm:w-auto">{bekle || yenileniyor ? "Plan hazırlanıyor…" : "Takvime ekle ve planı oluştur"}</button>
    </form>
  );
}

export function SinavSilDugmesi({ id, ad }: { id: string; ad: string }) {
  const router = useRouter();
  const [bekle, setBekle] = useState(false);
  return (
    <button
      type="button"
      disabled={bekle}
      aria-label={`${ad} sınavını takvimden sil`}
      onClick={async () => {
        if (!confirm(`${ad} takvimden silinsin mi? Bu sınava ait plan da kaldırılır.`)) return;
        setBekle(true);
        await istek(`/api/takvim?id=${id}`, "DELETE");
        router.refresh();
      }}
      className="rounded-full p-1.5 text-slate-400 transition hover:bg-yuzey/60 hover:text-pembe-koyu disabled:opacity-50"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>
    </button>
  );
}

const TIP_STIL: Record<string, { ikon: IkonAdi; zemin: string; yazi: string; etiket: string }> = {
  konu: { ikon: "kitap", zemin: "bg-mavi-100", yazi: "text-mavi-700", etiket: "Konu" },
  test: { ikon: "kalem", zemin: "bg-mavi-100", yazi: "text-mavi-700", etiket: "Test" },
  tekrar: { ikon: "yenile", zemin: "bg-nane", yazi: "text-nane-koyu", etiket: "Tekrar" },
  deneme: { ikon: "hedef", zemin: "bg-seftali", yazi: "text-seftali-koyu", etiket: "Deneme" },
  defter: { ikon: "uyari", zemin: "bg-limon", yazi: "text-limon-koyu", etiket: "Defter" },
} as const;

export type GorevGorunum = {
  anahtar: string; tip: keyof typeof TIP_STIL; baslik: string; aciklama: string; dersAdi: string; href: string; sureDk: number; tamam: boolean; otomatik: boolean; bugun: boolean;
};

export function GorevSatiri({ g }: { g: GorevGorunum }) {
  const router = useRouter();
  const [tamam, setTamam] = useState(g.tamam);
  const [bekle, setBekle] = useState(false);
  const s = TIP_STIL[g.tip];
  const elleIsaretlenebilir = !g.otomatik && g.tip !== "defter";
  return (
    <li className={`flex items-center gap-3 rounded-2xl border border-mavi-100 bg-yuzey p-3 transition sm:gap-4 ${tamam ? "opacity-60" : ""}`}>
      <button
        type="button"
        disabled={bekle || !elleIsaretlenebilir}
        aria-pressed={tamam}
        aria-label={tamam ? "Tamamlanmadı olarak işaretle" : "Tamamlandı olarak işaretle"}
        title={g.otomatik ? "Sistem tamamladığını algıladı" : g.tip === "defter" ? "Tekrar sınavını çözünce otomatik tamamlanır" : undefined}
        onClick={async () => {
          setBekle(true);
          const yeni = !tamam;
          setTamam(yeni);
          const r = await istek("/api/plan", "POST", { anahtar: g.anahtar, tamam: yeni });
          if (!r.ok) setTamam(!yeni);
          setBekle(false);
          router.refresh();
        }}
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 text-sm font-bold transition ${tamam ? "border-nane-koyu bg-nane-koyu text-white" : "border-mavi-200 text-transparent hover:border-mavi-400"} disabled:cursor-default`}
      >
        ✓
      </button>
      <span aria-hidden className={`hidden h-10 w-10 shrink-0 place-items-center rounded-xl sm:grid ${s.zemin} ${s.yazi}`}><Ikon ad={s.ikon} /></span>
      <div className="min-w-0 flex-1">
        <p className={`font-bold ${tamam ? "line-through decoration-2" : ""}`}>{g.baslik}</p>
        <p className="truncate text-sm text-slate-600">
          <span className={`mr-1 font-semibold ${s.yazi}`}>{s.etiket}</span>· {g.dersAdi}{g.aciklama ? ` · ${g.aciklama}` : ""} · ~{g.sureDk} dk
          {g.otomatik && tamam && <span className="ml-1 font-semibold text-nane-koyu">· otomatik algılandı</span>}
        </p>
      </div>
      {!tamam && g.bugun && <Link href={g.href} className="btn-cerceve shrink-0 px-4 py-1.5 text-sm">Başla</Link>}
      {!tamam && !g.bugun && <Link href={g.href} className="shrink-0 text-sm font-bold text-mavi-600 hover:underline">Aç</Link>}
    </li>
  );
}
