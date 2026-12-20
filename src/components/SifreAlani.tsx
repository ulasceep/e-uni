"use client";

import { useState } from "react";
import Ikon from "./Ikon";

/** Şifre kutusu: sağdaki göz düğmesiyle yazılan şifre gösterilir ya da gizlenir */
export default function SifreAlani({ className = "", ...props }: Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">) {
  const [goster, setGoster] = useState(false);
  return (
    <span className={`relative block ${className}`}>
      <input {...props} type={goster ? "text" : "password"} autoCapitalize="none" autoCorrect="off" spellCheck={false} className="giris-alani pr-11" />
      <button type="button" onClick={() => setGoster((g) => !g)} aria-label={goster ? "Şifreyi gizle" : "Şifreyi göster"} aria-pressed={goster}
        className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-r-2xl text-slate-500 hover:text-mavi-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-mavi-500">
        <Ikon ad={goster ? "gozKapali" : "goz"} boyut={18} />
      </button>
    </span>
  );
}
