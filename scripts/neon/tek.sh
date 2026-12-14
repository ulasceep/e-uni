#!/bin/bash
# Kuyruktaki tek iş: hafta zaten varsa, DUR dosyası varsa ya da tur süresi dolduysa atlar
# Kullanım: bash tek.sh <bolum-klasoru> <ders.json> <hafta-no>
S=$(cd "$(dirname "$0")" && pwd); R=$(cd "$S/../.." && pwd); N=$R/.neon
[ -e $N/DUR ] && exit 0
[ $(date +%s) -gt $(cat $N/SONVAKIT 2>/dev/null || echo 0) ] && exit 0
K=$(python3 -c "import json;print(json.load(open('$2'))['klasor'])"); NN=$(printf %02d $3)
[ -e $R/$K/hafta-$NN.md ] && exit 0
mkdir $N/is/.al-$(basename $K)-$NN 2>/dev/null || exit 0     # aynı haftayı iki işçi almasın
bash $S/hafta.sh "$1" "$2" "$3" >/dev/null 2>&1; KOD=$?
[ $KOD -eq 3 ] && touch $N/DUR      # kota dolu: kuyruğu durdur
rmdir $N/is/.al-$(basename $K)-$NN
# kota bitti mi? Claude kotası da bittiyse kuyruğu durdur
if grep -q RESOURCE_EXHAUSTED $N/log/$(basename $K)-$NN.log; then
  CK=$($HOME/.local/bin/agy usage 2>/dev/null | awk -F'\t' '/^Claude/ && /Five Hour/{gsub("%","",$3); print $3}')
  [ "${CK:-0}" -lt 10 ] && touch $N/DUR
fi
