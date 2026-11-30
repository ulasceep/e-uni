# e-üni videoları (Remotion)

Videolar React bileşeni olarak `src/` içinde yazılır, `src/Kok.tsx`'e `<Composition>` olarak eklenir.

```bash
cd marka/video && npm install
npx remotion studio src/index.ts                       # tarayıcıda canlı önizleme
npx remotion render src/index.ts Deneme cikti/deneme.mp4 --browser-executable=/opt/pw-browsers/chromium
```

Lisans: Remotion, 3 kişiye kadar şirketler ve bireyler için ücretsizdir; ekip büyürse şirket lisansı gerekir (remotion.pro).
