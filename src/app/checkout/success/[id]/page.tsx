import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { CheckoutSuccessClient } from "@/components/CheckoutSuccessClient";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { demoStore } from "@/lib/demo-store";
import type { InvitationRecord } from "@/types/invitation";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function CheckoutSuccessPage({ params }: PageProps) {
  const { id } = await params;
  let invitation: InvitationRecord | null = null;

  if (isSupabaseServerConfigured()) {
    const db = isServiceRoleConfigured()
      ? createAdminClient()
      : await createServerSupabaseClient();
    const { data } = await db
      .from("invitations")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    invitation = data as InvitationRecord | null;
  } else {
    invitation = demoStore.getInvitationById(id);
  }

  if (!invitation) {
    notFound();
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const liveUrl = `${baseUrl.replace(/\/$/, "")}/i/${invitation.slug}`;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <CheckoutSuccessClient invitation={invitation} liveUrl={liveUrl} />
    </div>
  );
}
