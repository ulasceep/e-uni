import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/caveat/500.css";
import "@fontsource/caveat/700.css";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, Easing } from "remotion";
import { DENIZ, EMRE, GOREVLI, Kafa, Kisi, ULAS, ZEYNEP, Zarf } from "./Karakter";

// "Sakın açma" — 1080x1920, 30 fps, ~55 sn. Seslendirme: public/sakin-acma-ses.mp3 (ElevenLabs, Dilara). Marka: lacivert #1b3558, mavi #1f6cba, şeftali #f08a5d
const LACI = "#1b3558";
const MAVI = "#1f6cba";
const SEFTALI = "#f08a5d";
const YAZI = "'Plus Jakarta Sans', sans-serif";
const EL = "Caveat, cursive";
const sinir = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const yumusak = { ...sinir, easing: Easing.inOut(Easing.cubic) };

const Sahne = ({ uzunluk, arka, children }: { uzunluk: number; arka: string; children: React.ReactNode }) => {
  const k = useCurrentFrame();
  const op = interpolate(k, [0, 6, uzunluk - 6, uzunluk], [0, 1, 1, 0], sinir);
  return <AbsoluteFill style={{ background: arka, opacity: op, overflow: "hidden" }}>{children}</AbsoluteFill>;
};

// Kenarlarda kararma (sinematik)
const Vinyet = ({ guc = 0.55 }: { guc?: number }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(5,10,25,${guc}) 100%)`, pointerEvents: "none" }} />
);

// Altyazı kartı
const Yazi = ({ metin, basla = 0, koyu = false, y = 250 }: { metin: string; basla?: number; koyu?: boolean; y?: number }) => {
  const k = useCurrentFrame() - basla;
  if (k < 0) return null;
  const s = spring({ frame: k, fps: 30, config: { damping: 16 } });
  return (
    <div style={{ position: "absolute", top: y, left: 70, right: 70, display: "flex", justifyContent: "center", opacity: s, transform: `translateY(${(1 - s) * 24}px)` }}>
      <div style={{ background: koyu ? "rgba(8,14,30,0.72)" : "#fff", color: koyu ? "#fff" : LACI, borderRadius: 26, padding: "22px 36px", fontFamily: YAZI, fontWeight: 800, fontSize: 56, lineHeight: 1.22, textAlign: "center", boxShadow: koyu ? "none" : "0 10px 30px rgba(27,53,88,.18)" }}>
        {metin}
      </div>
    </div>
  );
};

const DijitalSaat = ({ saat, x, y, olcek = 1 }: { saat: string; x: number; y: number; olcek?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${olcek})`}>
    <rect x={-130} y={-60} width={260} height={110} rx={22} fill="#0d1220" />
    <text textAnchor="middle" y={28} fontFamily={YAZI} fontWeight={800} fontSize={76} fill="#ff5a4e" style={{ filter: "drop-shadow(0 0 12px rgba(255,90,78,.8))" }}>{saat}</text>
  </g>
);

// 1) Kapının altından zarf giriyor (oda içinden, yer seviyesi)
const KapiAlti = ({ uzunluk = 100 }: { uzunluk?: number }) => {
  const k = useCurrentFrame();
  const kay = interpolate(k, [25, 70], [0, 1], yumusak);
  const ayak = interpolate(k, [0, 20, 75, 95], [1, 1, 1, 0], sinir);
  const zoom = interpolate(k, [0, uzunluk], [1, 1.08], sinir);
  return (
    <Sahne uzunluk={uzunluk} arka="#0b1222">
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ transform: `scale(${zoom})` }}>
        <defs>
          <linearGradient id="isikYer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd98f" stopOpacity={0.55} />
            <stop offset="1" stopColor="#ffd98f" stopOpacity={0} />
          </linearGradient>
        </defs>
        {/* kapı */}
        <rect x={190} y={300} width={700} height={1050} fill="#1c2943" />
        <rect x={250} y={360} width={580} height={420} rx={12} fill="none" stroke="#25365a" strokeWidth={14} />
        <rect x={250} y={840} width={580} height={420} rx={12} fill="none" stroke="#25365a" strokeWidth={14} />
        <circle cx={800} cy={830} r={22} fill="#3b4e74" />
        <rect x={150} y={290} width={40} height={1060} fill="#141e33" />
        <rect x={890} y={290} width={40} height={1060} fill="#141e33" />
        {/* kapı altı ışık şeridi */}
        <rect x={190} y={1342} width={700} height={14} fill="#ffe1a0" />
        {/* koridordaki ayak gölgeleri */}
        <g opacity={ayak}>
          <rect x={430} y={1342} width={70} height={14} fill="#1a1406" />
          <rect x={560} y={1342} width={70} height={14} fill="#1a1406" />
        </g>
        {/* yer ve ışık yayılımı */}
        <rect x={0} y={1356} width={1080} height={564} fill="#0e1628" />
        <path d="M190,1356 L890,1356 L1080,1920 L0,1920 Z" fill="url(#isikYer)" />
        {/* zarf: kapının altından kayıp kameraya yaklaşıyor */}
        <g transform={`translate(${540 + kay * 30} ${1350 + kay * 260}) scale(${0.5 + kay * 0.9}, ${(0.5 + kay * 0.9) * 0.55}) rotate(${kay * 6})`} opacity={k > 25 ? 1 : 0}>
          <Zarf w={150} yazili={false} />
        </g>
        <DijitalSaat saat="03:12" x={540} y={170} />
      </svg>
      <Vinyet guc={0.7} />
      <Yazi metin="Gece 03:12. Kapının altından bir zarf girdi." basla={15} koyu y={1650} />
    </Sahne>
  );
};

// 2) Ulaş uyanıyor, zarfı alıyor + yakın plan zarf
const Uyanis = ({ uzunluk = 125 }: { uzunluk?: number }) => {
  const k = useCurrentFrame();
  const kalk = interpolate(k, [10, 30], [0, 1], yumusak);
  const yakin = k >= 75;
  const z = spring({ frame: k - 75, fps: 30, config: { damping: 18 } });
  return (
    <Sahne uzunluk={uzunluk} arka="#121b31">
      {!yakin ? (
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <g transform="translate(420 1300) scale(1.3) translate(-420 -1300)">
          {/* pencere ve ay */}
          <rect x={620} y={420} width={330} height={420} rx={16} fill="#1d2e52" stroke="#2c4170" strokeWidth={16} />
          <circle cx={830} cy={540} r={52} fill="#e8eefc" />
          <circle cx={812} cy={528} r={10} fill="#cdd8f0" />
          <line x1={785} y1={420} x2={785} y2={840} stroke="#2c4170" strokeWidth={12} />
          {/* ay ışığı huzmesi */}
          <path d="M620,840 L950,840 L760,1500 L150,1500 Z" fill="#9fb7e8" opacity={0.08} />
          <rect x={0} y={1400} width={1080} height={520} fill="#0f172b" />
          {/* yatak */}
          <rect x={80} y={1180} width={640} height={190} rx={30} fill="#26385e" />
          <rect x={80} y={1300} width={640} height={110} rx={20} fill="#18243f" />
          <rect x={110} y={1150} width={170} height={70} rx={30} fill="#3a4f7c" />
          <g transform={`translate(230 ${1190 - kalk * 110})`}>
            <path d="M-56,40 C-56,10 -34,-4 0,-4 C34,-4 56,10 56,40 L56,160 L-56,160 Z" fill={ULAS.ust} />
            <g transform="translate(0 -50) scale(0.9)">
              <Kafa g={ULAS} ifade={kalk > 0.6 ? "saskin" : "uyuyor"} kare={k} />
            </g>
          </g>
          <rect x={250} y={1220} width={480} height={150} rx={44} fill="#304674" />
          {/* yerdeki zarf, kapıdan sızan ışıkta */}
          <path d="M760,1560 L1080,1520 L1080,1640 L760,1640 Z" fill="#ffd98f" opacity={0.12} />
          <g transform="translate(900 1590) scale(0.55,0.32)">
            <Zarf w={150} yazili={false} />
          </g>
          </g>
        </svg>
      ) : (
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #2a3a63 0%, #0b1222 75%)" }}>
          <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
            <g transform={`translate(540 ${1000 + (1 - z) * 200}) scale(${2.4 + z * 0.4}) rotate(${-4 + z * 3})`}>
              {/* eller */}
              <ellipse cx={-118} cy={20} rx={22} ry={30} fill={ULAS.ten} />
              <ellipse cx={118} cy={20} rx={22} ry={30} fill={ULAS.ten} />
              <Zarf w={130} />
              <rect x={-150} y={10} width={30} height={60} rx={14} fill={ULAS.ust} />
              <rect x={120} y={10} width={30} height={60} rx={14} fill={ULAS.ust} />
            </g>
          </svg>
        </AbsoluteFill>
      )}
      <Vinyet guc={0.6} />
      <Yazi metin={yakin ? "Üstünde adı vardı. Ve iki kelime." : "Ulaş uyandı."} koyu y={250} />
    </Sahne>
  );
};

// Polaroid fotoğraf
const Polaroid = ({ x, y, aci, etiket, children, gor }: { x: number; y: number; aci: number; etiket: string; children: React.ReactNode; gor: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${aci}) scale(${0.6 + gor * 0.4})`} opacity={gor}>
    <rect x={-150} y={-170} width={300} height={360} fill="#000" opacity={0.25} transform="translate(8 10)" />
    <rect x={-150} y={-170} width={300} height={360} fill="#fbfaf6" />
    <rect x={-128} y={-148} width={256} height={240} fill="#2a3b60" />
    <g clipPath="inset(0)">{children}</g>
    <text y={150} textAnchor="middle" fontFamily={EL} fontWeight={700} fontSize={44} fill="#22314f">{etiket}</text>
    <circle cx={0} cy={-158} r={12} fill="#c2412d" />
  </g>
);

// 3) Şüpheliler panosu
const Supheliler = ({ uzunluk = 150 }: { uzunluk?: number }) => {
  const k = useCurrentFrame();
  const g = (b: number) => spring({ frame: k - b, fps: 30, config: { damping: 14 } });
  const ip = (b: number) => interpolate(k, [b, b + 20], [1, 0], sinir);
  const merkez = { x: 540, y: 1130 };
  const foto = [
    { x: 250, y: 720, aci: -6, b: 10, etiket: "Emre · oda arkadaşı" },
    { x: 830, y: 760, aci: 5, b: 40, etiket: "Kat görevlisi" },
    { x: 300, y: 1530, aci: 4, b: 70, etiket: "Zeynep · karşı oda" },
  ];
  return (
    <Sahne uzunluk={uzunluk} arka="#b98a5e">
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {/* mantar pano dokusu */}
        {Array.from({ length: 160 }).map((_, i) => (
          <circle key={i} cx={(i * 97) % 1080} cy={(i * 173) % 1920} r={3 + (i % 4)} fill="#a57a50" opacity={0.6} />
        ))}
        {/* kırmızı ipler */}
        {foto.map((f, i) => {
          const L = Math.hypot(f.x - merkez.x, f.y - 158 - merkez.y);
          return <line key={i} x1={merkez.x} y1={merkez.y - 120} x2={f.x} y2={f.y - 158} stroke="#c2412d" strokeWidth={6} strokeDasharray={L} strokeDashoffset={L * ip(f.b + 10)} />;
        })}
        {/* ortada zarf fotoğrafı */}
        <g transform={`translate(${merkez.x} ${merkez.y}) rotate(-2)`}>
          <rect x={-200} y={-140} width={400} height={290} fill="#fbfaf6" />
          <g transform="translate(0 0) scale(1.2)"><Zarf w={140} /></g>
          <circle cx={0} cy={-128} r={12} fill="#c2412d" />
        </g>
        <Polaroid {...foto[0]} gor={g(foto[0].b)}>
          <g transform="translate(0 -10) scale(1.3)"><Kafa g={EMRE} ifade="uyuyor" kare={k} /></g>
          <text x={80} y={-90} fontFamily={EL} fontWeight={700} fontSize={48} fill="#cfe0ff">Zzz</text>
        </Polaroid>
        <Polaroid {...foto[1]} gor={g(foto[1].b)}>
          <g transform="translate(0 0) scale(1.3)"><Kafa g={GOREVLI} ifade="normal" kare={k} /></g>
        </Polaroid>
        <Polaroid {...foto[2]} gor={g(foto[2].b)}>
          <g transform="translate(0 0) scale(1.25)"><Kafa g={ZEYNEP} ifade="merakli" kare={k} /></g>
        </Polaroid>
        {/* soru işaretleri */}
        {[0, 1, 2].map((i) => (
          <text key={i} x={[440, 980, 520][i]} y={[580, 600, 1420][i]} fontFamily={YAZI} fontWeight={800} fontSize={110} fill="#fff" opacity={g(foto[i].b + 15)} transform={`rotate(${[-10, 12, 8][i]} ${[440, 980, 520][i]} ${[580, 600, 1420][i]})`}>?</text>
        ))}
        {/* yapışkan not */}
        <g transform="translate(800 1520) rotate(-5)" opacity={g(95)}>
          <rect x={-150} y={-120} width={300} height={240} fill="#ffe27a" />
          <text textAnchor="middle" y={20} fontFamily={EL} fontWeight={700} fontSize={84} fill="#22314f">KİM?</text>
        </g>
      </svg>
      <Vinyet guc={0.45} />
      <Yazi metin="Bütün gece aynı şeyi düşündü: Kim bıraktı?" y={230} />
    </Sahne>
  );
};

// 4) Ertesi gün: zarf hep yanında (üç panel)
const ErtesiGun = ({ uzunluk = 150 }: { uzunluk?: number }) => {
  const k = useCurrentFrame();
  const p = (b: number) => spring({ frame: k - b, fps: 30, config: { damping: 16 } });
  const panel = (i: number, icerik: React.ReactNode, arka: string, etiket: string) => {
    const s = p(i * 30);
    return (
      <g transform={`translate(${(1 - s) * (i % 2 ? 1100 : -1100)} ${470 + i * 430})`}>
        <rect x={70} y={0} width={940} height={400} rx={28} fill={arka} />
        <clipPath id={`pan${i}`}><rect x={70} y={0} width={940} height={400} rx={28} /></clipPath>
        <g clipPath={`url(#pan${i})`}>{icerik}</g>
        <rect x={100} y={24} width={etiket.length * 22 + 40} height={56} rx={28} fill="#fff" />
        <text x={120} y={62} fontFamily={YAZI} fontWeight={700} fontSize={32} fill={LACI}>{etiket}</text>
      </g>
    );
  };
  return (
    <Sahne uzunluk={uzunluk} arka="#eaf3ff">
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {panel(0, (
          <>
            <g transform="translate(330 250) scale(1.5)"><Kafa g={ULAS} ifade="merakli" kare={k} /></g>
            <rect x={70} y={290} width={940} height={110} fill="#d8a878" />
            {/* çay bardağı ve simit */}
            <path d="M600,190 L640,190 L632,270 L608,270 Z" fill="#c2412d" opacity={0.85} />
            <ellipse cx={740} cy={268} rx={70} ry={22} fill="#c98a43" />
            <ellipse cx={740} cy={262} rx={24} ry={7} fill="#d8a878" />
            <g transform="translate(860 250) rotate(-8) scale(0.55)"><Zarf w={120} /></g>
          </>
        ), "#ffe9d6", "Kahvaltı")}
        {panel(1, (
          <>
            <rect x={120} y={100} width={420} height={220} rx={24} fill="#cfe6ff" />
            {[0, 1, 2].map((i) => <rect key={i} x={((i * 200 - k * 8) % 600 + 600) % 600 + 80} y={190 - i * 20} width={120} height={160} fill="#9dbde0" />)}
            <rect x={120} y={100} width={420} height={220} rx={24} fill="none" stroke={SEFTALI} strokeWidth={18} />
            <g transform="translate(770 470) scale(1.15)">
              <Kisi g={ULAS} ifade="normal" kare={k} elde={<g transform="translate(40 -10) scale(0.4)"><Zarf w={120} /></g>} />
            </g>
          </>
        ), "#ffd9c4", "Otobüs")}
        {panel(2, (
          <>
            <rect x={140} y={60} width={460} height={200} rx={10} fill="#2f5a46" stroke="#c8a77d" strokeWidth={10} />
            <text x={370} y={175} textAnchor="middle" fontFamily={EL} fontSize={64} fill="#e8f3ec">lim x→0</text>
            <g transform="translate(800 220) scale(1.4)"><Kafa g={ULAS} ifade="merakli" kare={k + 30} /></g>
            <rect x={620} y={300} width={360} height={36} rx={10} fill="#c79d74" />
            <g transform="translate(700 360) scale(0.45, 0.3)"><Zarf w={120} yazili={false} /></g>
          </>
        ), "#dcebfa", "Ders")}
      </svg>
      <Yazi metin="Ertesi gün zarf hiç yanından ayrılmadı." y={230} />
    </Sahne>
  );
};

// Konuşma balonu
const Balon = ({ x, y, metin, gor, sola = false }: { x: number; y: number; metin: string; gor: number; sola?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${gor})`} opacity={gor}>
    <rect x={-210} y={-70} width={420} height={120} rx={60} fill="#fff" />
    <path d={sola ? "M-60,46 L-90,100 L-20,48 Z" : "M60,46 L90,100 L20,48 Z"} fill="#fff" />
    <text textAnchor="middle" y={12} fontFamily={YAZI} fontWeight={800} fontSize={44} fill={LACI}>{metin}</text>
  </g>
);

// 5) Kantin: tahminler
const Kantin = ({ uzunluk = 150 }: { uzunluk?: number }) => {
  const k = useCurrentFrame();
  const g = (b: number) => spring({ frame: k - b, fps: 30, config: { damping: 11 } });
  return (
    <Sahne uzunluk={uzunluk} arka="#fff1e6">
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {/* arka duvar: menü panosu, pencereler */}
        <rect x={0} y={0} width={1080} height={1320} fill="#ffe7d4" />
        <rect x={120} y={480} width={360} height={260} rx={18} fill={LACI} />
        <text x={300} y={560} textAnchor="middle" fontFamily={EL} fontSize={56} fill="#fff">KANTİN</text>
        <text x={300} y={630} textAnchor="middle" fontFamily={EL} fontSize={40} fill="#ffd2bd">tost · çay · ayran</text>
        <rect x={600} y={460} width={360} height={300} rx={18} fill="#cfe6ff" stroke="#fff" strokeWidth={14} />
        <rect x={0} y={1320} width={1080} height={600} fill="#e8c7a8" />
        <g transform="translate(540 1700) scale(1.35) translate(-540 -1640)">
        {/* kişiler */}
        <g transform="translate(190 1600)"><Kisi g={EMRE} ifade={k > 20 && k < 55 ? "konus" : "normal"} kare={k} sallan /></g>
        <g transform="translate(410 1640)"><Kisi g={ULAS} ifade={k > 110 ? "kararli" : "merakli"} kare={k} sallan /></g>
        <g transform="translate(650 1640)"><Kisi g={ZEYNEP} ifade={k > 50 && k < 85 ? "konus" : "normal"} kare={k} sallan /></g>
        <g transform="translate(880 1600)"><Kisi g={DENIZ} ifade={k > 80 && k < 115 ? "konus" : "gulumse"} kare={k} sallan /></g>
        {/* masa ve zarf */}
        <rect x={60} y={1480} width={960} height={50} rx={18} fill="#9b6b45" />
        <rect x={100} y={1530} width={880} height={300} fill="#8a5d3b" />
        <g transform="translate(540 1490) scale(0.75, 0.35)"><Zarf w={130} /></g>
        </g>
        <Balon x={300} y={1000} metin="Gizli hayranın!" gor={g(20)} sola />
        <Balon x={760} y={1160} metin="Borç senedi." gor={g(50)} />
        <Balon x={740} y={860} metin="Kesin şaka." gor={g(80)} />
      </svg>
      <Yazi metin="Herkesin bir tahmini vardı." y={230} />
    </Sahne>
  );
};

// 6) Gece, 03:12, zarf açılıyor
const Acilis = ({ uzunluk = 100 }: { uzunluk?: number }) => {
  const k = useCurrentFrame();
  const lamba = interpolate(k, [8, 12], [0, 1], sinir);
  const saat = k < 30 ? "03:11" : "03:12";
  const kapak = interpolate(k, [45, 70], [1, -1], yumusak);
  const kagit = interpolate(k, [65, 95], [0, 1], yumusak);
  return (
    <Sahne uzunluk={uzunluk} arka="#070c18">
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <radialGradient id="lambaIsik" cx="0.5" cy="0.3" r="0.7">
            <stop offset="0" stopColor="#ffdca0" stopOpacity={0.55} />
            <stop offset="1" stopColor="#ffdca0" stopOpacity={0} />
          </radialGradient>
        </defs>
        {/* masa */}
        <rect x={0} y={1080} width={1080} height={840} fill="#2a1d16" />
        <path d="M120,420 L960,420 L1180,1920 L-100,1920 Z" fill="url(#lambaIsik)" opacity={lamba} />
        {/* lamba */}
        <path d="M840,300 L1000,300 L1060,420 L780,420 Z" fill={LACI} />
        <rect x={905} y={140} width={24} height={170} fill="#22314f" />
        <DijitalSaat saat={saat} x={240} y={560} olcek={0.9} />
        {/* zarf ve çıkan kâğıt */}
        <g transform="translate(540 1300)">
          <g transform={`translate(0 ${-kagit * 260})`}>
            <rect x={-150} y={-120} width={300} height={220} fill="#fffdf6" />
            {[0, 1, 2].map((i) => <line key={i} x1={-110} y1={-70 + i * 40} x2={110} y2={-70 + i * 40} stroke="#c9d4e4" strokeWidth={5} />)}
          </g>
          <g transform="scale(1.5)"><Zarf w={130} kapak={kapak} yazili={kapak > 0.2} /></g>
        </g>
        {/* Ulaş'ın elleri */}
        <ellipse cx={300} cy={1390} rx={34} ry={44} fill={ULAS.ten} opacity={0.95} />
        <ellipse cx={780} cy={1390} rx={34} ry={44} fill={ULAS.ten} opacity={0.95} />
      </svg>
      <Vinyet guc={0.75} />
      <Yazi metin="O gece, aynı saatte, dayanamadı." basla={6} koyu y={230} />
    </Sahne>
  );
};

// 7) Not: el yazısı satır satır
const NOT_SATIRLARI = [
  "Sakın açma dedim, yine de açtın.",
  "Ben de her şeyi son geceye",
  "bırakan biriydim.",
  "Bu odada kaldım.",
  "Matematik I'den de kaldım.",
  "Sen kalma.",
  "Hafta hafta çalış,",
  "yanlışlarını sakla.",
];
const Not = ({ uzunluk = 280 }: { uzunluk?: number }) => {
  const k = useCurrentFrame();
  const bas = [13, 90, 129, 168, 204, 256, 285, 318, 354];
  const zoom = interpolate(k, [0, uzunluk], [1, 1.1], sinir);
  const imza = interpolate(k, [bas[8], bas[8] + 25], [0, 1], sinir);
  return (
    <Sahne uzunluk={uzunluk} arka="#24180f">
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 35%, rgba(255,214,150,.35) 0%, rgba(0,0,0,0) 65%)" }} />
      <div style={{ position: "absolute", left: 80, right: 80, top: 330, bottom: 300, background: "#fffdf6", borderRadius: 8, boxShadow: "0 30px 60px rgba(0,0,0,.45)", transform: `rotate(-1.5deg) scale(${zoom})`, padding: "80px 70px", backgroundImage: "repeating-linear-gradient(#fffdf6 0 78px, #dfe7f2 78px 81px)", backgroundPosition: "0 52px" }}>
        {NOT_SATIRLARI.map((s, i) => {
          const a = interpolate(k, [bas[i], bas[i] + Math.min(30, bas[i + 1] - bas[i])], [0, 100], sinir);
          const vurgu = s === "Sen kalma.";
          return (
            <div key={i} style={{ fontFamily: EL, fontWeight: 700, fontSize: vurgu ? 92 : 70, lineHeight: "81px", color: vurgu ? "#c2412d" : "#22314f", clipPath: `inset(0 ${100 - a}% 0 0)`, whiteSpace: "nowrap", marginTop: vurgu ? 20 : 0 }}>
              {s}
            </div>
          );
        })}
        <div style={{ fontFamily: EL, fontWeight: 700, fontSize: 58, color: SEFTALI, marginTop: 34, textAlign: "right", opacity: imza }}>— Bu odanın geçen yılki sahibi</div>
      </div>
      <Vinyet guc={0.6} />
    </Sahne>
  );
};

// 8) Takvim: finale 14 hafta, Ulaş gülümsüyor
const Takvim = ({ uzunluk = 100 }: { uzunluk?: number }) => {
  const k = useCurrentFrame();
  const daire = interpolate(k, [10, 40], [0, 1], sinir);
  const zoom = interpolate(k, [0, uzunluk], [1.05, 1], sinir);
  return (
    <Sahne uzunluk={uzunluk} arka="#f6eee4">
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ transform: `scale(${zoom})` }}>
        {/* takvim */}
        <g transform="translate(540 700) rotate(2)">
          <rect x={-330} y={-280} width={660} height={560} rx={20} fill="#fff" />
          <rect x={-330} y={-280} width={660} height={110} rx={20} fill={LACI} />
          <text textAnchor="middle" y={-205} fontFamily={YAZI} fontWeight={800} fontSize={48} fill="#fff">EYLÜL</text>
          {Array.from({ length: 28 }).map((_, i) => (
            <text key={i} x={-270 + (i % 7) * 90} y={-110 + Math.floor(i / 7) * 80} textAnchor="middle" fontFamily={YAZI} fontWeight={600} fontSize={34} fill="#8a9bb2">{i + 1}</text>
          ))}
          <text textAnchor="middle" y={250} fontFamily={EL} fontWeight={700} fontSize={64} fill="#c2412d">Finale 14 hafta</text>
          <ellipse cx={0} cy={232} rx={250} ry={56} fill="none" stroke="#c2412d" strokeWidth={6} strokeDasharray={1200} strokeDashoffset={1200 * (1 - daire)} />
        </g>
        <g transform="translate(540 1470) scale(2.2)">
          <Kafa g={ULAS} ifade={k < 75 ? "saskin" : "gulumse"} kare={k} />
        </g>
        <rect x={300} y={1600} width={480} height={400} rx={120} fill={ULAS.ust} />
      </svg>
      <Yazi metin="Ulaş'ın 14 haftası vardı. Ve artık bir planı." basla={40} y={1040} />
    </Sahne>
  );
};

// 9) e-üni tanıtımı
const Tanitim = ({ uzunluk = 125 }: { uzunluk?: number }) => {
  const k = useCurrentFrame();
  const g = (b: number) => spring({ frame: k - b, fps: 30, config: { damping: 15 } });
  const satirlar = [
    ["Pzt", "Limit · 1. hafta testi"],
    ["Sal", "Türev kuralları"],
    ["Çar", "Yanlış defteri tekrarı"],
    ["Per", "Zincir kuralı"],
  ];
  return (
    <Sahne uzunluk={uzunluk} arka="#f3f9ff">
      <AbsoluteFill style={{ alignItems: "center", fontFamily: YAZI }}>
        <Img src={staticFile("e-uni-logo.svg")} style={{ width: 460, marginTop: 250, transform: `scale(${g(0)})` }} />
        <div style={{ marginTop: 60, width: 640, background: LACI, borderRadius: 56, padding: 22, transform: `translateY(${(1 - g(12)) * 300}px)`, opacity: g(12) }}>
          <div style={{ background: "#fff", borderRadius: 40, padding: "36px 34px" }}>
            <div style={{ fontSize: 30, color: MAVI, fontWeight: 700 }}>Finale 14 hafta</div>
            <div style={{ fontSize: 46, color: LACI, fontWeight: 800, marginTop: 6 }}>Çalışma planın</div>
            {satirlar.map(([gun, is], i) => (
              <div key={i} style={{ display: "flex", gap: 20, alignItems: "center", marginTop: 22, opacity: g(25 + i * 8) }}>
                <div style={{ width: 84, height: 60, borderRadius: 14, background: i === 0 ? SEFTALI : "#e8f1fb", color: i === 0 ? "#fff" : LACI, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 800 }}>{gun}</div>
                <div style={{ fontSize: 34, color: LACI, fontWeight: 600 }}>{is}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 56, fontSize: 46, fontWeight: 800, color: LACI, textAlign: "center", padding: "0 90px", lineHeight: 1.25, opacity: g(10) }}>
          Sınav tarihini gir, her gün ne çalışacağın hazır.
        </div>
        <div style={{ marginTop: 30, background: SEFTALI, color: "#fff", borderRadius: 999, padding: "18px 42px", fontSize: 40, fontWeight: 700, opacity: g(120) }}>Her dersin 1. haftası ücretsiz · Link profilde</div>
      </AbsoluteFill>
    </Sahne>
  );
};

// 10) Bir yıl sonra: Ulaş zarfı aynı kapının altından itiyor (koridordan)
const BirYilSonra = ({ uzunluk = 125 }: { uzunluk?: number }) => {
  const k = useCurrentFrame();
  const it = interpolate(k, [35, 85], [0, 1], yumusak);
  const karar = interpolate(k, [uzunluk - 25, uzunluk], [0, 1], sinir);
  return (
    <Sahne uzunluk={uzunluk} arka="#3a2f2a">
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {/* koridor: sıcak loş ışık */}
        <rect x={0} y={0} width={1080} height={1350} fill="#4a3c35" />
        <ellipse cx={540} cy={120} rx={160} ry={40} fill="#ffe1a0" opacity={0.7} />
        <path d="M380,120 L700,120 L1000,1350 L80,1350 Z" fill="#ffe1a0" opacity={0.07} />
        {/* kapı 214 */}
        <rect x={250} y={300} width={580} height={1050} fill="#6b4a36" />
        <rect x={420} y={420} width={240} height={90} rx={10} fill="#d9b779" />
        <text x={540} y={485} textAnchor="middle" fontFamily={YAZI} fontWeight={800} fontSize={60} fill="#3a2a1d">214</text>
        <circle cx={770} cy={840} r={22} fill="#d9b779" />
        <rect x={0} y={1350} width={1080} height={570} fill="#2f2622" />
        <rect x={250} y={1342} width={580} height={10} fill="#0b0806" />
        {/* zarf ve şeftali kollu el */}
        <g transform={`translate(${540} ${1600 - it * 250}) scale(${1 - it * 0.45}, ${0.42 - it * 0.25})`} opacity={1 - interpolate(it, [0.85, 1], [0, 1], sinir)}>
          <Zarf w={150} isim="" />
        </g>
        <g transform={`translate(${700 - it * 40} ${1760 - it * 230})`}>
          <rect x={0} y={-30} width={420} height={110} rx={55} fill={ULAS.ust} />
          <ellipse cx={0} cy={20} rx={50} ry={42} fill={ULAS.ten} />
        </g>
      </svg>
      <Vinyet guc={0.6} />
      <Yazi metin="Bir yıl sonra. 03:12" koyu y={230} />
      <AbsoluteFill style={{ background: "#000", opacity: karar }} />
    </Sahne>
  );
};

// [bileşen, uzunluk (kare), ses: başlangıç sn, bitiş sn, sahne içi gecikme (kare)]
const SAHNELER: [React.FC<{ uzunluk?: number }>, number, number, number, number][] = [
  [KapiAlti, 135, 0, 3.85, 12],
  [Uyanis, 170, 3.85, 8.7, 10],
  [Supheliler, 145, 8.7, 12.55, 6],
  [ErtesiGun, 135, 12.55, 16.45, 6],
  [Kantin, 132, 16.45, 20.4, 6],
  [Acilis, 108, 20.4, 23.4, 6],
  [Not, 372, 23.4, 35.2, 6],
  [Takvim, 122, 35.2, 38.8, 6],
  [Tanitim, 200, 38.8, 44.95, 6],
  [BirYilSonra, 150, 44.95, 48.51, 10],
];
export const SAKIN_ACMA_SURE = SAHNELER.reduce((t, [, u]) => t + u, 0);

export const SakinAcma = () => {
  let bas = 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {SAHNELER.map(([S, u, sesBas, sesSon, gecikme], i) => {
        const el = (
          <Sequence key={i} from={bas} durationInFrames={u}>
            <S uzunluk={u} />
            <Sequence from={gecikme}>
              <Audio src={staticFile("sakin-acma-ses.mp3")} trimBefore={Math.round(sesBas * 30)} trimAfter={Math.round(sesSon * 30)} />
            </Sequence>
          </Sequence>
        );
        bas += u;
        return el;
      })}
    </AbsoluteFill>
  );
};
