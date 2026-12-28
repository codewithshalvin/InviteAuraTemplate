"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import {
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Check,
} from "lucide-react";
import type { InvitationRecord } from "@/types/invitation";

interface CheckoutSuccessClientProps {
  invitation: InvitationRecord;
  liveUrl: string;
}

export function CheckoutSuccessClient({
  invitation,
  liveUrl,
}: CheckoutSuccessClientProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [videoStatus, setVideoStatus] = useState<string | null>(null);
  const [queueingVideo, setQueueingVideo] = useState(false);

  useEffect(() => {
    QRCode.toDataURL(liveUrl, {
      width: 240,
      margin: 2,
      color: { dark: "#0f2942", light: "#ffffff" },
    })
      .then(setQrDataUrl)
      .catch(() => {});
  }, [liveUrl]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(liveUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleQueueVideo = async () => {
    setQueueingVideo(true);
    try {
      const res = await fetch("/api/export-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ invitationId: invitation.id }),
      });
      const json = (await res.json()) as { message?: string; jobId?: string };
      setVideoStatus(
        json.message || `Render job ${json.jobId || ""} queued (1080×1920 MP4).`
      );
    } catch {
      setVideoStatus("Could not queue video render.");
    } finally {
      setQueueingVideo(false);
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `You're invited to ${invitation.data.title}! Open our interactive 3D digital invitation: ${liveUrl}`
  )}`;

  if (invitation.status !== "published") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto mb-4 inline-flex rounded-full bg-blue-50 px-4 py-1.5 text-xs font-bold tracking-wider text-[#0f2942] uppercase">
            Pending Admin Verification
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#0f2942]">
            Payment Screenshot Submitted
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Thank you! We have received your GPay payment proof for{" "}
            <span className="font-semibold text-[#0f2942]">
              {invitation.data.title}
            </span>
            .
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-500">
            Your live invitation link, printable QR code, offline .ZIP bundle, and
            vertical video will unlock in your Dashboard as soon as the admin verifies
            your transaction.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/dashboard"
              className="rounded-lg bg-[#0f2942] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#163a5c]"
            >
              Go to Dashboard
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-[#0f2942] hover:bg-slate-50"
            >
              Back to Templates
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-[#0f2942]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-[#0f2942] sm:text-4xl">
          Your Invitation is Live
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          <span className="font-semibold text-[#0f2942]">
            {invitation.data.title}
          </span>{" "}
          is now published without watermarks.
        </p>

        {/* Live Link Box */}
        <div className="mt-7 flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:flex-row sm:items-center">
          <input
            type="text"
            readOnly
            value={liveUrl}
            className="flex-1 bg-transparent px-2 text-xs text-[#0f2942] focus:outline-none sm:text-sm"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0f2942] hover:bg-slate-50"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
            <Link
              href={`/i/${invitation.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f2942] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#163a5c]"
            >
              Open Live App
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Share & Export Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#0f2942] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#163a5c]"
          >
            Share on WhatsApp
          </a>

          <a
            href={`/api/export-zip/${invitation.id}`}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-[#0f2942] transition hover:bg-slate-50"
          >
            Download Web App (.zip)
          </a>

          <button
            type="button"
            onClick={handleQueueVideo}
            disabled={queueingVideo}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-[#0f2942] transition hover:bg-slate-50 sm:col-span-2"
          >
            {queueingVideo ? "Queueing 1080×1920 Render..." : "Generate Vertical Video (.mp4)"}
          </button>
        </div>

        {videoStatus && (
          <p className="mt-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs text-[#0f2942]">
            {videoStatus}
          </p>
        )}

        {/* QR Code */}
        {qrDataUrl && (
          <div className="mt-8 flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 p-5">
            <img
              src={qrDataUrl}
              alt="Invitation QR Code"
              className="h-40 w-40 rounded-lg border border-slate-200 bg-white p-2"
            />
            <a
              href={qrDataUrl}
              download={`${invitation.slug}-qr.png`}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f2942] hover:underline"
            >
              <Download className="h-3.5 w-3.5" />
              Download Printable QR Code
            </a>
          </div>
        )}

        <div className="mt-8 border-t border-slate-200 pt-6">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#0f2942] hover:underline"
          >
            Manage in Customer Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
