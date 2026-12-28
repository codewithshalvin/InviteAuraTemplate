import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { demoStore } from "@/lib/demo-store";
import type { WishRecord } from "@/types/invitation";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const invitationId = searchParams.get("invitationId");
  if (!invitationId) {
    return NextResponse.json({ error: "invitationId is required" }, { status: 400 });
  }

  if (isSupabaseServerConfigured()) {
    const db = isServiceRoleConfigured()
      ? createAdminClient()
      : await createServerSupabaseClient();
    const { data, error } = await db
      .from("wishes")
      .select("*")
      .eq("invitation_id", invitationId)
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ wishes: data ?? [] });
  }

  return NextResponse.json({ wishes: demoStore.listWishes(invitationId) });
}

export async function POST(req: NextRequest) {
  try {
    const { invitationId, guestName, message } = (await req.json()) as {
      invitationId: string;
      guestName: string;
      message: string;
    };

    if (!invitationId || !guestName?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "invitationId, guestName, and message are required" },
        { status: 400 }
      );
    }

    if (isSupabaseServerConfigured()) {
      const db = isServiceRoleConfigured()
        ? createAdminClient()
        : await createServerSupabaseClient();
      const { data, error } = await db
        .from("wishes")
        .insert({
          invitation_id: invitationId,
          guest_name: guestName.trim(),
          message: message.trim(),
        })
        .select("*")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ wish: data });
    }

    const wish: WishRecord = {
      id: crypto.randomUUID(),
      invitation_id: invitationId,
      guest_name: guestName.trim(),
      message: message.trim(),
      created_at: new Date().toISOString(),
    };
    demoStore.addWish(wish);
    return NextResponse.json({ wish });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save wish" },
      { status: 500 }
    );
  }
}
