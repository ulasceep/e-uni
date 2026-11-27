#!/usr/bin/env python3
"""
Reels seslendirmesi: Chatterbox çok dilli ses modeli (MIT lisans, ticari kullanım serbest) ile Türkçe konuşma üretir,
her cümleyi videodaki sahnesinin başlangıç saniyesine yerleştirir, sesi -14 LUFS'e dengeler ve videoya ekler.

  HF_HUB_DISABLE_XET=1 <venv>/bin/python scripts/instagram/seslendir.py 01-tanitim
Gerekenler (ayrı sanal ortamda): pip install chatterbox-tts faster-whisper
Kontrol: her cümle Whisper ile geri yazıya çevrilir, metinle benzerliği yazdırılır.
"""
import json, os, subprocess, sys, difflib, re
KOK = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
REELS = os.path.join(KOK, "marka/instagram/reels")
GECICI = "/tmp/claude-0/tara/ses/parca"

# (başlangıç sn, bitiş sn, metin) — SESLENDIRME.md ile aynı
METIN = {
    "01-tanitim": [
        (0.3, 4.6, "Vize final dönemi geldi. Sınavlarına akıllıca hazırlan: e-üni."),
        (4.8, 10.6, "Bölümünün bütün dersleri burada; sınıf ve döneme göre, konu konu."),
        (10.8, 16.6, "Her haftanın konu anlatımı ve örnek çözümleri hazır."),
        (16.8, 23.4, "Test çöz, puanını anında gör. Yanlışların deftere düşer, zamanı gelince yeniden sorulur."),
        (23.6, 29.4, "Kişisel asistanın zayıf konularını bulur, sana özel tekrar önerir."),
        (29.6, 35.4, "Sınav tarihini gir; her gün ne çalışacağın hazır."),
        (35.6, 41.6, "Kampüste, okulundaki öğrencilerle soru sor, deneyim paylaş."),
        (41.8, 47.6, "Telefonunda da cebinde: otobüste konu oku, arada test çöz."),
        (47.8, 53.6, "Hesaplar kimlikle doğrulanır, her girişte e-posta kodu gelir."),
        (53.8, 60.0, "İlk hafta her derste ücretsiz. Link profilde, hemen başla."),
    ],
}
# Modelin doğru okuması için yazım (ekrandaki metin değişmez)
OKUNUS = {"e-üni": "e üni", "e-posta": "e posta"}


def okunus(t):
    for a, b in OKUNUS.items():
        t = t.replace(a, b)
    return t


def sure(yol):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", yol], capture_output=True, text=True).stdout)


def main(ad):
    import torch, torchaudio
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    torch.manual_seed(7)
    os.makedirs(GECICI, exist_ok=True)
    model = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
    parcalar = []
    for i, (bas, son, metin) in enumerate(METIN[ad]):
        yol = os.path.join(GECICI, f"{ad}-{i:02d}.wav")
        if not os.path.exists(yol):
            wav = model.generate(okunus(metin), language_id="tr", exaggeration=0.55, cfg_weight=0.5, temperature=0.7)
            torchaudio.save(yol, wav, model.sr)
        s = sure(yol); yer = son - bas
        # sahneye sığmıyorsa en fazla %18 hızlandır
        tempo = min(1.18, s / yer) if s > yer else 1.0
        parcalar.append((bas, yol, tempo, s))
        print(f"{i:02d} {s:5.2f} sn / yer {yer:4.1f} sn  tempo {tempo:.2f}  {metin}", flush=True)
    # birleştir
    video = os.path.join(REELS, f"{ad}.mp4")
    girdiler, filtre, etiket = ["-i", video], [], []
    for j, (bas, yol, tempo, _) in enumerate(parcalar):
        girdiler += ["-i", yol]
        filtre.append(f"[{j+1}:a]aresample=48000,atrim=0,{'atempo=%.3f,' % tempo if tempo > 1 else ''}adelay={int(bas*1000)}|{int(bas*1000)},apad[a{j}]")
        etiket.append(f"[a{j}]")
    filtre.append(f"{''.join(etiket)}amix=inputs={len(parcalar)}:normalize=0:duration=longest,highpass=f=70,"
                  f"acompressor=threshold=-20dB:ratio=3:attack=5:release=120,loudnorm=I=-14:TP=-1.5:LRA=7[ses]")
    cikti = os.path.join(REELS, f"{ad}-seslendirmeli.mp4")
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *girdiler, "-filter_complex", ";".join(filtre), "-map", "0:v", "-map", "[ses]",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", str(sure(video)), "-movflags", "+faststart", cikti], check=True)
    print("✓", cikti)
    # Whisper ile anlaşılırlık kontrolü
    from faster_whisper import WhisperModel
    w = WhisperModel("small", device="cpu", compute_type="int8")
    def sade(t): return re.sub(r"[^a-zçğıöşü0-9 ]", "", t.lower().replace("İ", "i").replace("I", "ı"))
    for i, (bas, yol, tempo, _) in enumerate(parcalar):
        import librosa
        seg, _ = w.transcribe(librosa.load(yol, sr=16000)[0], language="tr", beam_size=5)
        duyulan = " ".join(s.text for s in seg).strip()
        oran = difflib.SequenceMatcher(None, sade(okunus(METIN[ad][i][2])), sade(duyulan)).ratio()
        print(f"{i:02d} benzerlik %{oran*100:.0f} · duyulan: {duyulan}", flush=True)


if __name__ == "__main__":
    main(sys.argv[1])
