import { notFound } from "next/navigation";
import { CustomizerClient } from "@/components/CustomizerClient";
import { TEMPLATE_CATALOG } from "@/lib/templates-data";
import type { TemplateId } from "@/types/invitation";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { demoStore } from "@/lib/demo-store";

interface PageProps {
  params: Promise<{ templateId: string }>;
  searchParams: Promise<{ invitationId?: string }>;
}

export default async function CustomizePage({ params, searchParams }: PageProps) {
  const { templateId } = await params;
  const { invitationId } = await searchParams;

  if (!(templateId in TEMPLATE_CATALOG)) {
    notFound();
  }

  const typedId = templateId as TemplateId;
  const template = TEMPLATE_CATALOG[typedId];

  let initialData = template.defaultData;
  let initialSlug = `${typedId}-${Math.random().toString(36).slice(2, 6)}`;
  let templatePrice = template.price;

  if (isSupabaseServerConfigured()) {
    const db = isServiceRoleConfigured()
      ? createAdminClient()
      : await createServerSupabaseClient();

    const { data: tplRow } = await db
      .from("templates")
      .select("price")
      .eq("id", typedId)
      .maybeSingle();
    if (tplRow && typeof tplRow.price === "number") {
      templatePrice = tplRow.price;
    }

    if (invitationId) {
      const { data: inv } = await db
        .from("invitations")
        .select("*")
        .eq("id", invitationId)
        .maybeSingle();
      if (inv) {
        initialData = inv.data;
        initialSlug = inv.slug;
      }
    }
  } else if (invitationId) {
    const inv = demoStore.getInvitationById(invitationId);
    if (inv) {
      initialData = inv.data;
      initialSlug = inv.slug;
    }
  }

  return (
    <CustomizerClient
      templateId={typedId}
      initialData={initialData}
      initialSlug={initialSlug}
      initialInvitationId={invitationId}
      templatePrice={templatePrice}
    />
  );
}
