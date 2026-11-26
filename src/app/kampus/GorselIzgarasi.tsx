/** Paylaşımdaki fotoğraflar (dokununca tam boy açılır) */
export default function GorselIzgarasi({ idler, kucuk = false }: { idler: string[]; kucuk?: boolean }) {
  if (!idler.length) return null;
  return (
    <div className={`mt-4 grid gap-2 ${idler.length === 1 ? "grid-cols-1" : "grid-cols-2"} ${kucuk ? "max-w-sm" : "max-w-xl"}`}>
      {idler.map((id, i) => (
        <a key={id} href={`/api/kampus/gorsel/${id}`} target="_blank" rel="noopener" className="block overflow-hidden rounded-2xl bg-mavi-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/api/kampus/gorsel/${id}`} alt={`Fotoğraf ${i + 1}`} width={800} height={600} loading="lazy" className={`h-auto w-full object-cover transition hover:scale-[1.02] ${idler.length === 1 ? "max-h-[28rem]" : "aspect-square"}`} />
        </a>
      ))}
    </div>
  );
}
