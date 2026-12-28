import { NextRequest, NextResponse } from "next/server";
import JSZip from "jszip";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { demoStore } from "@/lib/demo-store";
import type { InvitationRecord } from "@/types/invitation";

function buildStandaloneHtml(invitation: InvitationRecord): string {
  const payload = JSON.stringify({
    id: invitation.id,
    slug: invitation.slug,
    template_id: invitation.template_id,
    data: invitation.data,
  }).replace(/</g, "\\u003c");

  const { data } = invitation;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${data.title} — Digital Invitation</title>
  <style>
    :root {
      --invite-primary: ${data.theme.primary};
      --invite-secondary: ${data.theme.secondary};
      --invite-accent: ${data.theme.accent};
      --invite-card-bg: ${data.theme.cardBg};
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: Georgia, serif;
      background: radial-gradient(circle at top, var(--invite-primary), var(--invite-secondary));
      color: #fef3c7;
      min-height: 100vh;
      padding: 2rem 1rem;
    }
    .card {
      max-width: 680px;
      margin: 0 auto;
      border: 1px solid var(--invite-accent);
      border-radius: 24px;
      padding: 2.5rem 1.75rem;
      background: rgba(0, 0, 0, 0.35);
      text-align: center;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.5);
    }
    .monogram {
      width: 64px; height: 64px; margin: 0 auto 1rem;
      border: 2px solid var(--invite-accent);
      border-radius: 50%; display: grid; place-items: center;
      color: var(--invite-accent); font-weight: bold; font-size: 1.25rem;
    }
    h1 { font-size: 2.4rem; margin: 0.75rem 0; color: #fff; }
    .hosts { font-size: 0.85rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--invite-accent); }
    .wording { margin: 1rem auto; max-width: 520px; line-height: 1.65; font-family: system-ui, sans-serif; opacity: 0.9; }
    .meta { margin-top: 1.5rem; display: grid; gap: 0.75rem; font-family: system-ui, sans-serif; }
    .meta div { border: 1px solid rgba(255,255,255,0.14); border-radius: 12px; padding: 0.85rem; }
    .photo { width: 100%; max-height: 320px; object-fit: cover; border-radius: 16px; margin-top: 1.5rem; }
    .schedule { margin-top: 1.75rem; text-align: left; display: grid; gap: 0.75rem; }
    .stage { border: 1px solid rgba(255,255,255,0.14); border-radius: 12px; padding: 0.9rem; }
  </style>
</head>
<body>
  <main class="card" id="app"></main>
  <script>
    window.__INVITE_DATA__ = ${payload};
    (function() {
      const d = window.__INVITE_DATA__.data;
      const app = document.getElementById("app");
      const photos = (d.coupleImages || []).slice(0, 2).map(src => '<img class="photo" src="' + src + '" alt="' + d.title + '" />').join("");
      const stages = (d.schedule || []).map(s => '<div class="stage"><strong>' + s.time + ' — ' + s.title + '</strong><div>' + s.location + '</div></div>').join("");
      app.innerHTML =
        '<div class="monogram">' + (d.monogram || "IA") + '</div>' +
        '<p class="hosts">' + d.hosts + '</p>' +
        '<h1>' + d.title + '</h1>' +
        '<p class="wording">' + d.wording + '</p>' +
        photos +
        '<div class="meta">' +
          '<div><strong>Date:</strong> ' + d.date + ' (' + d.day + ')</div>' +
          '<div><strong>Time:</strong> ' + d.time + '</div>' +
          '<div><strong>Venue:</strong> ' + d.venue + ' — ' + d.address + '</div>' +
        '</div>' +
        '<p class="wording">' + d.story + '</p>' +
        '<div class="schedule">' + stages + '</div>';
    })();
  </script>
</body>
</html>`;
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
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
    return NextResponse.json({ error: "Invitation not found" }, { status: 404 });
  }

  if (invitation.status !== "published") {
    return NextResponse.json(
      { error: "Payment verification pending. Export is locked until approved by admin." },
      { status: 403 }
    );
  }

  const zip = new JSZip();
  zip.file("index.html", buildStandaloneHtml(invitation));
  zip.file(
    "invite-data.json",
    JSON.stringify(
      {
        id: invitation.id,
        slug: invitation.slug,
        template_id: invitation.template_id,
        data: invitation.data,
      },
      null,
      2
    )
  );
  zip.file(
    "README.txt",
    `InviteAura Offline Web Bundle\n\nOpen index.html in any browser or deploy this folder to Netlify, Vercel, or GitHub Pages.\nLive slug: /i/${invitation.slug}\n`
  );

  const buffer = await zip.generateAsync({ type: "nodebuffer" });

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${invitation.slug}-inviteaura.zip"`,
    },
  });
}
