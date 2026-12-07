"use client";

import { useRouter } from "next/navigation";
import Ikon from "@/components/Ikon";
import { useState } from "react";
import { Uyari } from "@/components/FormKutusu";

type Durum = { tur: "hata" | "basari"; m: string } | null;

async function gonder(url: string, method: string, govde: unknown) {
  const r = await fetch(url, { method, headers: { "content-type": "application/json" }, body: JSON.stringify(govde) });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok, hata: j.hata as string | undefined };
}

export default function ProfilFormlari({ universite, bolumAdi, sinif, enFazlaSinif }: { universite: string; bolumAdi: string; sinif: number; enFazlaSinif: number }) {
  const router = useRouter();
  const [okul, setOkul] = useState({ sinif: String(sinif) });
  const [okulDurum, setOkulDurum] = useState<Durum>(null);
  const [sifre, setSifre] = useState({ eski: "", yeni: "", yeni2: "" });
  const [sifreDurum, setSifreDurum] = useState<Durum>(null);
  const [sil, setSil] = useState({ acik: false, sifre: "", onay: "" });
  const [silDurum, setSilDurum] = useState<Durum>(null);

  return (
    <div className="mt-6 space-y-6">
      <form className="kart" onSubmit={async (e) => {
        e.preventDefault();
        if (Number(okul.sinif) === sinif) return setOkulDurum({ tur: "hata", m: "Sınıfın zaten bu." });
        if (!confirm(`Sınıfın ${okul.sinif}. sınıf olarak güncellenecek. Sınıf sonradan geri alınamaz. Emin misin?`)) return;
        const r = await gonder("/api/profil", "PATCH", { sinif: Number(okul.sinif) });
        setOkulDurum(r.ok ? { tur: "basari", m: "Sınıfın güncellendi." } : { tur: "hata", m: r.hata ?? "Kaydedilemedi." });
        if (r.ok) router.refresh();
      }}>
        <p className="font-bold">Okul bilgileri</p>
        <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          <div><dt className="text-slate-500">Üniversite</dt><dd className="font-semibold">{universite} <Ikon ad="kilit" boyut={14} className="align-[-2px] text-slate-500" /></dd></div>
          <div><dt className="text-slate-500">Bölüm</dt><dd className="font-semibold">{bolumAdi} <Ikon ad="kilit" boyut={14} className="align-[-2px] text-slate-500" /></dd></div>
        </dl>
        <div className="mt-4 flex flex-wrap items-end gap-3">
          <label className="text-sm font-semibold">Sınıf
            <select value={okul.sinif} onChange={(e) => setOkul({ ...okul, sinif: e.target.value })} className="giris-alani mt-1 w-40">
              {Array.from({ length: enFazlaSinif }, (_, i) => i + 1).filter((x) => x >= sinif).map((x) => <option key={x} value={x}>{x}. sınıf</option>)}
            </select>
          </label>
          <button disabled={Number(okul.sinif) === sinif} className="btn-ana py-2">Sınıfımı güncelle</button>
        </div>
        <p className="mt-3 text-xs text-slate-500">Üniversite ve bölüm kayıtta bir kez seçilir, sonradan değiştirilemez. Sınıfını yeni öğretim yılında ileri alabilirsin. Yanlış bir bilgi varsa destek ile iletişime geç.</p>
        {okulDurum && <div className="mt-3"><Uyari tur={okulDurum.tur}>{okulDurum.m}</Uyari></div>}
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
