import { NextResponse } from "next/server";
import { supabaseSunucu } from "@/lib/supabase/sunucu";

export async function POST(req: Request) {
  const supabase = await supabaseSunucu();
  // Yalnızca bu cihazdaki oturum kapanır; diğer cihazlar etkilenmez
  await supabase.auth.signOut({ scope: "local" });
  return NextResponse.redirect(new URL("/", req.url), { status: 303 });
}
