"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

/** Yabancı kimlik servisi (NVİ) yanıt veremediği için doğrulanamamış kayıtlar */
export default function KimlikIncelemesi({ liste }: { liste: { id: string; ad: string; universite: string }[] }) {
  const router = useRouter();
  const [bekle, setBekle] = useState("");
  if (!liste.length) return null;
  return (
    <div className="kart border-2 border-limon-koyu/30">
      <p className="font-bold">⚠ Kimliği elle kontrol edilmesi gereken kayıtlar</p>
      <p className="mt-1 text-sm text-slate-600">Bu yabancı uyruklu öğrenciler kayıt olurken NVİ servisi yanıt veremedi; kayıtları açıldı. Öğrenciden kimlik/ikamet belgesi isteyip kontrol edebilirsin.</p>
      <ul className="mt-3 divide-y divide-mavi-100 text-sm">
        {liste.map((k) => (
          <li key={k.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
            <Link href={`/admin/ogrenciler/${k.id}`} className="font-semibold hover:underline">{k.ad} <span className="font-normal text-slate-500">· {k.universite}</span></Link>
            <button type="button" disabled={bekle === k.id} className="btn-cerceve px-3 py-1 text-xs" onClick={async () => {
              setBekle(k.id);
              await fetch("/api/admin/kimlik", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: k.id }) });
              router.refresh(); setBekle("");
            }}>✓ Kontrol ettim</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
