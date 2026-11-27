# Logo üretimi için: sitenin yazı tipi (Plus Jakarta Sans, .next derlemesinden) ile metni vektör yola çevirir. Geliştirici aracı.
import io, uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
_SRC = "/home/user/e-uni/.next/static/media/636a5ac981f94f8b-s.p.woff2"      # latin
_EXT = "/home/user/e-uni/.next/static/media/9e7b0a821b9dfcb4-s.p.woff2"      # latin-ext (İ, Ş, Ğ…)
_cache = {}
def _font(w, src=_SRC):
    if (w, src) not in _cache:
        f = TTFont(src); f.flavor = None
        f = instancer.instantiateVariableFont(f, {"wght": w})
        b = io.BytesIO(); f.save(b); d = b.getvalue()
        _cache[(w, src)] = (f, f.getGlyphSet(), hb.Font(hb.Face(d)), f["head"].unitsPerEm)
    return _cache[(w, src)]
def _parcala(metin, w):
    """metni latin / latin-ext yazı tipi parçalarına böler"""
    cmap = _font(w)[0].getBestCmap()
    parca = []
    for ch in metin:
        src = _SRC if ord(ch) in cmap or ch == " " else _EXT
        if parca and parca[-1][1] == src: parca[-1][0] += ch
        else: parca.append([ch, src])
    return parca
def yazi(metin, boyut, x0=0, taban=0, agirlik=800, izleme=0.0):
    """→ (svg path d, genişlik). Harfler vektöre çevrilir."""
    out = harfler(metin, boyut, x0, taban, agirlik, izleme)
    son = out[-1][1] + out[-1][2] if out else x0
    return " ".join(d for d, _, _ in out), son - x0
def harfler(metin, boyut, x0=0, taban=0, agirlik=800, izleme=0.0):
    """her harf ayrı: [(d, x_başlangıç, genişlik)]"""
    x = x0; out = []
    for parca, src in _parcala(metin, agirlik):
        f, gs, hf, upm = _font(agirlik, src)
        b = hb.Buffer(); b.add_str(parca); b.guess_segment_properties(); hb.shape(hf, b, {"kern": True})
        s = boyut / upm
        for inf, pos in zip(b.glyph_infos, b.glyph_positions):
            pen = SVGPathPen(gs)
            gs[f.getGlyphName(inf.codepoint)].draw(TransformPen(pen, (s, 0, 0, -s, x + pos.x_offset * s, taban)))
            w = pos.x_advance * s; out.append((pen.getCommands(), x, w)); x += w + izleme * boyut
    return out
