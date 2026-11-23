"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Uyari } from "@/components/FormKutusu";

export default function OgrenciIslemleri({ kullaniciId, rol, aktif, paketler }: { kullaniciId: string; rol: string; aktif: boolean; paketler: { id: string; ad: string }[] }) {
  const router = useRouter();
  const [paket, setPaket] = useState(paketler[0]?.id ?? "");
  const [durum, setDurum] = useState<{ tur: "hata" | "basari"; m: string } | null>(null);
  const [bekle, setBekle] = useState(false);

  async function istek(url: string, govde: unknown, basari: (j: { bitis?: string }) => string, onay?: string) {
    if (onay && !confirm(onay)) return;
    setBekle(true);
    setDurum(null);
    const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(govde) });
    const j = await r.json().catch(() => ({}));
    setBekle(false);
    setDurum(r.ok ? { tur: "basari", m: basari(j) } : { tur: "hata", m: j.hata ?? "İşlem başarısız." });
    if (r.ok) router.refresh();
  }

  return (
    <div className="kart space-y-5">
      <div>
        <p className="font-bold">Manuel üyelik ver</p>
        <p className="text-xs text-slate-500">Havale/EFT ödemeleri için. Mevcut üyeliğin sonuna eklenir.</p>
        <div className="mt-2 flex gap-2">
          <select value={paket} onChange={(e) => setPaket(e.target.value)} className="giris-alani" aria-label="Paket">
            {paketler.map((p) => <option key={p.id} value={p.id}>{p.ad}</option>)}
          </select>
          <button disabled={bekle || !paket} onClick={() => istek("/api/admin/uyelik", { kullaniciId, paket }, (j) => `Üyelik tanımlandı. Bitiş: ${new Date(j.bitis!).toLocaleDateString("tr-TR")}`)} className="btn-ana shrink-0 px-4 py-2 text-sm">Ver</button>
        </div>
      </div>
      {aktif && (
        <button disabled={bekle} onClick={() => istek("/api/admin/ogrenci", { islem: "uyelik-bitir", kullaniciId }, () => "Üyelik sonlandırıldı.", "Bu öğrencinin aktif ve sıradaki tüm üyelikleri şimdi sonlandırılacak. Emin misin?")} className="btn-cerceve w-full border-pembe-koyu/30 py-2 text-sm text-pembe-koyu hover:bg-pembe">
          Üyeliği sonlandır
        </button>
      )}
      <button disabled={bekle} onClick={() => istek("/api/admin/ogrenci", { islem: "rol", kullaniciId, rol: rol === "admin" ? "ogrenci" : "admin" }, () => "Rol güncellendi.", rol === "admin" ? "Yönetici yetkisi kaldırılsın mı?" : "Bu kişi yönetici yapılsın mı? Tüm öğrenci ve ödeme bilgilerine erişebilecek.")} className="btn-cerceve w-full py-2 text-sm">
        {rol === "admin" ? "Yönetici yetkisini kaldır" : "Yönetici yap"}
      </button>
      {durum && <Uyari tur={durum.tur}>{durum.m}</Uyari>}
    </div>
  );
}
