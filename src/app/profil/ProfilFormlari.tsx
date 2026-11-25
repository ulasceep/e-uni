"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Uyari } from "@/components/FormKutusu";
import AramaliSecim from "@/components/AramaliSecim";

type Durum = { tur: "hata" | "basari"; m: string } | null;

async function gonder(url: string, method: string, govde: unknown) {
  const r = await fetch(url, { method, headers: { "content-type": "application/json" }, body: JSON.stringify(govde) });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok, hata: j.hata as string | undefined };
}

export default function ProfilFormlari({ universite, sinif, enFazlaSinif, universiteler }: { universite: string; sinif: number; enFazlaSinif: number; universiteler: string[] }) {
  const router = useRouter();
  // Kayıtta "listede yok" ile yazılmış üniversite: yazı kutusunda gösterilir
  const [uniOzel, setUniOzel] = useState(!universiteler.includes(universite));
  const [okul, setOkul] = useState({ universite, sinif: String(sinif) });
  const universiteSecenekleri = useMemo(() => [...universiteler].sort((a, b) => a.localeCompare(b, "tr")).map((u) => ({ deger: u, ad: u })), [universiteler]);
  const [okulDurum, setOkulDurum] = useState<Durum>(null);
  const [sifre, setSifre] = useState({ eski: "", yeni: "", yeni2: "" });
  const [sifreDurum, setSifreDurum] = useState<Durum>(null);
  const [sil, setSil] = useState({ acik: false, sifre: "", onay: "" });
  const [silDurum, setSilDurum] = useState<Durum>(null);

  return (
    <div className="mt-6 space-y-6">
      <form className="kart grid gap-3 sm:grid-cols-[1fr_160px]" onSubmit={async (e) => {
        e.preventDefault();
        if (!okul.universite.trim()) return setOkulDurum({ tur: "hata", m: uniOzel ? "Üniversitenin adını yaz." : "Üniversiteni listeden seç." });
        const r = await gonder("/api/profil", "PATCH", { universite: okul.universite.trim(), sinif: Number(okul.sinif), universiteOzel: uniOzel });
        setOkulDurum(r.ok ? { tur: "basari", m: "Bilgilerin güncellendi." } : { tur: "hata", m: r.hata ?? "Kaydedilemedi." });
        if (r.ok) router.refresh();
      }}>
        <p className="font-bold sm:col-span-2">Okul bilgileri</p>
        <div>
          {uniOzel ? (
            <label className="block text-sm font-semibold">Üniversite
              <input required minLength={5} maxLength={120} value={okul.universite} onChange={(e) => setOkul({ ...okul, universite: e.target.value })} className="giris-alani mt-1" />
            </label>
          ) : (
            <AramaliSecim etiket="Üniversite" zorunlu deger={okul.universite} degistir={(v) => setOkul({ ...okul, universite: v })} secenekler={universiteSecenekleri} yerTutucu="Üniversiteni yaz"
              etiketYani={<button type="button" onClick={() => { setUniOzel(true); setOkul({ ...okul, universite: "" }); }} className="text-xs font-bold text-mavi-600 hover:underline">Listede yok</button>}
              bosEylem={{ ad: "Üniversitem listede yok, adını yazacağım", tikla: () => { setUniOzel(true); setOkul({ ...okul, universite: "" }); } }} />
          )}
          {uniOzel && (
            <button type="button" onClick={() => { setUniOzel(false); setOkul({ ...okul, universite: "" }); }} className="mt-1.5 text-xs font-bold text-mavi-600 hover:underline">← Listeden seç</button>
          )}
        </div>
        <label className="text-sm font-semibold">Sınıf
          <select value={okul.sinif} onChange={(e) => setOkul({ ...okul, sinif: e.target.value })} className="giris-alani mt-1">{Array.from({ length: enFazlaSinif }, (_, i) => i + 1).map((s) => <option key={s} value={s}>{s}. sınıf</option>)}</select>
        </label>
        <div className="sm:col-span-2"><button className="btn-ana py-2">Kaydet</button></div>
        {okulDurum && <div className="sm:col-span-2"><Uyari tur={okulDurum.tur}>{okulDurum.m}</Uyari></div>}
      </form>

      <form className="kart grid gap-3 sm:grid-cols-3" onSubmit={async (e) => {
        e.preventDefault();
        if (sifre.yeni !== sifre.yeni2) return setSifreDurum({ tur: "hata", m: "Yeni şifreler eşleşmiyor." });
        const r = await gonder("/api/profil/sifre", "POST", { eski: sifre.eski, yeni: sifre.yeni });
        setSifreDurum(r.ok ? { tur: "basari", m: "Şifren değiştirildi." } : { tur: "hata", m: r.hata ?? "Değiştirilemedi." });
        if (r.ok) setSifre({ eski: "", yeni: "", yeni2: "" });
      }}>
        <p className="font-bold sm:col-span-3">Şifre değiştir</p>
        <label className="text-sm font-semibold">Mevcut şifre<input type="password" autoComplete="current-password" required value={sifre.eski} onChange={(e) => setSifre({ ...sifre, eski: e.target.value })} className="giris-alani mt-1" /></label>
        <label className="text-sm font-semibold">Yeni şifre<input type="password" autoComplete="new-password" minLength={8} required value={sifre.yeni} onChange={(e) => setSifre({ ...sifre, yeni: e.target.value })} className="giris-alani mt-1" /></label>
        <label className="text-sm font-semibold">Yeni şifre (tekrar)<input type="password" autoComplete="new-password" minLength={8} required value={sifre.yeni2} onChange={(e) => setSifre({ ...sifre, yeni2: e.target.value })} className="giris-alani mt-1" /></label>
        <div className="sm:col-span-3"><button className="btn-ana py-2">Şifreyi değiştir</button></div>
        {sifreDurum && <div className="sm:col-span-3"><Uyari tur={sifreDurum.tur}>{sifreDurum.m}</Uyari></div>}
      </form>

      <div className="kart border-pembe-koyu/20">
        <p className="font-bold text-pembe-koyu">Hesabı sil</p>
        <p className="mt-1 text-sm text-slate-600">Hesabın, sınav geçmişin ve kişisel verilerin kalıcı olarak silinir. Kalan üyelik süren iade edilmez. Ödeme kayıtları yasal zorunluluk nedeniyle kimliğinle ilişkisi kaldırılarak saklanır.</p>
        {!sil.acik ? (
          <button onClick={() => setSil({ ...sil, acik: true })} className="btn-cerceve mt-4 border-pembe-koyu/30 py-2 text-sm text-pembe-koyu hover:bg-pembe">Hesabımı silmek istiyorum</button>
        ) : (
          <form className="mt-4 grid gap-3 sm:grid-cols-2" onSubmit={async (e) => {
            e.preventDefault();
            const r = await gonder("/api/profil/sil", "POST", { sifre: sil.sifre, onay: sil.onay.trim().toLocaleUpperCase("tr-TR") });
            if (r.ok) return window.location.assign("/");
            setSilDurum({ tur: "hata", m: r.hata ?? "Silinemedi." });
          }}>
            <label className="text-sm font-semibold">Şifren<input type="password" autoComplete="current-password" required value={sil.sifre} onChange={(e) => setSil({ ...sil, sifre: e.target.value })} className="giris-alani mt-1" /></label>
            <label className="text-sm font-semibold">Onaylamak için <b>SİL</b> yaz<input required value={sil.onay} onChange={(e) => setSil({ ...sil, onay: e.target.value })} className="giris-alani mt-1" /></label>
            <div className="flex gap-2 sm:col-span-2">
              <button className="btn-ana bg-pembe-koyu py-2 hover:bg-pembe-koyu/90">Kalıcı olarak sil</button>
              <button type="button" onClick={() => setSil({ acik: false, sifre: "", onay: "" })} className="btn-cerceve py-2">Vazgeç</button>
            </div>
            {silDurum && <div className="sm:col-span-2"><Uyari tur={silDurum.tur}>{silDurum.m}</Uyari></div>}
          </form>
        )}
      </div>
    </div>
  );
}
