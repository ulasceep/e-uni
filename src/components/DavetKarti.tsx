"use client";

import { useEffect, useState } from "react";

/** Hesabım: arkadaşını getir bağlantısı ve sonuçları */
export default function DavetKarti({ kod, kayit, odeyen, kazanilanGun, bekleyenGun, oran, odulGun }:
  { kod: string; kayit: number; odeyen: number; kazanilanGun: number; bekleyenGun: number; oran: number; odulGun: number }) {
  const [link, setLink] = useState(`/kayit?davet=${kod}`);
  const [kopyalandi, setKopyalandi] = useState(false);
  useEffect(() => setLink(`${window.location.origin}/kayit?davet=${kod}`), [kod]);

  async function paylas() {
    const metin = `e-üni'de vize ve finallere hafta hafta hazırlanıyorum. Bu bağlantıyla kaydolursan ilk üyeliğinde %${oran} indirim alırsın:`;
    if (navigator.share) {
      await navigator.share({ title: "e-üni", text: metin, url: link }).catch(() => undefined);
      return;
    }
    await navigator.clipboard.writeText(link).catch(() => undefined);
    setKopyalandi(true);
    setTimeout(() => setKopyalandi(false), 2000);
  }

  return (
    <div className="kart mt-6">
      <p className="font-bold">Arkadaşını getir</p>
      <p className="mt-1 text-sm text-slate-600">
        Bağlantınla kaydolan arkadaşın ilk üyeliğinde <b>%{oran} indirim</b> alır. Arkadaşın ödeme yapınca senin üyeliğine <b>{odulGun} gün</b> eklenir.
      </p>
      <div className="mt-3 flex gap-2">
        <input readOnly value={link} onFocus={(e) => e.currentTarget.select()} aria-label="Davet bağlantın" className="giris-alani font-mono text-sm" />
        <button type="button" onClick={paylas} className="btn-ana shrink-0 text-sm">{kopyalandi ? "Kopyalandı" : "Paylaş"}</button>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
        {[["Kaydolan", kayit], ["Ödeme yapan", odeyen], ["Kazandığın gün", kazanilanGun]].map(([ad, n]) => (
          <div key={ad} className="rounded-2xl bg-mavi-50 px-2 py-3">
            <dd className="text-xl font-bold tabular-nums">{n}</dd>
            <dt className="text-xs text-slate-500">{ad}</dt>
          </div>
        ))}
      </dl>
      {bekleyenGun > 0 && <p className="mt-3 text-xs text-slate-500">Şu an aktif üyeliğin olmadığı için {bekleyenGun} gün bekliyor; bir sonraki üyeliğine eklenecek.</p>}
    </div>
  );
}
