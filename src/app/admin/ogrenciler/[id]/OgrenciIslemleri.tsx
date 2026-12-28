"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Uyari } from "@/components/FormKutusu";
import AramaliSecim from "@/components/AramaliSecim";

export default function OgrenciIslemleri({ kullaniciId, rol, aktif, dersKilitli, paketler, okul, universiteler, bolumler }: {
  kullaniciId: string; rol: string; aktif: boolean; dersKilitli: boolean; paketler: { id: string; ad: string }[];
  okul: { universite: string; bolumId: string; sinif: number }; universiteler: string[]; bolumler: { id: string; ad: string }[];
}) {
  const router = useRouter();
  const [duzelt, setDuzelt] = useState<null | { universite: string; bolumId: string; sinif: string }>(null);
  const [paket, setPaket] = useState("");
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
            <option value="">Paket seç</option>
            {paketler.map((p) => <option key={p.id} value={p.id}>{p.ad}</option>)}
          </select>
          <button disabled={bekle || !paket} onClick={() => istek("/api/admin/uyelik", { kullaniciId, paket }, (j) => `Üyelik tanımlandı. Bitiş: ${new Date(j.bitis!).toLocaleDateString("tr-TR")}`)} className="btn-ana shrink-0 px-4 py-2 text-sm">Ver</button>
        </div>
      </div>
      {dersKilitli && (
        <button disabled={bekle} onClick={() => istek("/api/admin/ogrenci", { islem: "ders-secimi-ac", kullaniciId }, () => "Ders seçimi açıldı; öğrenci derslerini yeniden seçebilir.", "Öğrenci dönemlik paketinin derslerini yeniden seçebilecek. Emin misin?")} className="btn-cerceve w-full py-2 text-sm">
          Ders seçimini aç
        </button>
      )}
      {aktif && (
        <button disabled={bekle} onClick={() => istek("/api/admin/ogrenci", { islem: "uyelik-bitir", kullaniciId }, () => "Üyelik sonlandırıldı.", "Bu öğrencinin aktif ve sıradaki tüm üyelikleri şimdi sonlandırılacak. Emin misin?")} className="btn-cerceve w-full border-pembe-koyu/30 py-2 text-sm text-pembe-koyu hover:bg-pembe">
          Üyeliği sonlandır
        </button>
      )}
      <button disabled={bekle} onClick={() => istek("/api/admin/ogrenci", { islem: "rol", kullaniciId, rol: rol === "admin" ? "ogrenci" : "admin" }, () => "Rol güncellendi.", rol === "admin" ? "Yönetici yetkisi kaldırılsın mı?" : "Bu kişi yönetici yapılsın mı? Tüm öğrenci ve ödeme bilgilerine erişebilecek.")} className="btn-cerceve w-full py-2 text-sm">
        {rol === "admin" ? "Yönetici yetkisini kaldır" : "Yönetici yap"}
      </button>
      <div className="border-t border-mavi-100 pt-4">
        <p className="font-bold">Okul bilgisini düzelt</p>
        <p className="text-xs text-slate-500">Öğrenci üniversite, bölüm ve sınıfını kayıttan sonra değiştiremez. Yanlış girdiyse buradan düzelt.</p>
        {!duzelt ? (
          <button type="button" onClick={() => setDuzelt({ universite: okul.universite, bolumId: okul.bolumId, sinif: String(okul.sinif) })} className="btn-cerceve mt-2 w-full py-2 text-sm">Düzenle</button>
        ) : (
          <div className="mt-2 space-y-2">
            <AramaliSecim etiket="Üniversite" deger={universiteler.includes(duzelt.universite) ? duzelt.universite : ""} degistir={(v) => v && setDuzelt({ ...duzelt, universite: v })}
              secenekler={(universiteler.includes(duzelt.universite) ? universiteler : [duzelt.universite, ...universiteler]).map((u) => ({ deger: u, ad: u }))} yerTutucu={duzelt.universite} />
            <AramaliSecim etiket="Bölüm" deger={duzelt.bolumId} degistir={(v) => v && setDuzelt({ ...duzelt, bolumId: v })} secenekler={bolumler.map((b) => ({ deger: b.id, ad: b.ad }))} />
            <label className="block text-sm font-semibold">Sınıf
              <select value={duzelt.sinif} onChange={(e) => setDuzelt({ ...duzelt, sinif: e.target.value })} className="giris-alani mt-1">
                {[1, 2, 3, 4, 5, 6].map((x) => <option key={x} value={x}>{x}. sınıf</option>)}
              </select>
            </label>
            <div className="flex gap-2">
              <button type="button" disabled={bekle} onClick={() => istek("/api/admin/ogrenci", { islem: "okul", kullaniciId, universite: duzelt.universite, bolumId: duzelt.bolumId, sinif: Number(duzelt.sinif) }, () => { setDuzelt(null); return "Okul bilgisi düzeltildi."; }, "Öğrencinin okul bilgisi değiştirilecek. Kampüs'te göreceği okul da değişir. Emin misin?")} className="btn-ana flex-1 py-2 text-sm">Kaydet</button>
              <button type="button" onClick={() => setDuzelt(null)} className="btn-cerceve py-2 text-sm">Vazgeç</button>
            </div>
          </div>
        )}
      </div>
      {durum && <Uyari tur={durum.tur}>{durum.m}</Uyari>}
    </div>
  );
}
