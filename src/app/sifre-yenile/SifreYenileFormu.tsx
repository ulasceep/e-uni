"use client";

import Link from "next/link";
import { useState } from "react";
import { Uyari } from "@/components/FormKutusu";
import SifreAlani from "@/components/SifreAlani";

export default function SifreYenileFormu() {
  const [s1, setS1] = useState("");
  const [s2, setS2] = useState("");
  const [durum, setDurum] = useState<{ tur: "hata" | "basari"; m: string } | null>(null);

  async function gonder(e: React.FormEvent) {
    e.preventDefault();
    if (s1 !== s2) return setDurum({ tur: "hata", m: "Şifreler eşleşmiyor." });
    const r = await fetch("/api/sifre-yenile", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sifre: s1 }) });
    setDurum(r.ok ? { tur: "basari", m: "Şifren güncellendi." } : { tur: "hata", m: (await r.json().catch(() => ({}))).hata ?? "Güncellenemedi." });
  }

  if (durum?.tur === "basari") return <div className="space-y-4"><Uyari tur="basari">{durum.m}</Uyari><Link href="/panel" className="btn-ana w-full">Panele git</Link></div>;
  return (
    <form onSubmit={gonder} className="space-y-4">
      <label className="block text-sm font-bold">Yeni şifre<SifreAlani autoComplete="new-password" minLength={8} required value={s1} onChange={(e) => setS1(e.target.value)} className="mt-1" /></label>
      <label className="block text-sm font-bold">Yeni şifre (tekrar)<SifreAlani autoComplete="new-password" minLength={8} required value={s2} onChange={(e) => setS2(e.target.value)} className="mt-1" /></label>
      {durum && <Uyari tur={durum.tur}>{durum.m}</Uyari>}
      <button className="btn-ana w-full">Kaydet</button>
    </form>
  );
}
