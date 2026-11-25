// Soru/açıklama metnini gösterir; ``` ile açılan blokları kod olarak çizer.
export default function SoruMetni({ metin, className = "" }: { metin: string; className?: string }) {
  const parcalar = metin.split(/```[a-zA-Z0-9+#-]*\n?/);
  return (
    <div className={className}>
      {parcalar.map((p, i) =>
        i % 2 === 1 ? (
          <pre key={i} className="my-2 overflow-x-auto rounded-2xl bg-[#1b3558] px-4 py-3 font-mono text-sm font-normal leading-relaxed text-[#f3f9ff]">
            <code>{p.replace(/\n$/, "")}</code>
          </pre>
        ) : (
          p.trim() && <p key={i} className="whitespace-pre-line">{p.trim()}</p>
        ),
      )}
    </div>
  );
}
