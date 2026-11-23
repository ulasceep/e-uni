import Link from "next/link";

export default function Yol({ parcalar }: { parcalar: { ad: string; href?: string }[] }) {
  return (
    <nav aria-label="Konum" className="text-sm text-lacivert-400">
      <ol className="flex flex-wrap items-center gap-1">
        {parcalar.map((p, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden>›</span>}
            {p.href ? <Link href={p.href} className="hover:text-lacivert-700 hover:underline">{p.ad}</Link> : <span className="text-lacivert-700">{p.ad}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
