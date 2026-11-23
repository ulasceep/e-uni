"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function OtomatikYenile() {
  const router = useRouter();
  useEffect(() => {
    let n = 0;
    const z = setInterval(() => {
      if (++n > 20) return clearInterval(z);
      router.refresh();
    }, 3000);
    return () => clearInterval(z);
  }, [router]);
  return null;
}
