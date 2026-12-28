import { redirect } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { DashboardClient } from "@/components/DashboardClient";
import { getCurrentUser } from "@/lib/auth";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { demoStore } from "@/lib/demo-store";
import type { InvitationRecord, OrderRecord } from "@/types/invitation";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  let invitations: InvitationRecord[] = [];
  let orders: OrderRecord[] = [];
  let userEmail: string | null = null;

  if (isSupabaseServerConfigured()) {
    const user = await getCurrentUser();
    if (!user) {
      redirect("/login?next=/dashboard");
    }
    userEmail = user.email ?? null;

    const db = isServiceRoleConfigured()
      ? createAdminClient()
      : await createServerSupabaseClient();

    const [invRes, ordRes] = await Promise.all([
      db
        .from("invitations")
        .select("*")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false }),
      db
        .from("orders")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false }),
    ]);

    invitations = (invRes.data ?? []) as InvitationRecord[];
    orders = (ordRes.data ?? []) as OrderRecord[];
  } else {
    invitations = demoStore.listInvitations();
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <DashboardClient
        initialInvitations={invitations}
        initialOrders={orders}
        userEmail={userEmail}
      />
    </div>
  );
}
