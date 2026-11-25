/** Yönetim: reklam / elçi bağlantılarından gelen kayıtlar (kampanya bağlantısına ?utm_source=instagram&utm_campaign=final ya da ?ref=ad ekleyin) */
export default function KayitKaynaklari({ satirlar }: { satirlar: { kaynak: string; kayit: number; uye: number }[] }) {
  const toplam = satirlar.reduce((t, s) => t + s.kayit, 0);
  return (
    <div className="kart">
      <p className="font-bold">Kayıt kaynakları <span className="font-normal text-slate-500">(son 30 gün)</span></p>
      <p className="mt-1 text-sm text-slate-500">
        Paylaştığın bağlantılara kaynak ekle: <code className="rounded bg-mavi-50 px-1.5 text-xs">?utm_source=instagram&amp;utm_campaign=final</code> ya da elçiler için{" "}
        <code className="rounded bg-mavi-50 px-1.5 text-xs">?ref=ayse-itu</code>. Hangi kanalın kayıt ve satış getirdiği burada görünür.
      </p>
      {satirlar.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">Son 30 günde kayıt yok.</p>
      ) : (
        <table className="mt-3 w-full text-sm">
          <thead><tr className="text-left text-xs uppercase tracking-wide text-slate-500"><th className="py-1.5">Kaynak</th><th className="py-1.5 text-right">Kayıt</th><th className="py-1.5 text-right">Üye oldu</th></tr></thead>
          <tbody>
            {satirlar.map((s) => (
              <tr key={s.kaynak} className="border-t border-mavi-50">
                <td className="py-1.5">
                  <span className="font-semibold">{s.kaynak}</span>
                  <span className="mt-1 block h-1.5 rounded-full bg-mavi-50"><span className="block h-full rounded-full bg-mavi-400" style={{ width: `${Math.max(3, (s.kayit / Math.max(toplam, 1)) * 100)}%` }} /></span>
                </td>
                <td className="py-1.5 text-right tabular-nums">{s.kayit}</td>
                <td className="py-1.5 text-right tabular-nums">{s.uye}{s.kayit ? <span className="text-xs text-slate-400"> (%{Math.round((s.uye / s.kayit) * 100)})</span> : null}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
