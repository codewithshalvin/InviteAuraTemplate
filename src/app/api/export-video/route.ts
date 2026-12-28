import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { demoStore } from "@/lib/demo-store";

export async function POST(req: NextRequest) {
  try {
    const { invitationId } = (await req.json()) as { invitationId: string };
    if (!invitationId) {
      return NextResponse.json({ error: "invitationId is required" }, { status: 400 });
    }

    if (isSupabaseServerConfigured()) {
      const db = isServiceRoleConfigured()
        ? createAdminClient()
        : await createServerSupabaseClient();
      const { data: inv } = await db
        .from("invitations")
        .select("status")
        .eq("id", invitationId)
        .maybeSingle();
      if (!inv || inv.status !== "published") {
        return NextResponse.json(
          { error: "Payment verification pending. Video render is locked until approved." },
          { status: 403 }
        );
      }
    } else {
      const inv = demoStore.getInvitationById(invitationId);
      if (!inv || inv.status !== "published") {
        return NextResponse.json(
          { error: "Payment verification pending. Video render is locked until approved." },
          { status: 403 }
        );
      }
    }

    const workerUrl = process.env.VIDEO_WORKER_URL;
    if (workerUrl) {
      const workerRes = await fetch(workerUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.VIDEO_WORKER_SECRET
            ? { Authorization: `Bearer ${process.env.VIDEO_WORKER_SECRET}` }
            : {}),
        },
        body: JSON.stringify({
          invitationId,
          width: 1080,
          height: 1920,
          format: "mp4",
        }),
      });

      if (!workerRes.ok) {
        return NextResponse.json(
          { error: "Video worker rejected render job" },
          { status: 502 }
        );
      }

      const workerJson = (await workerRes.json()) as {
        jobId?: string;
        videoUrl?: string;
      };

      return NextResponse.json({
        status: "queued",
        jobId: workerJson.jobId ?? `job_${Date.now()}`,
        videoUrl: workerJson.videoUrl ?? null,
        resolution: "1080x1920",
      });
    }

    // Local / fallback queued status + CLI instruction
    if (isSupabaseServerConfigured()) {
      const supabase = await createServerSupabaseClient();
      await supabase
        .from("invitations")
        .update({ updated_at: new Date().toISOString() })
        .eq("id", invitationId);
    } else {
      const inv = demoStore.getInvitationById(invitationId);
      if (inv) {
        demoStore.upsertInvitation({
          ...inv,
          updated_at: new Date().toISOString(),
        });
      }
    }

    return NextResponse.json({
      status: "queued",
      jobId: `local_render_${Date.now()}`,
      resolution: "1080x1920",
      message:
        "Vertical 1080×1920 MP4 render job queued. Configure VIDEO_WORKER_URL for cloud Remotion/FFmpeg rendering, or run `npm run render:video` locally.",
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to queue video render" },
      { status: 500 }
    );
  }
}
