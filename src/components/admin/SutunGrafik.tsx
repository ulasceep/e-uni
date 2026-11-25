// Tek serili sütun grafik (lejantsız: başlık seriyi adlandırır). Her sütunun üzerine gelince değer görünür.
export default function SutunGrafik({ baslik, veri, birim }: { baslik: string; veri: { etiket: string; deger: number }[]; birim: string }) {
  const enBuyuk = Math.max(1, ...veri.map((v) => v.deger));
  const toplam = veri.reduce((t, v) => t + v.deger, 0);
  const tepeIndeks = veri.findIndex((v) => v.deger === enBuyuk && enBuyuk > 0);
  const gunAy = (s: string) => new Date(s).toLocaleDateString("tr-TR", { day: "numeric", month: "short" });
  return (
    <figure className="kart">
      <figcaption className="flex items-baseline justify-between gap-2">
        <span className="font-bold">{baslik}</span>
        <span className="text-sm text-slate-500">Son {veri.length} gün · toplam <b className="text-mavi-900">{toplam}</b></span>
      </figcaption>
      <div className="relative mt-6 h-40 border-b border-mavi-100" role="img" aria-label={`${baslik}: son ${veri.length} günde toplam ${toplam} ${birim}`}>
        <div className="absolute inset-0 flex items-end gap-[2px]">
          {veri.map((v, i) => (
            <div key={v.etiket} className="group relative flex h-full flex-1 items-end justify-center">
              {/* Geniş, görünmez dokunma alanı */}
              <div className="w-full max-w-6 rounded-t-[4px] bg-mavi-600 transition group-hover:bg-mavi-700" style={{ height: v.deger ? `${(v.deger / enBuyuk) * 100}%` : "0" }} />
              {i === tepeIndeks && <span className="absolute -top-5 text-xs font-bold text-mavi-900" style={{ bottom: `${(v.deger / enBuyuk) * 100}%` }}>{v.deger}</span>}
              <span className="pointer-events-none absolute bottom-full z-10 mb-1 hidden whitespace-nowrap rounded-lg bg-[#1b3558] px-2 py-1 text-xs text-white group-hover:block">
                {gunAy(v.etiket)}: <b>{v.deger}</b> {birim}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-1 flex justify-between text-xs text-slate-500"><span>{gunAy(veri[0].etiket)}</span><span>Bugün</span></div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-slate-500">Tablo olarak göster</summary>
        <table className="mt-2 w-full text-left text-xs">
          <thead><tr className="text-slate-500"><th className="py-1">Gün</th><th className="py-1 text-right">{birim}</th></tr></thead>
          <tbody>{veri.filter((v) => v.deger).map((v) => <tr key={v.etiket} className="border-t border-mavi-50"><td className="py-1">{gunAy(v.etiket)}</td><td className="py-1 text-right tabular-nums">{v.deger}</td></tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}
