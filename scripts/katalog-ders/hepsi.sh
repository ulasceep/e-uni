#!/bin/bash
# Verisi toplanmış bütün bölümlerin kataloğunu üretir ve özet basar
cd "$(dirname "$0")/../.."
grep -v '^#' scripts/katalog-ders/bolumler.tsv | while IFS=$'\t' read -r bolum desen onek; do
  [ -d "/tmp/katalog-arastirma/$bolum" ] && [ -n "$(ls /tmp/katalog-arastirma/$bolum)" ] || { echo "$bolum: VERİ YOK"; continue; }
  python3 scripts/katalog-ders/birlestir.py "$bolum" "$onek" > "/tmp/claude-0/bl-$bolum.txt" 2>&1
  ozet=$(grep "okul →" "/tmp/claude-0/bl-$bolum.txt" | sed 's/ (.*//')
  konusuz=$(grep -c "konu=0" "/tmp/claude-0/bl-$bolum.txt")
  echo "$ozet · konusuz=$konusuz"
done
