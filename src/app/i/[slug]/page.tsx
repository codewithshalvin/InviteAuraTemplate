import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LiveInvitationClient } from "@/components/LiveInvitationClient";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { demoStore } from "@/lib/demo-store";
import type { InvitationRecord } from "@/types/invitation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getPublishedInvitation(slug: string): Promise<InvitationRecord | null> {
  if (isSupabaseServerConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
      .from("invitations")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();
    return data as InvitationRecord | null;
  }

  const inv = demoStore.getInvitationBySlug(slug);
  if (!inv || inv.status !== "published") return null;
  return inv;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const invitation = await getPublishedInvitation(slug);

  if (!invitation) {
    return { title: "Invitation Not Found — InviteAura" };
  }

  const title = `${invitation.data.title} — You're Invited!`;
  const description = `${invitation.data.date} • ${invitation.data.venue}. ${invitation.data.wording}`;
  const ogImage = invitation.data.coupleImages[0];

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
  };
}

export default async function LiveInvitationPage({ params }: PageProps) {
  const { slug } = await params;
  const invitation = await getPublishedInvitation(slug);

  if (!invitation) {
    notFound();
  }

  return <LiveInvitationClient invitation={invitation} />;
}
