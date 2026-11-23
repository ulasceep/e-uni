import { NextResponse } from "next/server";
import { supabaseSunucu } from "@/lib/supabase/sunucu";

export async function POST(req: Request) {
  const supabase = await supabaseSunucu();
  await supabase.auth.signOut();
  return NextResponse.redirect(new URL("/", req.url), { status: 303 });
}
