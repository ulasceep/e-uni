"use client";

import Link from "next/link";
import { useState } from "react";
import { Uyari } from "@/components/FormKutusu";

const UNIVERSITELER = [
  "İstanbul Teknik Üniversitesi", "Orta Doğu Teknik Üniversitesi", "Boğaziçi Üniversitesi", "Yıldız Teknik Üniversitesi", "Hacettepe Üniversitesi",
  "Ankara Üniversitesi", "Ege Üniversitesi", "Dokuz Eylül Üniversitesi", "Gazi Üniversitesi", "İstanbul Üniversitesi-Cerrahpaşa",
  "Marmara Üniversitesi", "Karadeniz Teknik Üniversitesi", "Sakarya Üniversitesi", "Kocaeli Üniversitesi", "Selçuk Üniversitesi",
];

export default function KayitFormu({ bolumler }: { bolumler: { id: string; ad: string }[] }) {
  const yil = new Date().getFullYear();
  const [f, setF] = useState({ tc: "", ad: "", soyad: "", dogumYili: "", eposta: "", sifre: "", sifre2: "", universite: "", bolumId: "", sinif: "", kvkk: false });
  const [hata, setHata] = useState("");
  const [bekle, setBekle] = useState(false);
  const [epostaGonderildi, setEpostaGonderildi] = useState(false);
  const d = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value });

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    setHata("");
    if (!/^[1-9][0-9]{10}$/.test(f.tc)) return setHata("T.C. Kimlik No 11 haneli olmalı.");
    if (f.sifre !== f.sifre2) return setHata("Şifreler eşleşmiyor.");
    if (!f.bolumId) return setHata("Bölümünü seç.");
    if (!f.kvkk) return setHata("Devam etmek için KVKK aydınlatma metnini onaylamalısın.");
    setBekle(true);
    const r = await fetch("/api/kayit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        tc: f.tc, ad: f.ad, soyad: f.soyad, dogumYili: Number(f.dogumYili), eposta: f.eposta, sifre: f.sifre,
        universite: f.universite, bolumId: f.bolumId, sinif: Number(f.sinif), kvkk: f.kvkk,
      }),
    });
    const j = await r.json().catch(() => ({ hata: "Sunucu yanıtı okunamadı." }));
    setBekle(false);
    if (!r.ok) return setHata(j.hata ?? "Kayıt yapılamadı.");
    if (j.durum === "giris") window.location.assign("/uyelik");
    else setEpostaGonderildi(true);
  }

  if (epostaGonderildi) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-5xl">📬</p>
        <p className="text-lg font-bold">Neredeyse bitti!</p>
        <p className="text-slate-600"><b>{f.eposta}</b> adresine bir doğrulama bağlantısı gönderdik. Bağlantıya tıklayınca hesabın açılacak.</p>
        <Link href="/giris" className="btn-cerceve">Giriş sayfasına git</Link>
      </div>
    );
  }

  return (
    <form onSubmit={gonder} className="grid gap-4 sm:grid-cols-2">
      <p className="text-xs font-bold uppercase tracking-wider text-mavi-500 sm:col-span-2">Kimlik bilgileri</p>
      <label className="block text-sm font-bold sm:col-span-2">T.C. Kimlik No
        <input inputMode="numeric" autoComplete="off" maxLength={11} required value={f.tc} onChange={(e) => setF({ ...f, tc: e.target.value.replace(/\D/g, "") })} className="giris-alani mt-1 tracking-widest" />
      </label>
      <label className="block text-sm font-bold">Ad <span className="font-normal text-slate-500">(kimlikteki gibi)</span>
        <input autoComplete="given-name" required value={f.ad} onChange={d("ad")} className="giris-alani mt-1" />
      </label>
      <label className="block text-sm font-bold">Soyad
        <input autoComplete="family-name" required value={f.soyad} onChange={d("soyad")} className="giris-alani mt-1" />
      </label>
      <label className="block text-sm font-bold">Doğum yılı
        <input type="number" inputMode="numeric" min={yil - 80} max={yil - 15} required value={f.dogumYili} onChange={d("dogumYili")} className="giris-alani mt-1" />
      </label>
      <div />

      <p className="mt-2 text-xs font-bold uppercase tracking-wider text-mavi-500 sm:col-span-2">Okul bilgileri</p>
      <label className="block text-sm font-bold sm:col-span-2">Üniversite
        <input list="universiteler" required value={f.universite} onChange={d("universite")} className="giris-alani mt-1" placeholder="Yazmaya başla…" />
        <datalist id="universiteler">{UNIVERSITELER.map((u) => <option key={u} value={u} />)}</datalist>
      </label>
      <label className="block text-sm font-bold">Bölüm
        <select required value={f.bolumId} onChange={d("bolumId")} className="giris-alani mt-1">
          <option value="">Seç…</option>
          {bolumler.map((b) => <option key={b.id} value={b.id}>{b.ad}</option>)}
        </select>
      </label>
      <label className="block text-sm font-bold">Sınıf
        <select required value={f.sinif} onChange={d("sinif")} className="giris-alani mt-1">
          <option value="">Seç…</option>
          {[1, 2, 3, 4].map((s) => <option key={s} value={s}>{s}. sınıf</option>)}
        </select>
      </label>
      <p className="rounded-2xl bg-limon px-4 py-2.5 text-xs text-limon-koyu sm:col-span-2">⚠ Bölüm seçimi <b>sadece bir kez</b> yapılır ve sonradan değiştirilemez. Üyeliğin seçtiğin bölümün tüm derslerini kapsar.</p>

      <p className="mt-2 text-xs font-bold uppercase tracking-wider text-mavi-500 sm:col-span-2">Hesap bilgileri</p>
      <label className="block text-sm font-bold sm:col-span-2">E-posta
        <input type="email" autoComplete="email" required value={f.eposta} onChange={d("eposta")} className="giris-alani mt-1" />
      </label>
      <label className="block text-sm font-bold">Şifre <span className="font-normal text-slate-500">(en az 8 karakter)</span>
        <input type="password" autoComplete="new-password" minLength={8} required value={f.sifre} onChange={d("sifre")} className="giris-alani mt-1" />
      </label>
      <label className="block text-sm font-bold">Şifre (tekrar)
        <input type="password" autoComplete="new-password" minLength={8} required value={f.sifre2} onChange={d("sifre2")} className="giris-alani mt-1" />
      </label>

      <label className="flex items-start gap-3 text-sm sm:col-span-2">
        <input type="checkbox" checked={f.kvkk} onChange={d("kvkk")} className="mt-1 h-4 w-4 accent-mavi-500" />
        <span><Link href="/kvkk" target="_blank" className="font-bold text-mavi-600 underline">KVKK Aydınlatma Metni</Link>&apos;ni okudum; kimlik bilgilerimin doğrulama amacıyla NVİ&apos;ye iletilmesini ve işlenmesini kabul ediyorum.</span>
      </label>

      {hata && <div className="sm:col-span-2"><Uyari tur="hata">{hata}</Uyari></div>}
      <button disabled={bekle} className="btn-ana sm:col-span-2">{bekle ? "Kimlik doğrulanıyor…" : "Üye ol"}</button>
      <p className="text-center text-sm text-slate-600 sm:col-span-2">Zaten hesabın var mı? <Link href="/giris" className="font-bold text-mavi-600 hover:underline">Giriş yap</Link></p>
    </form>
  );
}
