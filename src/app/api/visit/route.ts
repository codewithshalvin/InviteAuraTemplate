import { NextRequest, NextResponse } from "next/server";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { incrementLocalVisits } from "@/lib/visits";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as { path?: string };
    const visitPath = (body.path || "/").slice(0, 200);

    if (isServiceRoleConfigured()) {
      const admin = createAdminClient();
      const { error } = await admin.from("site_visits").insert({ path: visitPath });
      if (!error) {
        return NextResponse.json({ ok: true, source: "supabase" });
      }
    }

    const count = incrementLocalVisits();
    return NextResponse.json({ ok: true, source: "local", count });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
