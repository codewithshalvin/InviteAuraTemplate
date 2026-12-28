import { NextRequest, NextResponse } from "next/server";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { isSupabaseServerConfigured, createServerSupabaseClient } from "@/lib/supabase/server";
import { demoStore } from "@/lib/demo-store";

export async function POST(req: NextRequest) {
  try {
    const { orderId, invitationId, utr, screenshotDataUrl } = (await req.json()) as {
      orderId: string;
      invitationId: string;
      utr?: string;
      screenshotDataUrl: string;
    };

    if (!orderId || !invitationId || !screenshotDataUrl) {
      return NextResponse.json(
        { error: "Order ID, invitation ID, and payment screenshot are required." },
        { status: 400 }
      );
    }

    if (!screenshotDataUrl.startsWith("data:image/")) {
      return NextResponse.json(
        { error: "Invalid screenshot format. Please upload an image." },
        { status: 400 }
      );
    }

    const proofPayload = JSON.stringify({
      utr: (utr ?? "").trim(),
      screenshot: screenshotDataUrl,
      submittedAt: new Date().toISOString(),
    });

    if (isSupabaseServerConfigured()) {
      const db = isServiceRoleConfigured()
        ? createAdminClient()
        : await createServerSupabaseClient();

      const { error } = await db
        .from("orders")
        .update({ payment_id: proofPayload, status: "pending" })
        .eq("id", orderId)
        .eq("invitation_id", invitationId);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ ok: true, status: "pending" });
    }

    const existingOrder = demoStore.getOrderById(orderId);
    if (existingOrder) {
      demoStore.upsertOrder({
        ...existingOrder,
        payment_id: proofPayload,
        status: "pending",
      });
    }

    return NextResponse.json({ ok: true, status: "pending" });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to submit payment proof" },
      { status: 500 }
    );
  }
}
