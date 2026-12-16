import { NextRequest, NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase";

// GET /api/cron/keep-alive
// Called automatically by Vercel Cron (see vercel.json) every 3 days.
// It runs one tiny database query so the free Supabase project never
// sits idle for 7 days and auto-pauses.
//
// Optional protection: if you add a CRON_SECRET environment variable in
// Vercel, Vercel sends it with every cron call and this route rejects
// any request that does not carry it.
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = getServiceClient();
    const { error } = await supabase
      .from("banners")
      .select("id", { head: true, count: "exact" })
      .limit(1);

    if (error) throw error;
    return NextResponse.json({ ok: true, pinged: new Date().toISOString() });
  } catch (err) {
    console.error("[keep-alive] ping failed:", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
