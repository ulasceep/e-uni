"use client";

import { useRouter } from "next/navigation";
import Ikon from "@/components/Ikon";
import { useState } from "react";

type Oturum = { id: string; cihaz: string; son: string; buCihaz: boolean };

/** Hesabım: hesabın açık olduğu cihazlar ve "diğer cihazlardan çık" */
export default function AcikOturumlar({ oturumlar, sinir, admin }: { oturumlar: Oturum[]; sinir: number; admin: boolean }) {
  const router = useRouter();
  const [bekle, setBekle] = useState(false);
  const [mesaj, setMesaj] = useState("");
  const digerleri = oturumlar.filter((o) => !o.buCihaz).length;
  return (
    <div className="kart mt-6">
      <p className="font-bold">Açık oturumlar</p>
      <p className="mt-1 text-sm text-slate-500">
        {admin ? "Yönetici hesabında cihaz sınırı yoktur." : `Hesabın aynı anda en fazla ${sinir} cihazda açık kalabilir. Yeni bir cihazdan giriş yapılınca en eski oturum kapanır.`}
      </p>
      <ul className="mt-3 divide-y divide-mavi-100 text-sm">
        {oturumlar.map((o) => (
          <li key={o.id} className="flex items-center justify-between gap-3 py-2.5">
            <span className="flex items-center gap-2">
              <Ikon ad={/iPhone|Android|iPad/.test(o.cihaz) ? "telefon" : "bilgisayar"} className="text-slate-500" />
              <span><b>{o.cihaz}</b>{o.buCihaz && <span className="etiket ml-2 bg-nane text-nane-koyu">Bu cihaz</span>}</span>
            </span>
            <span className="text-xs text-slate-500">Son: {new Date(o.son).toLocaleString("tr-TR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" })}</span>
          </li>
        ))}
      </ul>
      {digerleri > 0 && (
        <button type="button" disabled={bekle} className="btn-cerceve mt-3 py-2 text-sm" onClick={async () => {
          setBekle(true);
          const r = await fetch("/api/oturumlar", { method: "DELETE" });
          setMesaj(r.ok ? "Diğer cihazlardan çıkış yapıldı." : "İşlem yapılamadı, tekrar dene.");
          setBekle(false); router.refresh();
        }}>{bekle ? "Çıkış yapılıyor…" : `Diğer ${digerleri} cihazdan çıkış yap`}</button>
      )}
      {mesaj && <p role="status" className="mt-2 text-sm text-nane-koyu">{mesaj}</p>}
    </div>
  );
}
