#!/usr/bin/env python3
"""Eşleme kuralları (arastirma.ESLEME) değişince kayıtlı planların havuz bağlantılarını ağa çıkmadan yeniden hesaplar.
Elle düzeltilmiş bağlantılar dosyadaki "elle": {kod: havuz} alanında tutulur ve korunur.

  python3 scripts/mufredat/yeniden_esle.py [bolum]
"""
import glob, json, os, sys, io, contextlib
sys.path.insert(0, os.path.dirname(__file__))
from arastirma import KOK, plan_yaz

bolum = sys.argv[1] if len(sys.argv) > 1 else "bilgisayar"
for f in sorted(glob.glob(os.path.join(KOK, "icerik", "okul-mufredatlari", bolum, "*.json"))):
    p = json.load(open(f, encoding="utf-8"))
    satirlar = [(d["yy"], d["kod"], d["ad"], d["tur"]) for d in p["dersler"]]
    with contextlib.redirect_stdout(io.StringIO()):
        v = plan_yaz(os.path.basename(f)[:-5], p["universite"], p["program"], p["kaynak"], p.get("plan"), satirlar, bolum, p.get("elle"))
    v["erisim"] = p["erisim"]
    if p.get("elle"):
        v["elle"] = p["elle"]
    json.dump(v, open(f, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("yeniden eşlendi")
