"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Ikon from "@/components/Ikon";
import KayitFormu from "./KayitFormu";

type Props = Omit<React.ComponentProps<typeof KayitFormu>, "tur"> & { ilkTur: "ogrenci" | "hoca" | null };

const SECENEKLER = [
  { tur: "ogrenci" as const, ikon: "kitap" as const, baslik: "Öğrenciyim", metin: "Vize ve finallere hazırlan: konu anlatımları, testler, örnek sınavlar." },
  { tur: "hoca" as const, ikon: "video" as const, baslik: "Akademisyenim", metin: "Bölümündeki öğrencilere canlı ders ver, ders ücretinden pay al." },
];

/** Üye ol: önce hesap türü seçilir, tıklanınca o türün formu açılır */
export default function KayitSecimi({ ilkTur, ...formProps }: Props) {
  const [tur, setTur] = useState(ilkTur);
  // Seçim adrese yazılır (?tur=…); telefonda geri tuşu siteden çıkmak yerine seçim ekranına döner
  useEffect(() => {
    const geri = () => { const t = new URLSearchParams(location.search).get("tur"); setTur(t === "ogrenci" || t === "hoca" ? t : null); };
    window.addEventListener("popstate", geri);
    return () => window.removeEventListener("popstate", geri);
  }, []);
  function sec(t: "ogrenci" | "hoca" | null) {
    setTur(t);
    const u = new URL(location.href);
    if (t) u.searchParams.set("tur", t); else u.searchParams.delete("tur");
    history.pushState(null, "", u);
  }

  if (!tur) {
    return (
      <div className="space-y-4">
        <p className="text-sm font-bold">Nasıl katılmak istiyorsun?</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {SECENEKLER.map((s) => (
            <button key={s.tur} type="button" onClick={() => sec(s.tur)}
              className="flex flex-col items-start gap-2 rounded-2xl border-2 border-mavi-100 bg-yuzey p-5 text-left transition hover:border-mavi-400 focus:outline-none focus-visible:ring-4 focus-visible:ring-mavi-200">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-mavi-50 text-mavi-600"><Ikon ad={s.ikon} boyut={20} /></span>
              <span className="text-lg font-bold">{s.baslik}</span>
              <span className="text-sm text-slate-600">{s.metin}</span>
            </button>
          ))}
        </div>
        <p className="pt-2 text-center text-sm text-slate-600">Zaten hesabın var mı? <Link href="/giris" className="font-bold text-mavi-600 hover:underline">Giriş yap</Link></p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between gap-3 rounded-2xl bg-mavi-50 px-4 py-2.5 text-sm">
        <span><b>{tur === "hoca" ? "Akademisyen" : "Öğrenci"}</b> hesabı</span>
        <button type="button" onClick={() => sec(null)} className="font-bold text-mavi-600 hover:underline">Değiştir</button>
      </div>
      <KayitFormu key={tur} tur={tur} {...formProps} />
    </div>
  );
}
