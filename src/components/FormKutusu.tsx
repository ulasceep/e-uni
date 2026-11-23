import Link from "next/link";
import Logo from "./Logo";

export default function FormKutusu({ baslik, alt, children, genis = false }: { baslik: string; alt?: React.ReactNode; children: React.ReactNode; genis?: boolean }) {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-lila blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-nane blur-3xl" />
      <div className={`kapsayici relative py-12 ${genis ? "max-w-3xl" : "max-w-md"}`}>
        <div className="kart">
          <Link href="/" className="inline-block"><Logo /></Link>
          <h1 className="baslik mt-6 text-3xl">{baslik}</h1>
          {alt && <p className="mt-1 text-slate-600">{alt}</p>}
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function Uyari({ tur, children }: { tur: "hata" | "basari" | "bilgi"; children: React.ReactNode }) {
  const renk = { hata: "bg-pembe text-pembe-koyu", basari: "bg-nane text-nane-koyu", bilgi: "bg-mavi-100 text-mavi-700" }[tur];
  return <p role={tur === "hata" ? "alert" : "status"} className={`rounded-2xl px-4 py-2.5 text-sm ${renk}`}>{children}</p>;
}
