import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      // Renkler CSS değişkenlerinden gelir (globals.css): açık/koyu tema yalnızca değişkenleri değiştirir
      colors: {
        // Ana renk: açık / gök mavisi
        mavi: {
          50: "rgb(var(--mavi-50) / <alpha-value>)",
          100: "rgb(var(--mavi-100) / <alpha-value>)",
          200: "rgb(var(--mavi-200) / <alpha-value>)",
          300: "rgb(var(--mavi-300) / <alpha-value>)",
          400: "rgb(var(--mavi-400) / <alpha-value>)",
          500: "rgb(var(--mavi-500) / <alpha-value>)",
          600: "rgb(var(--mavi-600) / <alpha-value>)",
          700: "rgb(var(--mavi-700) / <alpha-value>)",
          800: "rgb(var(--mavi-800) / <alpha-value>)",
          900: "rgb(var(--mavi-900) / <alpha-value>)",
        },
        // Metin grileri (koyu modda açık tonlara döner)
        slate: {
          300: "rgb(var(--slate-300) / <alpha-value>)",
          400: "rgb(var(--slate-400) / <alpha-value>)",
          500: "rgb(var(--slate-500) / <alpha-value>)",
          600: "rgb(var(--slate-600) / <alpha-value>)",
          700: "rgb(var(--slate-700) / <alpha-value>)",
          800: "rgb(var(--slate-800) / <alpha-value>)",
        },
        // Kart ve kutu zemini (açıkta beyaz, koyuda lacivert)
        yuzey: "rgb(var(--yuzey) / <alpha-value>)",
        // Beyaz yazılı dolu düğmeler (erişilebilir kontrast, iki temada sabit)
        dugme: { DEFAULT: "rgb(var(--dugme) / <alpha-value>)", koyu: "rgb(var(--dugme-koyu) / <alpha-value>)" },
        // Pastel vurgular (zemin + koyu yazı rengi çiftleri)
        lila: { DEFAULT: "rgb(var(--lila) / <alpha-value>)", koyu: "rgb(var(--lila-koyu) / <alpha-value>)" },
        nane: { DEFAULT: "rgb(var(--nane) / <alpha-value>)", koyu: "rgb(var(--nane-koyu) / <alpha-value>)" },
        seftali: { DEFAULT: "rgb(var(--seftali) / <alpha-value>)", koyu: "rgb(var(--seftali-koyu) / <alpha-value>)" },
        limon: { DEFAULT: "rgb(var(--limon) / <alpha-value>)", koyu: "rgb(var(--limon-koyu) / <alpha-value>)" },
        pembe: { DEFAULT: "rgb(var(--pembe) / <alpha-value>)", koyu: "rgb(var(--pembe-koyu) / <alpha-value>)" },
        // Logodaki marka renkleri: lacivert yazı, mavi/gök kitap, şeftali nokta
        marka: { seftali: "rgb(var(--marka-seftali) / <alpha-value>)", laci: "rgb(var(--marka-laci) / <alpha-value>)" },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "-apple-system", "'Segoe UI'", "Roboto", "Arial", "sans-serif"],
      },
      boxShadow: {
        kart: "var(--golge-kart)",
        kabarik: "var(--golge-kabarik)",
      },
    },
  },
  plugins: [],
} satisfies Config;
