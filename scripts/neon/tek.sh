#!/bin/bash
# Kuyruktaki tek iş: hafta zaten varsa, DUR dosyası varsa (elle durdurma) ya da tur süresi dolduysa atlar
# Kullanım: bash tek.sh <bolum-klasoru> <ders.json> <hafta-no>
S=$(cd "$(dirname "$0")" && pwd); R=$(cd "$S/../.." && pwd); N=$R/.neon
bitti(){ [ -e $N/DUR ] || [ $(date +%s) -gt $(cat $N/SONVAKIT 2>/dev/null || echo 0) ]; }
bitti && exit 0
# hiçbir modelde kota yoksa: kota açılana kadar bekle (15 dakikada bir yeniden dene)
while [ $(date +%s) -lt $(cat $N/BEKLE 2>/dev/null || echo 0) ]; do sleep 60; bitti && exit 0; done
K=$(python3 -c "import json;print(json.load(open('$2'))['klasor'])"); NN=$(printf %02d $3)
[ -e $R/$K/hafta-$NN.md ] && exit 0
mkdir $N/is/.al-$(basename $K)-$NN 2>/dev/null || exit 0     # aynı haftayı iki işçi almasın
bash $S/hafta.sh "$1" "$2" "$3" >/dev/null 2>&1; KOD=$?
[ $KOD -eq 3 ] && echo $(( $(date +%s) + 900 )) > $N/BEKLE
rmdir $N/is/.al-$(basename $K)-$NN
