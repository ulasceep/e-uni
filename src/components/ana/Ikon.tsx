/** Ana sayfadaki ince çizgili simgeler (tek boyut, tek çizgi kalınlığı; rengi yazının renginden alır). */
const YOLLAR = {
  hediye: <><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C9.5 3 12 8 12 8s2.5-5 4.5-5a2.5 2.5 0 0 1 0 5" /></>,
  kart: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></>,
  kimlik: <><rect x="2" y="5" width="20" height="14" rx="2" /><circle cx="8" cy="12" r="2" /><path d="M14 10h4M14 14h4" /></>,
  kilit: <><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
  takvim: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  kampus: <path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z" />,
  telefon: <><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M12 18h.01" /></>,
  onay: <path d="M20 6 9 17l-5-5" />,
  kitap: <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />,
  belge: <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8" />,
  saat: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
  mesaj: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z" />,
};

export type IkonAdi = keyof typeof YOLLAR;

export default function Ikon({ ad, boyut = 18, className = "" }: { ad: IkonAdi; boyut?: number; className?: string }) {
  return (
    <svg aria-hidden width={boyut} height={boyut} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}
      strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      {YOLLAR[ad]}
    </svg>
  );
}
