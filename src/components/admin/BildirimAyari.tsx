"use client";

import { useState } from "react";

type Anahtarlar = { publicKey: string; privateKey: string; cronSecret: string };

function Satir({ ad, deger }: { ad: string; deger: string }) {
  const [kopyalandi, setKopyalandi] = useState(false);
  return (
    <div className="rounded-2xl bg-mavi-50 p-3">
      <div className="flex items-center justify-between gap-2">
        <code className="text-xs font-bold text-mavi-700">{ad}</code>
        <button
          type="button"
          onClick={async () => { await navigator.clipboard.writeText(deger); setKopyalandi(true); setTimeout(() => setKopyalandi(false), 1500); }}
          className="rounded-full bg-yuzey px-3 py-1 text-xs font-bold text-mavi-700 shadow-kart hover:bg-mavi-100"
        >
          {kopyalandi ? "Kopyalandı ✓" : "Kopyala"}
        </button>
      </div>
      <p className="mt-1 break-all font-mono text-xs text-slate-700">{deger}</p>
    </div>
  );
}

/** Telefon bildirimlerinin kurulum durumu ve anahtar üretici (yalnız yönetici) */
export default function BildirimAyari({ pushHazir, cronHazir }: { pushHazir: boolean; cronHazir: boolean }) {
  const [a, setA] = useState<Anahtarlar | null>(null);
  const [bekle, setBekle] = useState(false);
  const hazir = pushHazir && cronHazir;
  return (
    <div className="kart">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="baslik text-lg">Telefon bildirimleri</p>
          <p className="mt-0.5 text-sm text-slate-600">
            {hazir ? "Açık: öğrenciler her sabah 09:00'da sınav ve plan hatırlatması alır." : "Kapalı: öğrenciler bildirimleri yalnızca site içindeki zil menüsünde görür."}
          </p>
        </div>
        <span className={`etiket ${hazir ? "bg-nane text-nane-koyu" : "bg-limon text-limon-koyu"}`}>{hazir ? "Hazır" : "Kurulum gerekli"}</span>
      </div>
      {!hazir && (
        <>
          <ol className="mt-4 list-decimal space-y-1 pl-5 text-sm text-slate-700">
            <li>Aşağıdan anahtarları üret (her basışta yeni bir set üretilir, bir kez üretmen yeterli).</li>
            <li>Vercel &gt; Settings &gt; Environment Variables&apos;a üç değişkeni ekle: ilki <b>Config</b>, diğer ikisi <b>Secret</b>.</li>
            <li>Redeploy yap. Bu kart &quot;Hazır&quot; görünecek.</li>
          </ol>
          <p className="mt-2 text-xs text-slate-500">
            Durum: anahtarlar {pushHazir ? "✓" : "✗"} · zamanlayıcı şifresi (CRON_SECRET) {cronHazir ? "✓" : "✗"}. Bu değerleri kimseyle paylaşma; sayfayı kapatınca bir daha gösterilmez.
          </p>
          {!a ? (
            <button
              type="button"
              disabled={bekle}
              onClick={async () => { setBekle(true); const r = await fetch("/api/admin/vapid", { method: "POST" }); if (r.ok) setA(await r.json()); setBekle(false); }}
              className="btn-cerceve mt-4 text-sm"
            >
              {bekle ? "Üretiliyor…" : "Anahtarları üret"}
            </button>
          ) : (
            <div className="mt-4 space-y-2">
              <Satir ad="NEXT_PUBLIC_VAPID_PUBLIC_KEY" deger={a.publicKey} />
              <Satir ad="VAPID_PRIVATE_KEY" deger={a.privateKey} />
              <Satir ad="CRON_SECRET" deger={a.cronSecret} />
            </div>
          )}
        </>
      )}
    </div>
  );
}
