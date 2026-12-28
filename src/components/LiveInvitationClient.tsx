"use client";

import React from "react";
import { getTemplateEntry } from "@/components/templates/registry";
import type { InvitationRecord } from "@/types/invitation";

interface LiveInvitationClientProps {
  invitation: InvitationRecord;
}

export function LiveInvitationClient({ invitation }: LiveInvitationClientProps) {
  const entry = getTemplateEntry(invitation.template_id);

  const handleWishSubmit = async (guestName: string, message: string) => {
    const res = await fetch("/api/wishes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        invitationId: invitation.id,
        guestName,
        message,
      }),
    });
    if (!res.ok) {
      const json = (await res.json()) as { error?: string };
      throw new Error(json.error || "Failed to submit wish");
    }
  };

  return (
    <entry.Component
      data={invitation.data}
      isPreview={false}
      invitationId={invitation.id}
      slug={invitation.slug}
      onWishSubmit={handleWishSubmit}
    />
  );
}
