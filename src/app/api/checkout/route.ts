import { NextRequest, NextResponse } from "next/server";
import { TEMPLATE_CATALOG } from "@/lib/templates-data";
import type { OrderRecord, TemplateId } from "@/types/invitation";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { demoStore } from "@/lib/demo-store";

export async function POST(req: NextRequest) {
  try {
    const { invitationId, templateId } = (await req.json()) as {
      invitationId: string;
      templateId: TemplateId;
    };

    const template = TEMPLATE_CATALOG[templateId] ?? TEMPLATE_CATALOG["emerald-gatefold"];
    let amount = template.price;

    let orderId: string = crypto.randomUUID();

    if (isSupabaseServerConfigured()) {
      const supabase = await createServerSupabaseClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const db = isServiceRoleConfigured() ? createAdminClient() : supabase;

      const { data: tplRow } = await db
        .from("templates")
        .select("price")
        .eq("id", template.id)
        .maybeSingle();
      if (tplRow && typeof tplRow.price === "number") {
        amount = tplRow.price;
      }

      const { data: order, error } = await db
        .from("orders")
        .insert({
          invitation_id: invitationId,
          user_id: user?.id ?? null,
          amount,
          status: "pending",
        })
        .select("*")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      orderId = order.id;
    } else {
      const order: OrderRecord = {
        id: orderId,
        invitation_id: invitationId,
        user_id: null,
        amount,
        payment_id: null,
        status: "pending",
        created_at: new Date().toISOString(),
      };
      demoStore.upsertOrder(order);
    }

    if (amount === 0) {
      return NextResponse.json({
        mode: "free",
        orderId,
        amount: 0,
        currency: "INR",
      });
    }

    return NextResponse.json({
      mode: "upi_qr",
      orderId,
      amount,
      currency: "INR",
      upiId: "shalvinfelcia@oksbi",
      qrImage: "/gpay-qr.jpg",
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Checkout failed" },
      { status: 500 }
    );
  }
}
