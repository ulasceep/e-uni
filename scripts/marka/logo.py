#!/usr/bin/env python3
"""
e-üni logosu ("Kitap ü"): "ü"nün iki noktası açık bir kitap, "i"nin noktası şeftali rengi.
Tek kaynaktan üretir: marka/ altındaki SVG'ler, src/components/Logo.tsx (satır içi SVG, koyu modda renkler değişir).
PNG'ler ve uygulama simgeleri için ardından: node scripts/marka/simgeler.mjs
Gerekenler: pip install fonttools brotli uharfbuzz · önce `npx next build` (yazı tipi .next'ten okunur)
"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from font import harfler, _font
from fontTools.pens.boundsPen import BoundsPen

KOK = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
RENK = {"laci": "#1B3558", "mavi": "#1F6CBA", "gok": "#3E9BF2", "seftali": "#F08A5D", "acik": "#68B4FB", "buz": "#9FD0FF"}

# ---- geometri (birim: px, 110 px yazı boyutu) ----
B, TABAN = 110, 172
hs = harfler("e-unı", B, 0, TABAN, agirlik=700, izleme=-0.02)
METIN = " ".join(d for d, _, _ in hs)
ux, uw = hs[2][1], hs[2][2]; ix, iw = hs[4][1], hs[4][2]
KITAP_X, KITAP_Y = ux + uw / 2 - 37, 62
SOL = "M0,0 q18,-10 36,0 v26 q-18,-10 -36,0 z"
SAG = "M38,0 q18,-10 36,0 v26 q-18,-10 -36,0 z"
NOKTA = (ix + iw / 2 - 1, 76, 11)

# sınırlar
f, gs, _, upm = _font(700)
bp = BoundsPen(None)
from fontTools.pens.transformPen import TransformPen
for (d, x, w), ch in zip(hs, "e-unı"):
    gs[f.getBestCmap()[ord(ch)]].draw(TransformPen(bp, (B / upm, 0, 0, -B / upm, x, TABAN)))
x0, y0, x1, y1 = bp.bounds
x0 = min(x0, KITAP_X); x1 = max(x1, NOKTA[0] + NOKTA[2], KITAP_X + 74); y0 = min(y0, KITAP_Y - 5); 
PAY = 4
VB = (round(x0 - PAY, 2), round(y0 - PAY, 2), round(x1 - x0 + 2 * PAY, 2), round(y1 - y0 + 2 * PAY, 2))

def logo_svg(metin_rengi, sol, sag, nokta, olcek=10):
    vb = " ".join(map(str, VB))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{VB[2]*olcek:.0f}" height="{VB[3]*olcek:.0f}" role="img" aria-label="e-üni">'
            f'<path d="{METIN}" fill="{metin_rengi}"/>'
            f'<g transform="translate({KITAP_X:.2f} {KITAP_Y})"><path d="{SOL}" fill="{sol}"/><path d="{SAG}" fill="{sag}"/></g>'
            f'<circle cx="{NOKTA[0]:.2f}" cy="{NOKTA[1]}" r="{NOKTA[2]}" fill="{nokta}"/></svg>')

# ---- simge: lacivert yuvarlatılmış kare içinde kitaplı "ü" ----
U = harfler("u", 300, 0, 0, agirlik=700)[0]
U_D, U_W = U[0], U[2]
def simge_svg(zemin=True, yuvarlak=True, olcek=4, tek_renk=None, guvenli=1.0):
    """512×512 simge. guvenli<1: maskelenebilir simge için içerik küçültülür. tek_renk: bildirim rozeti (tek renk siluet)"""
    s = 512
    k = guvenli
    ic = (f'<g transform="translate(256 256) scale({k}) translate(-256 -256)">'
          f'<path d="{U_D}" fill="{tek_renk or "#FFFFFF"}" transform="translate({256 - U_W / 2:.2f} 392)"/>'
          f'<g transform="translate(256 132) scale(2.6) translate(-37 0)"><path d="{SOL}" fill="{tek_renk or RENK["acik"]}"/><path d="{SAG}" fill="{tek_renk or RENK["buz"]}"/></g>'
          f'<circle cx="398" cy="114" r="30" fill="{tek_renk or RENK["seftali"]}"/></g>')
    arka = ""
    if zemin:
        arka = (f'<defs><linearGradient id="z" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22426E"/><stop offset="1" stop-color="{RENK["laci"]}"/></linearGradient></defs>'
                + (f'<rect width="512" height="512" rx="{116 if yuvarlak else 0}" fill="url(#z)"/>'))
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="{s*olcek}" height="{s*olcek}">{arka}{ic}</svg>'

def paylasim_svg():
    """1200×630 sosyal medya paylaşım görseli (opengraph-image)"""
    from font import yazi
    k = 2.3; gw, gh = VB[2] * k, VB[3] * k
    gx, gy = (1200 - gw) / 2, 120
    slogan, sw = yazi("Üniversite sınavlarına akıllıca hazırlan.", 44, 0, 0, agirlik=700, izleme=-0.01)
    alt, aw = yazi("Konu anlatımı · Testler · Örnek vize ve final · Kişisel çalışma planı", 24, 0, 0, agirlik=600)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">'
            f'<defs><radialGradient id="a" cx=".15" cy=".1" r=".7"><stop offset="0" stop-color="#C9E3FF"/><stop offset="1" stop-color="#F3F9FF" stop-opacity="0"/></radialGradient>'
            f'<radialGradient id="b" cx=".95" cy="1" r=".6"><stop offset="0" stop-color="#FFE0D2"/><stop offset="1" stop-color="#F3F9FF" stop-opacity="0"/></radialGradient>'
            f'<linearGradient id="s" x1="0" x2="1"><stop offset="0" stop-color="{RENK["laci"]}"/><stop offset=".35" stop-color="{RENK["mavi"]}"/><stop offset=".7" stop-color="{RENK["gok"]}"/><stop offset="1" stop-color="{RENK["seftali"]}"/></linearGradient></defs>'
            f'<rect width="1200" height="630" fill="#F3F9FF"/><rect width="1200" height="630" fill="url(#a)"/><rect width="1200" height="630" fill="url(#b)"/>'
            f'<rect width="1200" height="10" fill="url(#s)"/>'
            f'<g transform="translate({gx - VB[0]*k:.1f} {gy - VB[1]*k:.1f}) scale({k})">'
            f'<path d="{METIN}" fill="{RENK["laci"]}"/><g transform="translate({KITAP_X:.2f} {KITAP_Y})"><path d="{SOL}" fill="{RENK["mavi"]}"/><path d="{SAG}" fill="{RENK["gok"]}"/></g>'
            f'<circle cx="{NOKTA[0]:.2f}" cy="{NOKTA[1]}" r="{NOKTA[2]}" fill="{RENK["seftali"]}"/></g>'
            f'<path d="{slogan}" fill="{RENK["laci"]}" transform="translate({600 - sw/2:.1f} {gy + gh + 80:.1f})"/>'
            f'<path d="{alt}" fill="{RENK["mavi"]}" transform="translate({600 - aw/2:.1f} {gy + gh + 130:.1f})"/></svg>')


if __name__ == "__main__":
    m = os.path.join(KOK, "marka")
    os.makedirs(os.path.join(m, "eski"), exist_ok=True)
    for ad in ("renkli", "beyaz", "ikon"):
        for uz in ("svg", "png"):
            eski = os.path.join(m, f"e-uni-logo-{ad}.{uz}")
            if os.path.exists(eski) and not os.path.exists(os.path.join(m, "eski", f"e-uni-logo-{ad}.{uz}")):
                os.rename(eski, os.path.join(m, "eski", f"e-uni-logo-{ad}.{uz}"))
    open(os.path.join(m, "e-uni-logo.svg"), "w").write(logo_svg(RENK["laci"], RENK["mavi"], RENK["gok"], RENK["seftali"]))
    open(os.path.join(m, "e-uni-logo-beyaz.svg"), "w").write(logo_svg("#FFFFFF", RENK["acik"], RENK["buz"], RENK["seftali"]))
    open(os.path.join(m, "e-uni-simge.svg"), "w").write(simge_svg())
    open(os.path.join(m, "e-uni-simge-maskelenebilir.svg"), "w").write(simge_svg(yuvarlak=False, guvenli=0.78))
    open(os.path.join(m, "e-uni-rozet.svg"), "w").write(simge_svg(zemin=False, tek_renk="#FFFFFF"))
    open(os.path.join(m, "e-uni-paylasim.svg"), "w").write(paylasim_svg())
    # site bileşeni: renkler CSS değişkenlerinden (koyu modda kendiliğinden açılır)
    vb = " ".join(map(str, VB))
    tsx = f'''// Bu dosya scripts/marka/logo.py tarafından üretilir; elle düzenlemeyin.
// e-üni logosu: "ü"nün noktaları açık bir kitap, "i"nin noktası şeftali. Renkler temadan gelir (koyu modda açılır).
export default function Logo({{ beyaz = false, className = "h-11 w-auto" }}: {{ beyaz?: boolean; className?: string }}) {{
  return (
    <svg viewBox="{vb}" className={{className}} role="img" aria-label="e-üni">
      <path d="{METIN}" className={{beyaz ? "fill-white" : "fill-mavi-900"}} />
      <g transform="translate({KITAP_X:.2f} {KITAP_Y})">
        <path d="{SOL}" className={{beyaz ? "fill-mavi-400" : "fill-mavi-600"}} />
        <path d="{SAG}" className={{beyaz ? "fill-mavi-300" : "fill-mavi-500"}} />
      </g>
      <circle cx="{NOKTA[0]:.2f}" cy="{NOKTA[1]}" r="{NOKTA[2]}" className="fill-marka-seftali" />
    </svg>
  );
}}
'''
    open(os.path.join(KOK, "src/components/Logo.tsx"), "w").write(tsx)
    print("viewBox", VB)
