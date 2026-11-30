import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Marka renkleri: lacivert #1b3558, mavi #1f6cba, şeftali #f08a5d
export const Deneme = () => {
  const kare = useCurrentFrame();
  const { fps } = useVideoConfig();
  const giris = spring({ frame: kare, fps, config: { damping: 14 } });
  const alt = interpolate(kare, [25, 45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#f3f9ff", justifyContent: "center", alignItems: "center", fontFamily: "sans-serif" }}>
      <div style={{ fontSize: 220, fontWeight: 800, color: "#1b3558", transform: `scale(${giris})` }}>
        e-üni<span style={{ color: "#f08a5d" }}>.</span>
      </div>
      <div style={{ fontSize: 64, color: "#1f6cba", marginTop: 40, opacity: alt, transform: `translateY(${(1 - alt) * 40}px)` }}>
        Sınavlarına akıllıca hazırlan
      </div>
    </AbsoluteFill>
  );
};
