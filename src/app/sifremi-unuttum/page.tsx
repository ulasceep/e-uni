import type { Metadata } from "next";
import SifreSifirlamaFormu from "./SifreSifirlamaFormu";

export const metadata: Metadata = { title: "Şifremi unuttum · e-üni", robots: { index: false } };

export default function SifremiUnuttumSayfasi() {
  return <SifreSifirlamaFormu />;
}
