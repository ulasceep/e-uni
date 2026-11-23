import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import type { Ders, MufredatHaftasi } from "./tipler";

export const AI_MODEL = "claude-opus-5-5";

let istemci: Anthropic | null = null;
function ai(): Anthropic {
  if (!istemci) istemci = new Anthropic();
  return istemci;
}

export function aiHazirMi(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);
}

const MufredatSemasi = z.object({
  haftalar: z.array(
    z.object({
      hafta: z.number().int(),
      baslik: z.string(),
      altKonular: z.array(z.string()),
      ogrenmeHedefleri: z.array(z.string()),
    }),
  ),
});

export class AiHatasi extends Error {}

export async function mufredatUret(ders: Ders, basliklar: string[]): Promise<MufredatHaftasi[]> {
  const yanit = await ai().beta.messages.parse({
    model: AI_MODEL,
    max_tokens: 16000,
    output_config: { effort: "medium", format: betaZodOutputFormat(MufredatSemasi) },
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system:
      "Sen Türk üniversitelerinde mühendislik müfredatı hazırlayan deneyimli bir öğretim üyesisin. " +
      "Çıktıyı tamamen Türkçe yaz. Verilen konu başlıklarını mantıksal öğrenme sırasına diz ve 14 haftalık bir döneme yay. " +
      "7. hafta vize haftasıdır (tekrar + vize), 14. hafta dönemin son konusu veya final tekrarıdır. " +
      "Verilen başlıkların hiçbirini atlama; gerekirse birden fazla başlığı bir haftada birleştir veya bir başlığı iki haftaya böl. " +
      "Her hafta için 2-5 alt konu ve 1-3 ölçülebilir öğrenme hedefi ('... yapabilmek' biçiminde) yaz.",
    messages: [
      {
        role: "user",
        content:
          `Ders: ${ders.kod} - ${ders.ad} (${ders.sinif}. sınıf, ${ders.donem} dönemi)\n\n` +
          `Konu başlıkları:\n${basliklar.map((b, i) => `${i + 1}. ${b}`).join("\n")}\n\n` +
          "Tam olarak 14 hafta üret, hafta numaraları 1'den 14'e sıralı olsun.",
      },
    ],
  });

  if (yanit.stop_reason === "refusal") throw new AiHatasi("Yapay zeka bu isteği işleyemedi.");
  if (yanit.stop_reason === "max_tokens") throw new AiHatasi("Yanıt yarıda kesildi, tekrar deneyin.");
  const cikti = yanit.parsed_output;
  if (!cikti) throw new AiHatasi("Yapay zeka yanıtı okunamadı, tekrar deneyin.");

  const haftalar = [...cikti.haftalar].sort((a, b) => a.hafta - b.hafta);
  if (haftalar.length !== 14 || haftalar.some((h, i) => h.hafta !== i + 1)) {
    throw new AiHatasi(`Beklenen 14 hafta yerine ${haftalar.length} hafta üretildi, tekrar deneyin.`);
  }
  return haftalar;
}
