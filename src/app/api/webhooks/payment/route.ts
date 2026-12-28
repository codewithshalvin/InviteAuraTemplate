import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { demoStore } from "@/lib/demo-store";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const body = JSON.parse(rawBody) as {
      demo?: boolean;
      orderId?: string;
      invitationId?: string;
      paymentId?: string;
      razorpayOrderId?: string;
      razorpaySignature?: string;
      event?: string;
      payload?: {
        payment?: {
          entity?: {
            id?: string;
            notes?: { invitationId?: string };
          };
        };
      };
    };

    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    const rzpSigHeader = req.headers.get("x-razorpay-signature");

    // 1. Verify Razorpay webhook header signature if webhook event
    if (rzpSigHeader && webhookSecret) {
      const expected = crypto
        .createHmac("sha256", webhookSecret)
        .update(rawBody)
        .digest("hex");
      if (expected !== rzpSigHeader) {
        return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
      }
    }

    const invitationId =
      body.invitationId ?? body.payload?.payment?.entity?.notes?.invitationId;
    const paymentId = body.paymentId ?? body.payload?.payment?.entity?.id ?? `pay_${Date.now()}`;

    if (!invitationId) {
      return NextResponse.json({ error: "Missing invitationId" }, { status: 400 });
    }

    // 2. Verify client checkout signature for paid orders
    const hasClientSig = Boolean(
      keySecret && body.razorpayOrderId && body.paymentId && body.razorpaySignature
    );
    if (hasClientSig) {
      const expected = crypto
        .createHmac("sha256", keySecret!)
        .update(`${body.razorpayOrderId}|${body.paymentId}`)
        .digest("hex");
      if (expected !== body.razorpaySignature) {
        return NextResponse.json({ error: "Invalid payment signature" }, { status: 401 });
      }
    }

    if (isServiceRoleConfigured()) {
      const admin = createAdminClient();
      if (body.orderId) {
        const { data: orderRow } = await admin
          .from("orders")
          .select("amount")
          .eq("id", body.orderId)
          .maybeSingle();

        const orderAmount = orderRow?.amount ?? 1;
        if (orderAmount > 0 && !hasClientSig && !rzpSigHeader) {
          return NextResponse.json(
            { error: "Payment verification required for paid templates" },
            { status: 401 }
          );
        }

        await admin
          .from("orders")
          .update({ status: "paid", payment_id: paymentId })
          .eq("id", body.orderId);
      } else if (!hasClientSig && !rzpSigHeader) {
        return NextResponse.json(
          { error: "Payment verification required" },
          { status: 401 }
        );
      }

      await admin
        .from("invitations")
        .update({ status: "published" })
        .eq("id", invitationId);

      return NextResponse.json({ ok: true, invitationId, status: "published" });
    }

    if (body.orderId) {
      const existingOrder = demoStore.getOrderById(body.orderId);
      if (existingOrder) {
        if (existingOrder.amount > 0 && !hasClientSig && !rzpSigHeader) {
          return NextResponse.json(
            { error: "Payment verification required for paid templates" },
            { status: 401 }
          );
        }
        demoStore.upsertOrder({
          ...existingOrder,
          status: "paid",
          payment_id: paymentId,
        });
      }
    }

    const existingInv = demoStore.getInvitationById(invitationId);
    if (existingInv) {
      demoStore.upsertInvitation({
        ...existingInv,
        status: "published",
        updated_at: new Date().toISOString(),
      });
    }

    return NextResponse.json({ ok: true, invitationId, status: "published" });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Webhook error" },
      { status: 500 }
    );
  }
}
