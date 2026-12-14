#!/bin/bash
# Bir bölümün tüm eksik haftalarını yy sırasıyla, paralel işçilerle yazar.
# Kullanım: bash scripts/neon/kuyruk.sh <bolum-klasoru> [işçi-sayısı=4] [tur-dakika=95]
#   örnek: bash scripts/neon/kuyruk.sh scripts/neon/bolumler/hemsirelik 4
# Durdurmak için: touch .neon/DUR   (çalışan haftalar biter, yenisi başlamaz)
S=$(cd "$(dirname "$0")" && pwd); R=$(cd "$S/../.." && pwd); N=$R/.neon
BK=$(cd "$1" && pwd); P=${2:-4}; DK=${3:-95}
mkdir -p $N/is $N/log
# ikinci ekip (EKIP ayarlı) ana kuyruğun kilitlerine dokunmaz
[ -z "${EKIP:-}" ] && { rm -f $N/DUR; rmdir $N/is/.al-* 2>/dev/null; }
echo $(( $(date +%s) + DK*60 )) > $N/SONVAKIT
# kuyruk: yy sırasına göre her dersin eksik haftaları
python3 - $BK $R > $N/kuyruk${EKIP:+-2}.txt <<'PY'
import json,sys,glob,os
bk,r=sys.argv[1:]
ds=sorted((json.load(open(f))['yy'],f) for f in glob.glob(bk+'/dersler/*.json'))
for _,f in ds:
    k=json.load(open(f))['klasor']
    for h in range(1,15):
        if not os.path.exists(f"{r}/{k}/hafta-{h:02d}.md"): print(bk,f,h)
PY
[ "${TERS:-}" = 1 ] && tac $N/kuyruk${EKIP:+-2}.txt > $N/k.tmp && mv $N/k.tmp $N/kuyruk${EKIP:+-2}.txt   # TERS=1: son yarıyıllardan başla
echo "[$(date +%T)] ${EKIP:-ana} tur başladı: $(wc -l < $N/kuyruk${EKIP:+-2}.txt) eksik hafta, $P işçi" | tee -a $N/log/kuyruk.out
xargs -P $P -L 1 bash $S/tek.sh < $N/kuyruk${EKIP:+-2}.txt
echo "[$(date +%T)] tur bitti, yüklenen toplam: $(grep -l YÜKLENDİ $N/log/*-??.log 2>/dev/null | wc -l)" | tee -a $N/log/kuyruk.out
