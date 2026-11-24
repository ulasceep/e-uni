"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

async function gonder(url: string, govde: unknown) {
  const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(govde) });
  const j = await r.json().catch(() => ({ hata: "Sunucu yanıtı okunamadı." }));
  return { ok: r.ok, j };
}

/** Defterdeki açık sorulardan tekrar sınavı başlatır */
export function TekrarDugmesi({ dersId, adet, vurgulu = true }: { dersId: string; adet: number; vurgulu?: boolean }) {
  const router = useRouter();
  const [bekle, setBekle] = useState(false);
  const [hata, setHata] = useState("");
  return (
    <div>
      <button
        type="button"
        disabled={bekle}
        onClick={async () => {
          setBekle(true);
          setHata("");
          const { ok, j } = await gonder("/api/yanlislar/sinav", { dersId });
          if (ok) router.push(`/sinav/${j.id}`);
          else {
            setHata(j.hata ?? "Tekrar sınavı başlatılamadı.");
            setBekle(false);
          }
        }}
        className={`${vurgulu ? "btn-ana" : "btn-cerceve"} px-5 py-2 text-sm`}
      >
        {bekle ? "Hazırlanıyor…" : `Tekrar et · ${Math.min(adet, 20)} soru`}
      </button>
      {hata && <p role="alert" className="mt-2 text-sm text-pembe-koyu">{hata}</p>}
    </div>
  );
}

/** Soruyu "öğrendim" diye defterden çıkarır ya da geri koyar */
export function OgrendimDugmesi({ soruId, ogrenildi }: { soruId: string; ogrenildi: boolean }) {
  const router = useRouter();
  const [bekle, setBekle] = useState(false);
  return (
    <button
      type="button"
      disabled={bekle}
      onClick={async () => {
        setBekle(true);
        await gonder("/api/yanlislar/isaretle", { soruId, ogrenildi: !ogrenildi });
        router.refresh();
        setBekle(false);
      }}
      className="rounded-full border-2 border-mavi-100 px-3 py-1 text-xs font-bold text-mavi-700 transition hover:border-mavi-300 hover:bg-mavi-50 disabled:opacity-50"
    >
      {bekle ? "…" : ogrenildi ? "↺ Deftere geri koy" : "✓ Öğrendim"}
    </button>
  );
}
