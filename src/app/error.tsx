"use client";

import Link from "next/link";
import Ikon from "@/components/Ikon";

export default function Hata({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="kapsayici grid min-h-[60vh] place-items-center py-16 text-center">
      <div className="max-w-md">
        <Ikon ad="uyari" boyut={40} className="mx-auto text-mavi-600" />
        <h1 className="baslik mt-4 text-3xl">Bir şeyler ters gitti</h1>
        <p className="mt-2 text-slate-600">Beklenmedik bir hata oluştu. Lütfen tekrar dene; sorun sürerse biraz sonra yeniden gel.</p>
        <div className="mt-6 flex justify-center gap-2">
          <button onClick={() => reset()} className="btn-ana">Tekrar dene</button>
          <Link href="/" className="btn-cerceve">Ana sayfa</Link>
        </div>
      </div>
    </div>
  );
}
