#!/usr/bin/env python3
"""Fırat Üniversitesi Adli Bilişim Mühendisliği: bölümün resmi "2020 Müfredatı Ders İçerikleri" belgesinden ders + konu.
Yarıyıl ders kodundan çıkarılır (ABM105: 1. sınıf, son hane tek → güz)."""
import json, os, re, subprocess, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "mufredat"))
from arastirma import indir  # noqa: E402

URL = "https://abmtf.firat.edu.tr/subdomain_files/abm.tf.firat.edu.tr/files/80/D%C3%B6k%C3%BCmanlar/Lisans/2020dersi%C3%A7erikleri.pdf"
t = subprocess.run(["pdftotext", "-layout", indir(URL), "-"], capture_output=True, text=True).stdout
bloklar = re.split(r"\n\s*Kodu\s+DERSİN ADI.*\n", t)
dersler = []
for b in bloklar[1:]:
    ust, _, govde = b.partition("Ders İçeriği")
    m = re.search(r"\b([A-ZÇĞİÖŞÜ]{2,4})\s?(\d)(\d)(\d)\b", ust)
    if not m:
        continue
    kod = m.group(1) + m.group(2) + m.group(3) + m.group(4)
    ad = re.sub(r"\b[A-ZÇĞİÖŞÜ]{2,4}\s?\d{3}\b|\s\d+(?=\s|$)", " ", ust)
    ad = re.sub(r"\s+", " ", ad).strip()
    icerik = re.sub(r"\s+", " ", govde.split("Ders Kitabı")[0]).strip()
    yil, son = int(m.group(2)), int(m.group(4))
    if not ad or yil > 4 or re.search(r"(?i)staj|bitirme|seminer|yabancı dil|ingilizce|türk dili|atatürk", ad):
        continue
    parca = [p.strip(" .") for p in re.split(r"\.\s|;", icerik) if len(p.strip(" .")) > 3]
    if len(parca) < 6:
        parca = [p.strip(" .") for p in re.split(r"\.\s|;|,", icerik) if len(p.strip(" .")) > 3]
    while len(parca) > 14:
        i = min(range(len(parca) - 1), key=lambda j: len(parca[j]) + len(parca[j + 1]))
        parca[i:i + 2] = [parca[i] + ", " + parca[i + 1]]
    dersler.append({"yy": (yil - 1) * 2 + (1 if son % 2 else 2), "kod": kod, "ad": ad, "tur": "Z",
                    "konular": [[i + 1, p[:1].upper() + p[1:]] for i, p in enumerate(parca)]})
yol = "/tmp/katalog-arastirma/adli-bilisim-muhendisligi/firat.json"
os.makedirs(os.path.dirname(yol), exist_ok=True)
json.dump({"universite": "Fırat Üniversitesi", "program": "Adli Bilişim Mühendisliği", "kaynak": URL, "dersler": dersler}, open(yol, "w"), ensure_ascii=False, indent=1)
print(len(dersler), "ders")
for d in dersler: print(d["yy"], d["kod"], d["ad"], len(d["konular"]))
