import Link from "next/link";

export default function Sayfalama({ sayfa, toplam, boyut, yol, params }: { sayfa: number; toplam: number; boyut: number; yol: string; params: Record<string, string | undefined> }) {
  const son = Math.max(1, Math.ceil(toplam / boyut));
  if (son === 1) return null;
  const url = (s: number) => `${yol}?${new URLSearchParams({ ...Object.fromEntries(Object.entries(params).filter(([, v]) => v)) as Record<string, string>, sayfa: String(s) })}`;
  return (
    <nav className="mt-4 flex items-center justify-center gap-2 text-sm" aria-label="Sayfalar">
      {sayfa > 1 ? <Link href={url(sayfa - 1)} className="btn-cerceve px-4 py-1.5">← Önceki</Link> : <span aria-disabled="true" className="btn-cerceve pointer-events-none px-4 py-1.5 opacity-40">← Önceki</span>}
      <span className="px-2 text-slate-500">{sayfa} / {son}</span>
      {sayfa < son ? <Link href={url(sayfa + 1)} className="btn-cerceve px-4 py-1.5">Sonraki →</Link> : <span aria-disabled="true" className="btn-cerceve pointer-events-none px-4 py-1.5 opacity-40">Sonraki →</span>}
    </nav>
  );
}
