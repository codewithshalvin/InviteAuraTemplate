import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser, isAdminUser } from "@/lib/auth";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isAdminUser(user)) {
    return NextResponse.json({ error: "Forbidden: Admin access required" }, { status: 403 });
  }
  if (!isServiceRoleConfigured()) {
    return NextResponse.json({ error: "Supabase service role not configured" }, { status: 500 });
  }

  try {
    const body = (await req.json()) as
      | { action: "update_template"; id: string; price: number; is_active: boolean }
      | { action: "update_invitation_status"; id: string; status: "draft" | "published" }
      | { action: "approve_order"; orderId: string; invitationId: string };

    const admin = createAdminClient();

    if (body.action === "update_template") {
      const cleanPrice = Math.max(0, Math.round(Number(body.price) || 0));
      const { data, error } = await admin
        .from("templates")
        .update({ price: cleanPrice, is_active: Boolean(body.is_active) })
        .eq("id", body.id)
        .select("id, name, category, price, is_active")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ template: data });
    }

    if (body.action === "update_invitation_status") {
      const { data, error } = await admin
        .from("invitations")
        .update({ status: body.status })
        .eq("id", body.id)
        .select("id, status")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ invitation: data });
    }

    if (body.action === "approve_order") {
      const { error: orderErr } = await admin
        .from("orders")
        .update({ status: "paid" })
        .eq("id", body.orderId);
      if (orderErr) {
        return NextResponse.json({ error: orderErr.message }, { status: 400 });
      }

      const { error: invErr } = await admin
        .from("invitations")
        .update({ status: "published" })
        .eq("id", body.invitationId);
      if (invErr) {
        return NextResponse.json({ error: invErr.message }, { status: 400 });
      }

      return NextResponse.json({
        ok: true,
        orderId: body.orderId,
        invitationId: body.invitationId,
      });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Admin update failed" },
      { status: 500 }
    );
  }
}
