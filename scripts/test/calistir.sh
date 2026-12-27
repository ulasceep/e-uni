#!/usr/bin/env bash
# Otomatik testler: yerel veritabanı + sahte servisler + derlenmiş site (port 3199) üzerinde uçtan uca test.
# Kullanım: npm run test          (önce derler)
#           npm run test -- --hizli  (son derlemeyi kullanır)
set -euo pipefail
cd "$(dirname "$0")/../.."
export DATABASE_URL="${DATABASE_URL:-postgres://postgres:postgres@localhost:5432/euni}"
# Test anahtarları (gerçek değil): sahte servislerle konuşur
export PAYTR_MERCHANT_ID=test PAYTR_MERCHANT_KEY=test-anahtar PAYTR_MERCHANT_SALT=test-tuz PAYTR_API_URL=http://localhost:54401/
export RESEND_API_URL=http://localhost:54403 RESEND_API_KEY=re_test EPOSTA_GONDEREN="e-üni <test@ornek.com>"
export NVI_SERVIS_URL=http://localhost:54400 NVI_YABANCI_SERVIS_URL=http://localhost:54400 NVI_ARACI_ANAHTAR=
export ANTHROPIC_BASE_URL=http://localhost:54402 ANTHROPIC_API_KEY=sk-ant-test SAHTE_AI_GECIKME=50
export CRON_SECRET=test-cron TEST_HATA_ROTASI=1 HATA_EPOSTA=hata@ornek.com SITE_SIFRESI= SITE_KAPALI=

(service postgresql start >/dev/null 2>&1 || true)
PIDLER=()
temizle() { for p in "${PIDLER[@]}"; do kill "$p" 2>/dev/null || true; done; }
trap temizle EXIT

node scripts/test/sahte-servisler.mjs > /tmp/e-uni-test-sahte.log 2>&1 & PIDLER+=($!)
if [[ "${1:-}" != "--hizli" || ! -d .next ]]; then npx next build > /tmp/e-uni-test-derleme.log 2>&1 || { tail -30 /tmp/e-uni-test-derleme.log; exit 1; }; fi
node node_modules/next/dist/bin/next start -p 3199 > /tmp/e-uni-test-sunucu.log 2>&1 & PIDLER+=($!)
for _ in $(seq 1 60); do curl -s -o /dev/null http://localhost:3199/giris && break; sleep 1; done
node --no-warnings scripts/test/formul.mjs
node --no-warnings scripts/test/arac.mjs
node scripts/test/uctan-uca.mjs
