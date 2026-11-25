"use client";

import { useEffect } from "react";
import { kaynagiYakala } from "@/lib/kaynakIstemci";

/** Siteye ilk giriş anındaki kampanya bağlantısını (utm_*, ref) ve yönlendiren siteyi bellekte tutar */
export default function KaynakYakalayici() {
  useEffect(() => { kaynagiYakala(); }, []);
  return null;
}
