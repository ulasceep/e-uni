#!/bin/bash
# bolumler.tsv'deki bölümleri sırayla araştırır: toplu.sh <başlangıç-satırı> <bitiş-satırı>  (yorum satırları hariç, 1'den başlar)
cd "$(dirname "$0")/../.."
grep -v '^#' scripts/katalog-ders/bolumler.tsv | sed -n "${1},${2}p" | while IFS=$'\t' read -r bolum desen onek; do
  echo "== $bolum" >&2
  python3 scripts/katalog-ders/arastir.py "$bolum" "$desen" 2>/dev/null > "/tmp/claude-0/ar-$bolum.log"
done
