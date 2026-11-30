# NVİ aracı sunucusu kurulumu

**Neden gerekli:** NVİ kimlik servisi (tckimlik.nvi.gov.tr) yurt dışından gelen bağlantıları yanıtsız kapatıyor.
Site Vercel'de (Frankfurt) çalıştığı için kimlik sorgusunu Türkiye'deki küçük bir sunucu üzerinden yapıyoruz.

## 1. Türkiye'de bir sunucu (VPS) kirala
En küçük paket yeter (1 çekirdek, 1 GB RAM, Ubuntu 24.04). Türkiye lokasyonlu herhangi bir sağlayıcı olur.

## 2. Bir alt alan adı yönlendir
Alan adı panelinden `nvi.ALANADIN.com` için sunucunun IP'sine **A kaydı** ekle.

## 3. Sunucuda (SSH ile bağlanıp sırayla çalıştır)
```bash
sudo apt-get update && sudo apt-get install -y nodejs caddy
sudo mkdir -p /opt/nvi-araci
# sunucu.mjs dosyasını /opt/nvi-araci/ içine kopyala (bu klasördeki dosya)
```

Rastgele anahtar üret (bunu Vercel'e de gireceksin, kimseyle paylaşma):
```bash
openssl rand -hex 32
```

`/etc/systemd/system/nvi-araci.service`:
```ini
[Unit]
Description=e-uni NVI aracisi
After=network.target

[Service]
Environment=ARACI_ANAHTAR=BURAYA_URETTIGIN_ANAHTAR
ExecStart=/usr/bin/node /opt/nvi-araci/sunucu.mjs
Restart=always
DynamicUser=yes

[Install]
WantedBy=multi-user.target
```

`/etc/caddy/Caddyfile` (HTTPS sertifikasını Caddy kendisi alır):
```
nvi.ALANADIN.com {
  reverse_proxy 127.0.0.1:8787
}
```

```bash
sudo systemctl daemon-reload && sudo systemctl enable --now nvi-araci && sudo systemctl reload caddy
curl https://nvi.ALANADIN.com/saglik   # "ok" yazmalı
```

## 4. Vercel ortam değişkenleri
| Ad | Değer |
|---|---|
| `NVI_SERVIS_URL` | `https://nvi.ALANADIN.com/Service/KPSPublic.asmx` |
| `NVI_YABANCI_SERVIS_URL` | `https://nvi.ALANADIN.com/Service/KPSPublicYabanciDogrula.asmx` |
| `NVI_ARACI_ANAHTAR` | 3. adımda ürettiğin anahtar |

Kaydedip yeniden dağıt (Redeploy). `/api/durum` sayfasında NVİ satırı yeşil olmalı.

**Gizlilik:** Aracı sunucu TC, ad, soyad gibi bilgileri kaydetmez; yalnızca NVİ'ye iletir ve yanıtı geri verir.
