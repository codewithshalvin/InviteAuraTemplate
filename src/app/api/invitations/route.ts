import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { demoStore } from "@/lib/demo-store";
import type { InvitationData, InvitationRecord, TemplateId } from "@/types/invitation";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const checkSlug = searchParams.get("checkSlug");
  const excludeId = searchParams.get("excludeId") ?? undefined;

  if (checkSlug) {
    const clean = checkSlug
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");

    if (isSupabaseServerConfigured()) {
      const supabase = isServiceRoleConfigured()
        ? createAdminClient()
        : await createServerSupabaseClient();
      let query = supabase.from("invitations").select("id").eq("slug", clean);
      if (excludeId) {
        query = query.neq("id", excludeId);
      }
      const { data } = await query.maybeSingle();
      return NextResponse.json({ slug: clean, available: !data });
    }

    return NextResponse.json({
      slug: clean,
      available: demoStore.isSlugAvailable(clean, excludeId),
    });
  }

  if (isSupabaseServerConfigured()) {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const db = isServiceRoleConfigured() ? createAdminClient() : supabase;
    if (!user) {
      return NextResponse.json({ invitations: [] });
    }
    const { data, error } = await db
      .from("invitations")
      .select("*")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ invitations: data ?? [] });
  }

  return NextResponse.json({ invitations: demoStore.listInvitations() });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      id?: string;
      slug: string;
      template_id: TemplateId;
      data: InvitationData;
    };

    const cleanSlug = (body.slug || `invite-${Date.now().toString(36)}`)
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");

    const now = new Date().toISOString();

    if (isSupabaseServerConfigured()) {
      const supabase = await createServerSupabaseClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const db = isServiceRoleConfigured() ? createAdminClient() : supabase;

      if (body.id) {
        const { data, error } = await db
          .from("invitations")
          .update({
            slug: cleanSlug,
            data: body.data,
            updated_at: now,
          })
          .eq("id", body.id)
          .select("*")
          .single();

        if (error) {
          return NextResponse.json({ error: error.message }, { status: 400 });
        }
        return NextResponse.json({ invitation: data });
      }

      const { data, error } = await db
        .from("invitations")
        .insert({
          user_id: user?.id ?? null,
          slug: cleanSlug,
          template_id: body.template_id,
          data: body.data,
          status: "draft",
        })
        .select("*")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ invitation: data });
    }

    const existing = body.id ? demoStore.getInvitationById(body.id) : null;
    const record: InvitationRecord = {
      id: existing?.id ?? crypto.randomUUID(),
      user_id: existing?.user_id ?? null,
      slug: cleanSlug,
      template_id: body.template_id,
      data: body.data,
      status: existing?.status ?? "draft",
      video_url: existing?.video_url ?? null,
      created_at: existing?.created_at ?? now,
      updated_at: now,
    };

    demoStore.upsertInvitation(record);
    return NextResponse.json({ invitation: record });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save draft" },
      { status: 500 }
    );
  }
}
