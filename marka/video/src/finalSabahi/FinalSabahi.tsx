import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Mete, MeteKafa } from "./Mete";

// "Final sabahı" — 1080x1920, 30 fps, ~36 sn. Seslendirme: public/final-sabahi-ses.mp3 (ElevenLabs, Dilara)
const LACI = "#1b3558";
const MAVI = "#1f6cba";
const SEFTALI = "#f08a5d";
const YAZI = "'Plus Jakarta Sans', sans-serif";

const sinir = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Sahne: kenarlarda kısa kararma geçişi
const Sahne = ({ uzunluk, children, arka }: { uzunluk: number; children: React.ReactNode; arka: string }) => {
  const k = useCurrentFrame();
  const op = interpolate(k, [0, 8, uzunluk - 8, uzunluk], [0, 1, 1, 0], sinir);
  return <AbsoluteFill style={{ background: arka, opacity: op, overflow: "hidden" }}>{children}</AbsoluteFill>;
};

// Üstte yazı kartı (Reels arayüzü altı ve sağı kapattığı için yukarıda)
const Yazi = ({ metin, alt, basla = 0, y = 230 }: { metin: string; alt?: string; basla?: number; y?: number }) => {
  const k = useCurrentFrame() - basla;
  const { fps } = useVideoConfig();
  if (k < 0) return null;
  const s = spring({ frame: k, fps, config: { damping: 15 } });
  return (
    <div style={{ position: "absolute", top: y, left: 72, right: 72, display: "flex", justifyContent: "center", transform: `translateY(${(1 - s) * 30}px)`, opacity: s }}>
      <div style={{ background: "#fff", borderRadius: 28, padding: "26px 40px", boxShadow: "0 10px 30px rgba(27,53,88,0.18)", textAlign: "center", fontFamily: YAZI }}>
        <div style={{ fontSize: 62, fontWeight: 800, color: LACI, lineHeight: 1.2 }}>{metin}</div>
        {alt && <div style={{ fontSize: 40, fontWeight: 500, color: MAVI, marginTop: 10 }}>{alt}</div>}
      </div>
    </div>
  );
};

// 1) Yatak odası, çalar saat
const YatakOdasi = () => {
  const k = useCurrentFrame();
  const sallan = k < 70 ? Math.sin(k * 2.2) * 8 : 0;
  const kalk = interpolate(k, [60, 85], [0, 1], sinir);
  return (
    <Sahne uzunluk={100} arka="#dceeff">
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <g transform="translate(540 1200) scale(1.12) translate(-585 -1150)">
        {/* pencere, sabah güneşi */}
        <rect x={600} y={560} width={340} height={300} rx={20} fill="#fff4dc" stroke="#fff" strokeWidth={16} />
        <circle cx={820} cy={680} r={50} fill="#ffd27a" />
        <line x1={770} y1={560} x2={770} y2={860} stroke="#fff" strokeWidth={12} />
        <rect x={0} y={1380} width={1080} height={540} fill="#c4dcf2" />
        {/* yatak */}
        <rect x={110} y={1150} width={760} height={200} rx={30} fill="#fff" />
        <rect x={110} y={1290} width={760} height={110} rx={20} fill={LACI} />
        <rect x={150} y={1130} width={170} height={80} rx={30} fill="#eef5ff" />
        {/* Mete yorganın altından doğruluyor */}
        <g transform={`translate(240 ${1150 - kalk * 90})`}>
          <rect x={-50} y={-10} width={100} height={130} rx={30} fill={MAVI} />
          <MeteKafa ifade={kalk > 0.5 ? "panik" : "uykulu"} kare={k} />
        </g>
        <rect x={260} y={1180} width={600} height={140} rx={40} fill={SEFTALI} />
        {/* komodin + çalar saat */}
        <rect x={880} y={1200} width={150} height={190} rx={14} fill="#a9c8e8" />
        <g transform={`translate(955 1130) rotate(${sallan})`}>
          <circle cx={-34} cy={-56} r={18} fill={LACI} />
          <circle cx={34} cy={-56} r={18} fill={LACI} />
          <circle r={74} fill="#fff" stroke={LACI} strokeWidth={10} />
          <text textAnchor="middle" y={14} fontFamily={YAZI} fontWeight={800} fontSize={36} fill={LACI}>07:00</text>
        </g>
        {k < 70 && k % 10 < 6 && (
          <g stroke={SEFTALI} strokeWidth={8} strokeLinecap="round">
            <line x1={870} y1={1050} x2={845} y2={1025} />
            <line x1={1040} y1={1050} x2={1065} y2={1025} />
          </g>
        )}
        </g>
      </svg>
      <Yazi metin="Bu Mete." />
      <Yazi metin="Bugün Matematik I finali." basla={45} y={400} />
    </Sahne>
  );
};

// 2) Sokakta koşuyor, otobüs kalkmak üzere
const Sokak = () => {
  const k = useCurrentFrame();
  const kay = k * 9;
  const binalar = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <Sahne uzunluk={115} arka="#cfe6ff">
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <circle cx={860} cy={640} r={70} fill="#ffe3a3" />
        {binalar.map((i) => {
          const x = ((i * 260 - kay) % 2080 + 2080) % 2080 - 300;
          const h = 380 + ((i * 137) % 260);
          return (
            <g key={i}>
              <rect x={x} y={1400 - h} width={220} height={h} rx={10} fill={i % 2 ? "#9dbde0" : "#b6cfeb"} />
              {[0, 1, 2].map((r) => (
                <rect key={r} x={x + 40} y={1400 - h + 50 + r * 100} width={140} height={44} rx={8} fill="#e7f1ff" />
              ))}
            </g>
          );
        })}
        <rect x={0} y={1400} width={1080} height={520} fill="#8796a8" />
        <rect x={0} y={1400} width={1080} height={40} fill="#c9d3de" />
        {/* otobüs sağda, yavaşça uzaklaşmaya başlıyor */}
        <g transform={`translate(${600 + interpolate(k, [60, 120], [0, 90], sinir)} 1420) scale(1.25)`}>
          <rect x={0} y={-260} width={560} height={240} rx={34} fill={SEFTALI} />
          {[0, 1, 2].map((i) => <rect key={i} x={30 + i * 150} y={-230} width={120} height={90} rx={14} fill="#e7f1ff" />)}
          <circle cx={110} cy={-20} r={40} fill={LACI} />
          <circle cx={430} cy={-20} r={40} fill={LACI} />
        </g>
        <g transform="translate(320 1640) scale(1.75)">
          <Mete ifade="panik" kare={k} kosu terler />
        </g>
      </svg>
      <Yazi metin="07:40" alt="Otobüs kalkmak üzere" />
    </Sahne>
  );
};

// 3) Otobüste notlara bakıyor, aklında tek soru
const Otobus = () => {
  const k = useCurrentFrame();
  const sars = Math.sin(k * 0.8) * 3;
  const balon = spring({ frame: k - 60, fps: 30, config: { damping: 12 } });
  return (
    <Sahne uzunluk={120} arka="#ffe9dc">
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {/* camdan kayan şehir */}
        <rect x={80} y={900} width={920} height={420} rx={30} fill="#cfe6ff" />
        {[0, 1, 2, 3, 4].map((i) => {
          const x = ((i * 300 - k * 14) % 1500 + 1500) % 1500 - 200;
          return <rect key={i} x={x} y={1100 - (i % 3) * 60} width={180} height={300} fill="#9dbde0" />;
        })}
        <rect x={80} y={900} width={920} height={420} rx={30} fill="none" stroke="#f5c7ae" strokeWidth={30} />
        <rect x={0} y={1320} width={1080} height={600} fill="#f3b294" />
        <g transform={`translate(400 ${1800 + sars}) scale(1.55)`}>
          <rect x={-120} y={-260} width={260} height={280} rx={40} fill={LACI} />
          <Mete ifade="panik" kare={k} terler cantali={false} />
          {/* elinde not kâğıdı */}
          <g transform="translate(60 -170) rotate(-8)">
            <rect x={0} y={0} width={130} height={160} rx={10} fill="#fff" stroke={LACI} strokeWidth={4} />
            {[0, 1, 2, 3].map((i) => <line key={i} x1={18} y1={34 + i * 30} x2={112} y2={34 + i * 30} stroke="#b9c7d8" strokeWidth={6} />)}
          </g>
        </g>
        {/* düşünce balonu */}
        <g transform={`translate(640 760) scale(${balon})`} opacity={balon}>
          <circle cx={-170} cy={330} r={16} fill="#fff" />
          <circle cx={-120} cy={270} r={26} fill="#fff" />
          <rect x={-300} y={-120} width={600} height={340} rx={150} fill="#fff" />
          <text textAnchor="middle" y={20} fontFamily={YAZI} fontWeight={800} fontSize={64} fill={LACI}>Ya o limit</text>
          <text textAnchor="middle" y={100} fontFamily={YAZI} fontWeight={800} fontSize={64} fill={SEFTALI}>çıkarsa?</text>
        </g>
      </svg>
      <Yazi metin="Aklında tek bir soru var" />
    </Sahne>
  );
};

// 4) Sınav salonu
const Salon = () => {
  const k = useCurrentFrame();
  const kagit = interpolate(k, [40, 70], [-400, 0], sinir);
  const ibre = k * 6;
  return (
    <Sahne uzunluk={95} arka="#eaf2fb">
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <rect x={140} y={560} width={800} height={340} rx={20} fill="#2f5a46" stroke="#c8a77d" strokeWidth={18} />
        <text x={540} y={760} textAnchor="middle" fontFamily={YAZI} fontWeight={700} fontSize={64} fill="#e8f3ec">MAT I · FİNAL</text>
        {/* duvar saati */}
        <g transform="translate(900 470)">
          <circle r={56} fill="#fff" stroke={LACI} strokeWidth={8} />
          <line x1={0} y1={0} x2={0} y2={-36} stroke={LACI} strokeWidth={6} strokeLinecap="round" />
          <line x1={0} y1={0} x2={0} y2={-44} stroke={SEFTALI} strokeWidth={4} strokeLinecap="round" transform={`rotate(${ibre})`} />
        </g>
        <rect x={0} y={1300} width={1080} height={620} fill="#d3e2f2" />
        {/* arka sıralar */}
        {[160, 540, 920].map((x) => <rect key={x} x={x - 130} y={1150} width={260} height={30} rx={10} fill="#b49270" />)}
        {/* Mete'nin sırası */}
        <g transform="translate(540 1780) scale(1.6)">
          <g transform="translate(0 40)">
            <Mete ifade="normal" kare={k} cantali={false} />
          </g>
          <rect x={-260} y={-150} width={520} height={44} rx={14} fill="#c79d74" />
          <rect x={-240} y={-110} width={480} height={150} rx={10} fill="#b48a62" />
          <g transform={`translate(${kagit} 0)`}>
            <rect x={-110} y={-162} width={220} height={16} rx={4} fill="#fff" stroke={LACI} strokeWidth={3} />
          </g>
        </g>
      </svg>
      <Yazi metin="09:00" alt="Sınav başladı" />
    </Sahne>
  );
};

// 5) Kâğıt yakın plan: 3. soru
const Soru = () => {
  const k = useCurrentFrame();
  const z = interpolate(k, [0, 156], [1, 1.12], sinir);
  const kafa = spring({ frame: k - 85, fps: 30, config: { damping: 12 } });
  return (
    <Sahne uzunluk={156} arka="#dfe9f5">
      <div style={{ position: "absolute", left: 90, right: 90, top: 560, height: 820, background: "#fff", borderRadius: 24, boxShadow: "0 20px 50px rgba(27,53,88,0.15)", padding: 60, fontFamily: YAZI, transform: `scale(${z}) rotate(-1.5deg)` }}>
        <div style={{ fontSize: 34, color: "#7b8da3", fontWeight: 700 }}>MATEMATİK I · FİNAL SINAVI</div>
        <div style={{ height: 4, background: "#e3ebf5", margin: "24px 0 40px" }} />
        <div style={{ fontSize: 40, color: "#9aabbe", fontWeight: 500 }}>1) ..........................</div>
        <div style={{ fontSize: 40, color: "#9aabbe", fontWeight: 500, marginTop: 30 }}>2) ..........................</div>
        <div style={{ fontSize: 50, color: LACI, fontWeight: 800, marginTop: 60 }}>3) Limiti hesaplayınız:</div>
        <div style={{ fontSize: 76, color: LACI, fontWeight: 700, marginTop: 40, textAlign: "center", fontFamily: "Georgia, serif" }}>
          lim<sub style={{ fontSize: 36 }}>x→0</sub>{" "}
          <span style={{ display: "inline-flex", flexDirection: "column", verticalAlign: "middle", textAlign: "center" }}>
            <span style={{ borderBottom: `5px solid ${LACI}`, padding: "0 12px" }}>e<sup style={{ fontSize: 44 }}>x</sup> − 1 − x</span>
            <span>x<sup style={{ fontSize: 44 }}>2</sup></span>
          </span>
        </div>
      </div>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(860 ${1620 - kafa * 60}) scale(1.3)`} opacity={kafa}>
          <circle r={86} fill="#fff" />
          <MeteKafa ifade="panik" kare={k} terler />
        </g>
      </svg>
      <Yazi metin="Ve 3. soru..." basla={80} />
    </Sahne>
  );
};

// 6) Dönüm noktası: Mete gülümsüyor, geri dönüş
const Donum = () => {
  const k = useCurrentFrame();
  const telefon = spring({ frame: k - 55, fps: 30, config: { damping: 14 } });
  return (
    <Sahne uzunluk={145} arka="#fff4ec">
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <g transform="translate(540 840) scale(2.3)">
          <circle r={88} fill="#ffe1cf" />
          <MeteKafa ifade={k < 22 ? "panik" : "gulumse"} kare={k} />
        </g>
      </svg>
      {/* geri dönüş: e-üni yanlış defteri */}
      <div style={{ position: "absolute", left: 150, right: 150, top: 1120, transform: `translateY(${(1 - telefon) * 400}px)`, opacity: telefon, fontFamily: YAZI }}>
        <div style={{ background: LACI, borderRadius: 48, padding: 22 }}>
          <div style={{ background: "#fff", borderRadius: 32, padding: "34px 36px" }}>
            <div style={{ fontSize: 30, color: MAVI, fontWeight: 700 }}>2 hafta önce · Yanlış defteri</div>
            <div style={{ fontSize: 46, color: LACI, fontWeight: 800, marginTop: 14, fontFamily: "Georgia, serif" }}>lim (eˣ − 1 − x) / x²</div>
            <div style={{ marginTop: 22, display: "inline-block", background: "#ffe6da", color: "#b9532a", borderRadius: 999, padding: "10px 24px", fontSize: 32, fontWeight: 700 }}>Tekrar zamanı</div>
          </div>
        </div>
      </div>
      <Yazi metin="Mete gülümsedi." />
      <Yazi metin="Çünkü bu soruyu daha önce yanlış yapmıştı." basla={55} y={430} />
    </Sahne>
  );
};

// 7) Çözüm
const Cozum = () => {
  const k = useCurrentFrame();
  const yaz = interpolate(k, [10, 50], [0, 1], sinir);
  const tik = spring({ frame: k - 68, fps: 30, config: { damping: 10 } });
  return (
    <Sahne uzunluk={115} arka="#dfe9f5">
      <div style={{ position: "absolute", left: 90, right: 90, top: 700, height: 520, background: "#fff", borderRadius: 24, padding: 60, fontFamily: "Georgia, serif", color: LACI, boxShadow: "0 20px 50px rgba(27,53,88,0.15)" }}>
        <div style={{ fontSize: 50, fontWeight: 700, fontFamily: YAZI }}>3)</div>
        <div style={{ fontSize: 58, marginTop: 30, clipPath: `inset(0 ${(1 - yaz) * 100}% 0 0)` }}>0/0 → L'Hôpital → 0/0 →</div>
        <div style={{ fontSize: 58, marginTop: 20, clipPath: `inset(0 ${(1 - yaz) * 100}% 0 0)` }}>bir daha → <b style={{ color: SEFTALI }}>1/2</b></div>
        <div style={{ position: "absolute", right: 60, bottom: 40, fontSize: 140, color: "#2f9e5b", transform: `scale(${tik})`, fontFamily: YAZI }}>✓</div>
      </div>
      <Yazi metin="Ve e-üni ona tekrar sormuştu." alt="Bu sefer biliyordu." />
    </Sahne>
  );
};

// 8) Kapanış: e-üni tanıtımı
const Kapanis = () => {
  const k = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logo = spring({ frame: k, fps, config: { damping: 13 } });
  const a = (b: number) => interpolate(k, [b, b + 15], [0, 1], sinir);
  return (
    <Sahne uzunluk={230} arka="#f3f9ff">
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 420, fontFamily: YAZI, textAlign: "center" }}>
        <Img src={staticFile("e-uni-logo.svg")} style={{ width: 640, transform: `scale(${logo})` }} />
        <div style={{ fontSize: 58, fontWeight: 800, color: LACI, marginTop: 80, padding: "0 90px", lineHeight: 1.25, opacity: a(20) }}>
          Yanlışların deftere düşer, zamanı gelince yeniden sorulur.
        </div>
        <div style={{ marginTop: 70, display: "flex", flexDirection: "column", gap: 24, alignItems: "center", opacity: a(128) }}>
          <div style={{ background: SEFTALI, color: "#fff", borderRadius: 999, padding: "22px 48px", fontSize: 46, fontWeight: 700 }}>Her dersin 1. haftası ücretsiz</div>
          <div style={{ fontSize: 44, color: MAVI, fontWeight: 700, marginTop: 10 }}>Link profilde</div>
        </div>
      </AbsoluteFill>
    </Sahne>
  );
};

// [bileşen, uzunluk (kare), ses parçası: başlangıç sn, bitiş sn, sahne içinde gecikme (kare)]
const SAHNELER: [React.FC, number, number, number, number][] = [
  [YatakOdasi, 100, 0, 2.45, 9],
  [Sokak, 115, 2.45, 5.8, 6],
  [Otobus, 120, 5.8, 9.2, 6],
  [Salon, 95, 9.2, 11.4, 6],
  [Soru, 156, 11.4, 15.9, 3],
  [Donum, 145, 15.9, 19.75, 15],
  [Cozum, 115, 19.75, 23.2, 3],
  [Kapanis, 230, 23.2, 29.88, 6],
];
export const FINAL_SABAHI_SURE = SAHNELER.reduce((t, [, u]) => t + u, 0);

export const FinalSabahi = () => {
  let bas = 0;
  return (
    <AbsoluteFill style={{ background: "#f3f9ff" }}>
      {SAHNELER.map(([S, u, sesBas, sesSon, gecikme], i) => {
        const el = (
          <Sequence key={i} from={bas} durationInFrames={u}>
            <S />
            <Sequence from={gecikme}>
              <Audio src={staticFile("final-sabahi-ses.mp3")} trimBefore={Math.round(sesBas * 30)} trimAfter={Math.round(sesSon * 30)} />
            </Sequence>
          </Sequence>
        );
        bas += u;
        return el;
      })}
    </AbsoluteFill>
  );
};
