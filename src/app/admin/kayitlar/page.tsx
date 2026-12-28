import Link from "next/link";
import type { Metadata } from "next";
import Sayfalama from "@/components/admin/Sayfalama";
import { ISLEM_ADLARI, yonetimKayitlari } from "@/lib/yonetimKaydi";
import { adminGerekli } from "@/lib/uyelik";

export const metadata: Metadata = { title: "İşlem kaydı · Yönetim · e-üni", robots: { index: false } };
export const dynamic = "force-dynamic";
const BOYUT = 50;

// Hedefi tanınan işlemlerde ilgili sayfaya bağlantı verilir
const OGRENCI_ISLEMLERI = new Set(["rol", "okul-duzelt", "ders-secimi-ac", "uyelik-bitir", "uyelik-tanimla", "kimlik-incelendi"]);

const ayrintiYaz = (a: Record<string, unknown>) =>
  Object.entries(a)
    .filter(([, v]) => v !== null && v !== undefined && v !== "")
    .map(([k, v]) => `${k}: ${typeof v === "object" ? JSON.stringify(v) : String(v)}`)
    .join(" · ");

export default async function IslemKaydi({ searchParams }: { searchParams: Promise<{ islem?: string; sayfa?: string }> }) {
  await adminGerekli();
  const { islem: i, sayfa: s } = await searchParams;
  const sayfa = Math.max(1, Number(s) || 1);
  const islem = i && i in ISLEM_ADLARI ? i : undefined;
  const sonuc = await yonetimKayitlari({ sayfa, boyut: BOYUT, islem });
  if (!sonuc) return <p className="kart text-sm text-pembe-koyu">Tablo bulunamadı. Supabase SQL Editor&apos;da <b>24-guncelleme-hatirlatma-odeme-kayit.sql</b> dosyasını çalıştırın.</p>;

  return (
    <div>
      <div className="kart">
        <h2 className="text-lg font-bold">İşlem kaydı</h2>
        <p className="mt-1 text-sm text-slate-600">Yönetimden yapılan her değişiklik burada: kim, ne zaman, ne yaptı. Kayıtlar silinemez ve değiştirilemez.</p>
        <form className="mt-4 flex flex-wrap items-end gap-2" method="get">
          <label className="text-xs font-bold text-slate-600">İşlem
            <select name="islem" defaultValue={islem ?? ""} className="giris-alani mt-1 py-1.5 text-sm">
              <option value="">Tümü</option>
              {Object.entries(ISLEM_ADLARI).map(([k, ad]) => <option key={k} value={k}>{ad}</option>)}
            </select>
          </label>
          <button className="btn-cerceve py-2 text-sm">Süz</button>
          {islem && <Link href="/admin/kayitlar" className="py-2 text-sm font-bold text-mavi-600 hover:underline">Temizle</Link>}
        </form>
      </div>

      <p className="mt-4 text-sm text-slate-500">{sonuc.toplam} kayıt</p>
      <div className="mt-2 overflow-x-auto rounded-3xl bg-yuzey shadow-kart">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-mavi-100 text-xs text-slate-500">
            <tr><th className="px-4 py-3">Zaman</th><th className="px-4 py-3">Yönetici</th><th className="px-4 py-3">İşlem</th><th className="px-4 py-3">Ayrıntı</th></tr>
          </thead>
          <tbody>
            {sonuc.satirlar.map((k) => (
              <tr key={k.id} className="border-b border-mavi-50 align-top last:border-0">
                <td className="whitespace-nowrap px-4 py-3 text-slate-500 tabular-nums">{new Date(k.zaman).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "short", timeStyle: "short" })}</td>
                <td className="px-4 py-3">{k.yonetici}</td>
                <td className="px-4 py-3 font-semibold">{ISLEM_ADLARI[k.islem] ?? k.islem}
                  {k.hedef && (OGRENCI_ISLEMLERI.has(k.islem) && /^[0-9a-f-]{36}$/.test(k.hedef)
                    ? <Link href={`/admin/ogrenciler/${k.hedef}`} className="block text-xs font-normal text-mavi-600 hover:underline">Öğrenciyi aç</Link>
                    : <span className="block break-all font-mono text-xs font-normal text-slate-500">{k.hedef}</span>)}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600 [overflow-wrap:anywhere]">{ayrintiYaz(k.ayrinti) || "—"}</td>
              </tr>
            ))}
            {sonuc.satirlar.length === 0 && <tr><td colSpan={4} className="px-4 py-10 text-center text-slate-500">Henüz kayıt yok.</td></tr>}
          </tbody>
        </table>
      </div>
      <Sayfalama sayfa={sayfa} toplam={sonuc.toplam} boyut={BOYUT} yol="/admin/kayitlar" params={{ islem }} />
    </div>
  );
}
