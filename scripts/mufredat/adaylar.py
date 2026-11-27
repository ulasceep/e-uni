#!/usr/bin/env python3
"""
Aday ders planı adreslerini (web aramasından toplanan resmi sayfalar/PDF'ler) okula göre değerlendirir.

  python3 scripts/mufredat/adaylar.py <aday-listesi.txt> <alanlar.json>

aday-listesi: her satırda bir adres (isteğe bağlı: "adres | Üniversite adı").
alanlar.json: {"Üniversite adı": "alan.edu.tr"}. Adresin alan adı hangi okula aitse plan o okula yazılır.
Bir okul için birden çok aday varsa en çok yarıyılı ve zorunlu dersi kapsayan seçilir. Halihazırda planı olan okullar atlanır.
"""
import glob, json, os, re, sys
from urllib.parse import urlparse
sys.path.insert(0, os.path.dirname(__file__))
import genel
from arastirma import KOK, plan_yaz, sade

liste, alanlar = sys.argv[1], json.load(open(sys.argv[2], encoding="utf-8"))
zorla = "--zorla" in sys.argv
var = {json.load(open(f))["universite"] for f in glob.glob(os.path.join(KOK, "icerik/okul-mufredatlari/bilgisayar/*.json"))}
ters = {}
for ad, d in alanlar.items():
    ters.setdefault(d, []).append(ad)

def okul(url):
    host = urlparse(url).netloc.split(":")[0].lower()
    for d in sorted(ters, key=len, reverse=True):
        if host == d or host.endswith("." + d):
            return ters[d]
    return []

adaylar = {}
for satir in open(liste, encoding="utf-8"):
    satir = satir.strip()
    if not satir or satir.startswith("#"):
        continue
    # "!" ile başlayan satır elle doğrulanmıştır (bölüm/program denetimi atlanır)
    elle = satir.startswith("!")
    url, _, ad = [x.strip() for x in satir.lstrip("!").partition("|")]
    hedefler = [ad] if ad else okul(url)
    if not hedefler:
        print("? okul bulunamadı:", url); continue
    for u in hedefler:
        if u in var and not zorla:
            continue
        try:
            h, duz = genel.hucreler(url)
            s = genel.satirlar_genel(h)
            if len({r[0] for r in s}) < 6 and not url.lower().endswith(".pdf"):
                h2, duz2 = genel.tarayici_hucreleri(url)  # JavaScript ile yüklenen sayfa
                s2 = genel.satirlar_genel(h2)
                if len(s2) > len(s):
                    h, duz, s = h2, duz2, s2
        except Exception as e:
            print("✗", u, url, e); continue
        yy = len({r[0] for r in s}); z = sum(1 for r in s if r[3] == "Z")
        metin = sade(duz[:30000] + " " + url)
        uygun = elle or (re.search(genel.BOLUM, metin) and not re.search(r"cift ana ?dal|\bcap\b|cap plan|yandal|double major|minor program|yazilim muhendisligi bolumu", sade(url + " " + duz[:400])))
        print(f"{'·' if uygun else 'x'} {u[:40]:40} yy{yy} {len(s):3} ders ({z} zorunlu) {url[:90]}")
        if uygun and yy >= 7 and z >= 20:
            adaylar.setdefault(u, []).append(((yy, z), url, s, duz))

for u, l in adaylar.items():
    l.sort(key=lambda a: a[0], reverse=True)
    _, url, s, duz = l[0]
    yil = re.search(r"(20\d\d)\s*[-–/]\s*(20\d\d)", duz[:6000])
    plan = f"{yil.group(1)}-{yil.group(2)}" if yil else None
    if not plan and url.lower().endswith(".pdf"):
        import subprocess
        bilgi = subprocess.run(["pdfinfo", genel.indir(url)], capture_output=True, text=True).stdout
        m = re.search(r"CreationDate:.*?(20\d\d)", bilgi)
        plan = f"{m.group(1)} tarihli belge" if m else None
    kisa = re.sub(r"[^a-z0-9]+", "-", sade(alanlar[u].split(".")[0]))
    plan_yaz(kisa, u, "Bilgisayar Mühendisliği", url, plan, s)
