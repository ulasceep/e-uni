import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { bolumGetir, tumBolumler } from "@/lib/depo";
import { universiteler } from "@/lib/katalog";
import { tumPaketler } from "@/lib/paketler";
import { adminGerekli, tlYaz } from "@/lib/uyelik";
import { ogrenciDetay } from "@/lib/yonetim";
import OgrenciIslemleri from "./OgrenciIslemleri";

export const metadata: Metadata = { title: "Öğrenci · Yönetim · e-üni", robots: { index: false } };
const DURUM = { basarili: "bg-nane text-nane-koyu", bekliyor: "bg-limon text-limon-koyu", basarisiz: "bg-pembe text-pembe-koyu" } as Record<string, string>;

export default async function OgrenciSayfasi({ params }: { params: Promise<{ id: string }> }) {
  await adminGerekli();
  const { id } = await params;
  const o = await ogrenciDetay(id);
  if (!o) notFound();
  const [bolum, paketler, tumBolumlerListesi] = await Promise.all([bolumGetir(o.bolum_id), tumPaketler(), tumBolumler()]);
  const simdi = Date.now();
  return (
    <div className="space-y-6">
      <Link href="/admin/ogrenciler" className="text-sm font-bold text-mavi-600 hover:underline">← Öğrenciler</Link>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="kart">
          <h2 className="baslik text-2xl">{o.ad} {o.soyad} {o.rol === "admin" && <span className="etiket ml-1 align-middle bg-mavi-100 text-mavi-700">Yönetici</span>}</h2>
          <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            {[["E-posta", o.eposta], ["Bölüm", bolum?.ad ?? o.bolum_id], ["Sınıf", `${o.sinif}. sınıf`], ["Üniversite", o.universite], ["Doğum yılı", o.dogum_yili ? String(o.dogum_yili) : "— (henüz satın almadı)"], ["Kayıt", o.olusturulma.toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })], ["Çözülen sınav", String(o.sinav_sayisi)], ["Kimlik", !o.kimlikli ? "Doğrulanmadı (ilk satın almada yapılır)" : o.kimlik_inceleme ? "İncelemede" : o.yabanci ? "Yabancı uyruklu, doğrulandı (saklanmaz)" : "T.C. doğrulandı (saklanmaz)"]].map(([k, v]) => (
              <div key={k}><dt className="text-slate-500">{k}</dt><dd className="font-semibold">{v}</dd></div>
            ))}
          </dl>
        </div>
        <OgrenciIslemleri kullaniciId={o.id} rol={o.rol} aktif={o.aktif} dersKilitli={o.dersKilitli} paketler={paketler.map((p) => ({ id: p.id, ad: `${p.ad} (${p.gun} gün)${p.aktif ? "" : " · satış dışı"}` }))}
          okul={{ universite: o.universite, bolumId: o.bolum_id, sinif: o.sinif }}
          universiteler={universiteler.map((u) => u.ad)} bolumler={tumBolumlerListesi.map((b) => ({ id: b.id, ad: `${b.ad}${b.duzey === "onlisans" ? " (önlisans)" : ""}` }))} />
      </div>

      <section className="kart">
        <h3 className="font-bold">Üyelik geçmişi</h3>
        {o.uyelikler.length === 0 ? <p className="mt-2 text-sm text-slate-500">Henüz üyelik yok.</p> : (
          <ul className="mt-3 space-y-2 text-sm">
            {o.uyelikler.map((u, i) => {
              const durum = u.bitis.getTime() < simdi ? "Bitti" : u.baslangic.getTime() > simdi ? "Sırada" : "Aktif";
              return (
                <li key={i} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-mavi-50 px-4 py-2">
                  <span className="font-semibold">{u.paket_ad}</span>
                  <span className="text-slate-600">{u.baslangic.toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" })} → {u.bitis.toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" })}</span>
                  <span className={`etiket ${durum === "Aktif" ? "bg-nane text-nane-koyu" : durum === "Sırada" ? "bg-mavi-100 text-mavi-700" : "bg-yuzey text-slate-500"}`}>{durum}</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="kart">
        <h3 className="font-bold">Ödemeler</h3>
        {o.odemeler.length === 0 ? <p className="mt-2 text-sm text-slate-500">Ödeme yok.</p> : (
          <ul className="mt-3 space-y-2 text-sm">
            {o.odemeler.map((p) => (
              <li key={p.merchant_oid} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-mavi-50 px-4 py-2">
                <span><b>{p.paket_ad}</b> · {tlYaz(p.tutar_kurus)} · {p.saglayici === "manuel" ? "Manuel" : "PayTR"}</span>
                <span className="text-slate-500">{p.olusturulma.toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })}</span>
                <span className={`etiket ${DURUM[p.durum]}`}>{p.durum}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
