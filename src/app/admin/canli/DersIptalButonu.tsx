"use client";

import { useRouter } from "next/navigation";

/** Yönetici, henüz başlamamış tek bir canlı dersi iptal eder (ödeyenler iade listesine düşer) */
export default function DersIptalButonu({ id, baslik }: { id: string; baslik: string }) {
  const router = useRouter();
  async function iptal() {
    if (!confirm(`"${baslik}" dersi iptal edilsin mi? Kayıtlı öğrencilere e-posta gider, ödemeleri iade listesine düşer.`)) return;
    const r = await fetch("/api/admin/canli", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ islem: "dersIptal", id }) }).catch(() => null);
    const j = await r?.json().catch(() => null);
    if (!r?.ok) return alert(j?.hata ?? "İşlem yapılamadı.");
    router.refresh();
  }
  return <button onClick={iptal} className="text-xs font-semibold text-red-600 hover:underline">İptal et</button>;
}
