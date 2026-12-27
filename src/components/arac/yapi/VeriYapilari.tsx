"use client";

import { DALLANAN } from "@/lib/arac/yapilar/dallanan";
import { DOGRUSAL } from "@/lib/arac/yapilar/dogrusal";
import type { AracOzellikleri } from "../KendinKur";
import YapiMasasi from "../YapiMasasi";

const YAPILAR = { ...DOGRUSAL, ...DALLANAN };
export default function VeriYapilari(p: AracOzellikleri) { return <YapiMasasi {...p} yapi={YAPILAR[p.anahtar]} />; }
