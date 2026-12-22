import Zengin, { AdimliMetin } from "@/components/Formul";

// Soru/açıklama metnini gösterir; ``` ile açılan blokları kod olarak çizer.
// adimli: çözüm ve açıklamalarda işlem zincirini beyaz tahtada satır satır gösterir.
export default function SoruMetni({ metin, className = "", adimli = false }: { metin: string; className?: string; adimli?: boolean }) {
  const parcalar = metin.split(/```[a-zA-Z0-9+#-]*\n?/);
  return (
    <div className={className}>
      {parcalar.map((p, i) =>
        i % 2 === 1 ? (
          <pre key={i} tabIndex={0} aria-label="Kod" className="my-2 overflow-x-auto outline-none focus-visible:ring-4 focus-visible:ring-mavi-200 rounded-2xl bg-[#1b3558] px-4 py-3 font-mono text-sm font-normal leading-relaxed text-[#f3f9ff]">
            <code>{p.replace(/\n$/, "")}</code>
          </pre>
        ) : (
          p.trim() && <div key={i} className="whitespace-pre-line">{adimli ? <AdimliMetin metin={p.trim()} /> : <Zengin metin={p.trim()} />}</div>
        ),
      )}
    </div>
  );
}
