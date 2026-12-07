"use client";

import { useState } from "react";
import Ikon from "@/components/Ikon";

type Kaynak = { tur: "iframe"; src: string } | { tur: "video"; src: string } | { tur: "baglanti"; src: string };

/** Video adresini gömülebilir biçime çevirir (YouTube, Google Drive, Vimeo, doğrudan mp4/webm) */
export function videoKaynagi(url: string): Kaynak {
  try {
    const u = new URL(url);
    const ana = u.hostname.replace(/^www\.|^m\./, "");
    if (ana === "youtu.be") return { tur: "iframe", src: `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}?rel=0` };
    if (ana === "youtube.com" || ana === "youtube-nocookie.com") {
      const id = u.searchParams.get("v") ?? u.pathname.match(/\/(?:embed|shorts|live)\/([\w-]+)/)?.[1];
      if (id) return { tur: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}?rel=0` };
    }
    if (ana === "drive.google.com") {
      const id = u.pathname.match(/\/file\/d\/([\w-]+)/)?.[1] ?? u.searchParams.get("id");
      if (id) return { tur: "iframe", src: `https://drive.google.com/file/d/${id}/preview` };
    }
    if (ana === "vimeo.com") {
      const id = u.pathname.match(/\/(\d+)/)?.[1];
      if (id) return { tur: "iframe", src: `https://player.vimeo.com/video/${id}` };
    }
    if (ana === "player.vimeo.com") return { tur: "iframe", src: url };
    if (/\.(mp4|webm|m4v)$/i.test(u.pathname)) return { tur: "video", src: url };
  } catch {
    /* geçersiz adres: bağlantı olarak gösterilir */
  }
  return { tur: "baglanti", src: url };
}

/** Haftanın konu anlatım videoları; video yalnızca tıklanınca yüklenir (sayfa hızlı açılır) */
export default function DersVideolari({ videolar }: { videolar: { baslik: string; url: string }[] }) {
  const [acik, setAcik] = useState<number | null>(null);
  if (!videolar.length) return null;
  return (
    <div className="space-y-3">
      <p className="flex items-center gap-2 font-semibold text-mavi-700"><Ikon ad="video" />Konu anlatım videoları</p>
      {videolar.map((v, i) => {
        const k = videoKaynagi(v.url);
        if (k.tur === "baglanti") {
          return (
            <a key={i} href={k.src} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl bg-mavi-50 p-3 font-semibold text-mavi-700 hover:bg-mavi-100">
              <span aria-hidden className="grid h-9 w-9 place-items-center rounded-xl bg-yuzey">▶</span> {v.baslik} <span className="ml-auto text-xs">yeni sekmede aç ↗</span>
            </a>
          );
        }
        return (
          <div key={i} className="overflow-hidden rounded-2xl border border-mavi-100 bg-yuzey">
            {acik === i ? (
              <div className="aspect-video w-full bg-black">
                {k.tur === "iframe" ? (
                  <iframe src={k.src} title={v.baslik} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
                ) : (
                  <video src={k.src} controls playsInline preload="metadata" className="h-full w-full" />
                )}
              </div>
            ) : (
              <button type="button" onClick={() => setAcik(i)} className="group flex w-full items-center gap-3 p-3 text-left transition hover:bg-mavi-50">
                <span aria-hidden className="grid h-12 w-16 shrink-0 place-items-center rounded-xl bg-dugme text-xl text-white transition-colors group-hover:bg-dugme-koyu">▶</span>
                <span className="font-semibold">{v.baslik}</span>
                <span className="ml-auto text-xs font-bold text-mavi-600">İzle</span>
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
