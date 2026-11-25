// Her sayfa geçişinde içerik yumuşakça belirir (hareketi azalt tercihinde kapalı)
export default function Sablon({ children }: { children: React.ReactNode }) {
  return <div className="giris-animasyonu">{children}</div>;
}
