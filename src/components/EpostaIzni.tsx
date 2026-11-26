"use client";

import { useState } from "react";

/** Hesabım: duyuru / kampanya e-postası izni */
export default function EpostaIzni({ ilk }: { ilk: boolean }) {
  const [izin, setIzin] = useState(ilk);
  const [bekle, setBekle] = useState(false);
  return (
    <div className="kart mt-6 flex flex-wrap items-center justify-between gap-4">
      <div className="min-w-0">
        <p className="font-bold">E-posta ile duyurular</p>
        <p className="mt-1 text-sm text-slate-500">Kampanya, indirim ve yeni içerik duyuruları. Şifre sıfırlama gibi hesap e-postaları bu ayardan etkilenmez.</p>
      </div>
      <button type="button" role="switch" aria-checked={izin} aria-label="E-posta ile duyurular" disabled={bekle}
        onClick={async () => {
          setBekle(true);
          const r = await fetch("/api/profil/izin", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ izin: !izin }) });
          if (r.ok) setIzin(!izin);
          setBekle(false);
        }}
        className={`relative h-8 w-14 shrink-0 rounded-full transition ${izin ? "bg-mavi-500" : "bg-mavi-100"}`}>
        <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-[left] ${izin ? "left-7" : "left-1"}`} />
      </button>
    </div>
  );
}
