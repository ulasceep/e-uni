"use client";

import { useEffect, useState } from "react";

type Durum = "yukleniyor" | "kapali-yapilandirma" | "desteklenmiyor" | "ios-kur" | "izin-yok" | "reddedildi" | "acik";

const ANAHTAR = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? "";

function anahtarCevir(b64: string): Uint8Array<ArrayBuffer> {
  const dolgu = "=".repeat((4 - (b64.length % 4)) % 4);
  const ham = atob((b64 + dolgu).replace(/-/g, "+").replace(/_/g, "/"));
  const dizi = new Uint8Array(new ArrayBuffer(ham.length));
  for (let i = 0; i < ham.length; i++) dizi[i] = ham.charCodeAt(i);
  return dizi;
}

function iosMu() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}
function uygulamaModu() {
  return window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

async function kayit() {
  return (await navigator.serviceWorker.getRegistration("/")) ?? navigator.serviceWorker.register("/sw.js", { scope: "/" });
}

/** Telefona / tarayıcıya sınav hatırlatması almak için izin kartı */
export default function BildirimIzni() {
  const [durum, setDurum] = useState<Durum>("yukleniyor");
  const [mesaj, setMesaj] = useState("");
  const [bekle, setBekle] = useState(false);

  useEffect(() => {
    (async () => {
      if (!ANAHTAR) return setDurum("kapali-yapilandirma");
      const destek = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
      if (!destek) return setDurum(iosMu() && !uygulamaModu() ? "ios-kur" : "desteklenmiyor");
      if (Notification.permission === "denied") return setDurum("reddedildi");
      const r = await navigator.serviceWorker.getRegistration("/");
      const abone = await r?.pushManager.getSubscription();
      setDurum(abone && Notification.permission === "granted" ? "acik" : "izin-yok");
    })().catch(() => setDurum("desteklenmiyor"));
  }, []);

  async function ac() {
    setBekle(true);
    setMesaj("");
    try {
      const izin = await Notification.requestPermission();
      if (izin !== "granted") {
        setDurum(izin === "denied" ? "reddedildi" : "izin-yok");
        return;
      }
      const r = await kayit();
      await navigator.serviceWorker.ready;
      const abone = (await r.pushManager.getSubscription()) ?? (await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: anahtarCevir(ANAHTAR) }));
      const yanit = await fetch("/api/push/abone", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(abone.toJSON()) });
      if (!yanit.ok) throw new Error((await yanit.json().catch(() => ({}))).hata ?? "Kaydedilemedi.");
      setDurum("acik");
      setMesaj("Bildirimler açıldı. Bir deneme bildirimi gönderebilirsin.");
    } catch (e) {
      setMesaj(e instanceof Error ? e.message : "Bildirimler açılamadı.");
    } finally {
      setBekle(false);
    }
  }

  async function kapat() {
    setBekle(true);
    try {
      const r = await navigator.serviceWorker.getRegistration("/");
      const abone = await r?.pushManager.getSubscription();
      if (abone) {
        await fetch("/api/push/abone", { method: "DELETE", headers: { "content-type": "application/json" }, body: JSON.stringify({ endpoint: abone.endpoint }) });
        await abone.unsubscribe();
      }
      setDurum("izin-yok");
      setMesaj("Bu cihazda bildirimler kapatıldı.");
    } finally {
      setBekle(false);
    }
  }

  async function dene() {
    setBekle(true);
    const r = await fetch("/api/push/test", { method: "POST" });
    const j = await r.json().catch(() => ({}));
    setMesaj(r.ok ? "Deneme bildirimi gönderildi; birkaç saniye içinde gelmeli." : j.hata ?? "Gönderilemedi.");
    setBekle(false);
  }

  return (
    <div className="kart">
      <div className="flex items-start gap-3">
        <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-mavi-100 text-lg">🔔</span>
        <div className="min-w-0 flex-1">
          <p className="baslik text-lg">Telefon bildirimleri</p>
          <p className="mt-0.5 text-sm text-slate-600">Her sabah sınavına kaç gün kaldığını, o günkü planını ve tekrar zamanı gelen yanlışlarını hatırlatayım.</p>
        </div>
      </div>
      <div className="mt-4 text-sm">
        {durum === "yukleniyor" && <p className="text-slate-500">Kontrol ediliyor…</p>}
        {durum === "kapali-yapilandirma" && <p className="rounded-2xl bg-mavi-50 px-4 py-2.5 text-slate-600">Telefon bildirimleri çok yakında açılacak. Şimdilik hatırlatmaları sağ üstteki 🔔 menüsünde görebilirsin.</p>}
        {durum === "desteklenmiyor" && <p className="rounded-2xl bg-mavi-50 px-4 py-2.5 text-slate-600">Bu tarayıcı bildirimleri desteklemiyor. Chrome, Edge, Firefox veya Safari&apos;nin güncel sürümünü dene.</p>}
        {durum === "ios-kur" && (
          <div className="rounded-2xl bg-limon px-4 py-3 text-limon-koyu">
            <p className="font-bold">iPhone&apos;da bildirim için önce siteyi ana ekrana ekle:</p>
            <ol className="mt-1 list-decimal space-y-0.5 pl-5">
              <li>Safari&apos;de alttaki <b>Paylaş</b> düğmesine bas (kare ve yukarı ok).</li>
              <li><b>Ana Ekrana Ekle</b>&apos;yi seç.</li>
              <li>Ana ekrandaki <b>e-üni</b> simgesinden aç ve bu sayfaya gel.</li>
            </ol>
          </div>
        )}
        {durum === "reddedildi" && <p className="rounded-2xl bg-pembe px-4 py-2.5 text-pembe-koyu">Bildirim izni reddedilmiş. Tarayıcı ayarlarından bu site için bildirimlere izin verip sayfayı yenile.</p>}
        {durum === "izin-yok" && <button type="button" onClick={ac} disabled={bekle} className="btn-ana">{bekle ? "Açılıyor…" : "Bildirimleri aç"}</button>}
        {durum === "acik" && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="etiket bg-nane text-nane-koyu">✓ Bu cihazda açık</span>
            <button type="button" onClick={dene} disabled={bekle} className="btn-cerceve px-4 py-1.5 text-sm">Deneme bildirimi gönder</button>
            <button type="button" onClick={kapat} disabled={bekle} className="rounded-full px-3 py-1.5 text-sm font-semibold text-slate-500 hover:bg-mavi-50">Kapat</button>
          </div>
        )}
        {mesaj && <p role="status" className="mt-3 text-slate-600">{mesaj}</p>}
      </div>
    </div>
  );
}
