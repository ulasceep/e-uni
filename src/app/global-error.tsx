"use client";

// Kök düzen (layout) dahil her şey çökerse gösterilir; bu yüzden kendi html/body'sini çizer.
export default function GlobalHata({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="tr">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#f3f9ff", color: "#1b3558", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0, textAlign: "center", padding: 16 }}>
        <div>
          <p style={{ fontSize: 48, margin: 0 }}>😕</p>
          <h1 style={{ fontSize: 28 }}>Bir şeyler ters gitti</h1>
          <p>Lütfen sayfayı yenile ya da biraz sonra tekrar dene.</p>
          <button onClick={() => reset()} style={{ marginTop: 12, padding: "10px 24px", borderRadius: 999, border: 0, background: "#3e9bf2", color: "#fff", fontWeight: 700, cursor: "pointer" }}>Tekrar dene</button>
        </div>
      </body>
    </html>
  );
}
