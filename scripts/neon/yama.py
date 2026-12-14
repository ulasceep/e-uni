# Denetçinin verdiği yamaları dosyalara uygular (denetçi dosyanın tamamını yeniden yazmaz → az token).
# Biçim:
#   ===YAMA: hafta-08.md===
#   <<<<ESKİ
#   (dosyadan birebir metin)
#   ====
#   (yeni metin)
#   >>>>
#   ===RAPOR===
# Kullanım: python3 yama.py <çıktı> <klasör>   → "RAPOR VAR/YOK, uygulandı X, bulunamadı Y" yazar
import re, sys, os
t = open(sys.argv[1]).read(); d = sys.argv[2]
rapor = '===RAPOR===' in t
govde = t.split('===RAPOR===')[0]
uyg = bul = 0; hatalar = []
for ad, blok in re.findall(r'^===YAMA: ((?:not|hafta)-\d\d\.md)===\s*\n(.*?)(?=^===YAMA:|\Z)', govde, flags=re.M | re.S):
    p = os.path.join(d, ad)
    if not os.path.exists(p): continue
    s = open(p).read()
    for eski, yeni in re.findall(r'^<<<<ESKİ\n(.*?)\n====\n(.*?)\n?>>>>\s*$', blok, flags=re.M | re.S):
        if s.count(eski) == 1:
            s = s.replace(eski, yeni); uyg += 1
        else:
            bul += 1; hatalar.append(eski[:80].replace('\n', ' '))
    open(p, 'w').write(s)
print(f"RAPOR {'VAR' if rapor else 'YOK'}, uygulandı {uyg}, bulunamadı {bul}")
for h in hatalar[:5]: print("  bulunamadı:", h)
