"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type Istek = { tur: "universite" | "bolum"; ad: string; duzey: string | null; ogrenci: number; universiteler: string[] };

/** Öğrencilerin listede bulamayıp kendisi yazdığı üniversite ve bölümler */
export default function KatalogIstekleri({ istekler }: { istekler: Istek[] }) {
  const router = useRouter();
  const [bekle, setBekle] = useState("");
  return (
    <div className="kart">
      <p className="font-bold">Listede olmayan üniversite / bölüm bildirimleri</p>
      <p className="mt-1 text-sm text-slate-500">Öğrenciler kayıtta “listede yok” diyerek bunları yazdı. Kataloğa eklenmesi için bana iletin; eklenince “Eklendi” deyin.</p>
      {istekler.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">Bekleyen bildirim yok. ✓</p>
      ) : (
        <ul className="mt-3 divide-y divide-mavi-100">
          {istekler.map((i) => (
            <li key={i.tur + i.ad} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm">
              <span className="min-w-0">
                <span className={`etiket mr-2 ${i.tur === "universite" ? "bg-mavi-100 text-mavi-700" : "bg-nane text-nane-koyu"}`}>{i.tur === "universite" ? "Üniversite" : i.duzey === "onlisans" ? "Önlisans" : "Lisans"}</span>
                <b>{i.ad}</b>
                <span className="text-slate-500"> · {i.ogrenci} öğrenci{i.universiteler.length ? ` · ${i.universiteler.slice(0, 2).join(", ")}${i.universiteler.length > 2 ? "…" : ""}` : ""}</span>
              </span>
              <button type="button" disabled={bekle === i.ad} className="btn-cerceve px-3 py-1 text-xs"
                onClick={async () => {
                  setBekle(i.ad);
                  await fetch("/api/admin/katalog", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ tur: i.tur, ad: i.ad }) });
                  router.refresh();
                  setBekle("");
                }}>✓ Eklendi</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
