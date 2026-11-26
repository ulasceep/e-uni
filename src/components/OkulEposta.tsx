"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

async function istek(govde: unknown) {
  const r = await fetch("/api/okul-eposta", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(govde) }).catch(() => null);
  return { ok: Boolean(r?.ok), j: (await r?.json().catch(() => null)) ?? { hata: "Bağlantı sorunu, tekrar dene." } };
}

/** Hesabım: okul e-postası (.edu.tr) ile "doğrulanmış öğrenci" rozeti */
export default function OkulEposta({ alanAdi, hazir }: { alanAdi: string | null; hazir: boolean }) {
  const router = useRouter();
  const [eposta, setEposta] = useState("");
  const [kod, setKod] = useState("");
  const [asama, setAsama] = useState<"eposta" | "kod">("eposta");
  const [bekle, setBekle] = useState(false);
  const [mesaj, setMesaj] = useState<{ tur: "ok" | "hata"; m: string } | null>(null);

  if (alanAdi) {
    return (
      <div className="kart mt-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-bold">Okul e-postası</p>
          <p className="mt-1 text-sm text-nane-koyu"><b>✓ Doğrulanmış öğrenci</b> · {alanAdi}</p>
          <p className="text-xs text-slate-500">Kampüs&apos;te adının yanında rozet görünür. Adresin değil, yalnızca okulunun alan adı saklanır.</p>
        </div>
        <button type="button" className="text-sm font-semibold text-slate-500 hover:text-pembe-koyu" onClick={async () => {
          if (!confirm("Okul e-postası doğrulaması kaldırılsın mı?")) return;
          await istek({ islem: "kaldir" }); router.refresh();
        }}>Kaldır</button>
      </div>
    );
  }
  if (!hazir) return null;

  return (
    <form className="kart mt-6" onSubmit={async (e) => {
      e.preventDefault(); setBekle(true); setMesaj(null);
      if (asama === "eposta") {
        const { ok, j } = await istek({ islem: "kod", eposta });
        if (ok) { setAsama("kod"); setMesaj({ tur: "ok", m: `${eposta} adresine 6 haneli bir kod gönderdik.` }); }
        else setMesaj({ tur: "hata", m: j.hata ?? "Kod gönderilemedi." });
      } else {
        const { ok, j } = await istek({ islem: "dogrula", kod });
        if (ok) { setMesaj({ tur: "ok", m: "Doğrulandı! Artık doğrulanmış öğrencisin." }); router.refresh(); }
        else setMesaj({ tur: "hata", m: j.hata ?? "Doğrulanamadı." });
      }
      setBekle(false);
    }}>
      <p className="font-bold">Okul e-postanı doğrula <span className="etiket ml-1 bg-nane text-nane-koyu">✓ rozet</span></p>
      <p className="mt-1 text-sm text-slate-500">Üniversitenin verdiği .edu.tr adresini doğrula; Kampüs&apos;te adının yanında “doğrulanmış öğrenci” rozeti görünsün.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {asama === "eposta" ? (
          <input type="email" spellCheck={false} autoCapitalize="none" autoComplete="off" name="okul-eposta" required value={eposta} onChange={(e) => setEposta(e.target.value)} placeholder="ad.soyad@ogr.universite.edu.tr" aria-label="Okul e-postası" className="giris-alani min-w-0 flex-1" />
        ) : (
          <input inputMode="numeric" autoComplete="one-time-code" name="kod" required pattern="\d{6}" maxLength={6} value={kod} onChange={(e) => setKod(e.target.value.replace(/\D/g, ""))} placeholder="6 haneli kod" aria-label="Doğrulama kodu" className="giris-alani w-40 text-center tracking-[.4em]" />
        )}
        <button disabled={bekle} className="btn-ana py-2">{bekle ? "…" : asama === "eposta" ? "Kod gönder" : "Doğrula"}</button>
        {asama === "kod" && <button type="button" className="text-sm font-semibold text-mavi-600 hover:underline" onClick={() => { setAsama("eposta"); setKod(""); setMesaj(null); }}>Adresi değiştir</button>}
      </div>
      {mesaj && <p role="status" className={`mt-2 text-sm ${mesaj.tur === "ok" ? "text-nane-koyu" : "text-pembe-koyu"}`}>{mesaj.m}</p>}
    </form>
  );
}
