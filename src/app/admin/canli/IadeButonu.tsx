"use client";

import { useRouter } from "next/navigation";

/** PayTR panelinden iadeyi yaptıktan sonra ödemeyi "İade edildi" diye işaretler */
export default function IadeButonu({ siparisNo }: { siparisNo: string }) {
  const router = useRouter();
  async function isaretle() {
    if (!confirm(`${siparisNo} siparişinin iadesini PayTR'de yaptın mı? İşaretlenince listeden çıkar ve gelirden düşülür.`)) return;
    const r = await fetch("/api/admin/canli", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ islem: "iade", siparisNo }) }).catch(() => null);
    const j = await r?.json().catch(() => null);
    if (!r?.ok) return alert(j?.hata ?? "İşlem yapılamadı.");
    router.refresh();
  }
  return <button onClick={isaretle} className="btn-cerceve whitespace-nowrap px-3 py-1 text-xs">İade edildi</button>;
}
