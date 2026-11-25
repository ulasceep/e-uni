"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function KampusDugmeleri({ hedefId }: { hedefId: string }) {
  const router = useRouter();
  const [bekle, setBekle] = useState(false);
  const yap = async (islem: "yayinla" | "sil") => {
    if (islem === "sil" && !confirm("İçerik kalıcı olarak silinsin mi?")) return;
    setBekle(true);
    await fetch("/api/admin/kampus", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ islem, hedefId }) });
    router.refresh();
    setBekle(false);
  };
  return (
    <div className="flex gap-2">
      <button type="button" disabled={bekle} onClick={() => yap("yayinla")} className="btn-cerceve px-4 py-1.5 text-sm">✓ Yayınla</button>
      <button type="button" disabled={bekle} onClick={() => yap("sil")} className="rounded-full bg-pembe px-4 py-1.5 text-sm font-bold text-pembe-koyu transition hover:brightness-95 disabled:opacity-50">🗑 Sil</button>
    </div>
  );
}
