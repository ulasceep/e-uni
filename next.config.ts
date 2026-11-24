import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Admin panelindeki "Hazır içeriği yükle" düğmesi soru dosyalarını sunucuda okur;
  // Vercel'in bu dosyaları paketlemesi için açıkça belirtilir.
  outputFileTracingIncludes: {
    "/api/admin/icerik-yukle": ["./icerik/**/*"],
  },
};

export default nextConfig;
