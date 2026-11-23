/** Açık yönlendirme (open redirect) açığını önler: sadece site içi yollar */
export function guvenliYol(yol: string | null | undefined, varsayilan = "/panel"): string {
  if (!yol || !yol.startsWith("/") || yol.startsWith("//") || yol.startsWith("/\\")) return varsayilan;
  return yol;
}
