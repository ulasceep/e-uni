"use client";

export default function YazdirDugmesi() {
  return <button type="button" onClick={() => window.print()} className="btn-cerceve yazdirmada-gizle text-sm">Yazdır / PDF kaydet</button>;
}
