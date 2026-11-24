"use client";

import { useEffect } from "react";

/** Ders notunun açıldığını kaydeder (asistan analizi ve çalışma planındaki konu görevi için) */
export default function OkumaKaydi({ dersId, hafta }: { dersId: string; hafta: number }) {
  useEffect(() => {
    fetch("/api/takip", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ dersId, hafta, tur: "not" }), keepalive: true }).catch(() => {});
  }, [dersId, hafta]);
  return null;
}
