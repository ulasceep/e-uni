"use client";

export default function Yazdir() {
  return <button type="button" onClick={() => window.print()} className="btn-ana yazdirmada-gizle text-sm">Yazdır / PDF kaydet</button>;
}
