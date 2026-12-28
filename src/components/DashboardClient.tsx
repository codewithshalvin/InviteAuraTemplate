"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Copy,
  Check,
  ExternalLink,
  Plus,
  Download,
  X,
} from "lucide-react";
import type { InvitationRecord, OrderRecord, WishRecord } from "@/types/invitation";
import { TEMPLATE_CATALOG } from "@/lib/templates-data";

interface DashboardClientProps {
  initialInvitations: InvitationRecord[];
  initialOrders?: OrderRecord[];
  userEmail?: string | null;
}

export function DashboardClient({
  initialInvitations,
  initialOrders = [],
  userEmail,
}: DashboardClientProps) {
  const [invitations] = useState<InvitationRecord[]>(initialInvitations);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeWishesInv, setActiveWishesInv] = useState<InvitationRecord | null>(
    null
  );
  const [wishes, setWishes] = useState<WishRecord[]>([]);
  const [loadingWishes, setLoadingWishes] = useState(false);

  const handleCopyLink = async (inv: InvitationRecord) => {
    const url = `${window.location.origin}/i/${inv.slug}`;
    await navigator.clipboard.writeText(url);
    setCopiedId(inv.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const openWishesInbox = async (inv: InvitationRecord) => {
    setActiveWishesInv(inv);
    setLoadingWishes(true);
    try {
      const res = await fetch(`/api/wishes?invitationId=${inv.id}`);
      const json = (await res.json()) as { wishes?: WishRecord[] };
      setWishes(json.wishes ?? []);
    } catch {
      setWishes([]);
    } finally {
      setLoadingWishes(false);
    }
  };

  const exportWishesCsv = () => {
    if (!activeWishesInv) return;
    const rows = [
      ["Guest Name", "Message", "Date"],
      ...wishes.map((w) => [
        `"${w.guest_name.replace(/"/g, '""')}"`,
        `"${w.message.replace(/"/g, '""')}"`,
        w.created_at,
      ]),
    ];
    const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], {
      type: "text/csv",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeWishesInv.slug}-wishes.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#0f2942]">
            My Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {userEmail
              ? `Signed in as ${userEmail} — manage your invitations, payment status, and Guest Wishes.`
              : "Manage your drafts, published invitations, exports, and Guest Wishes Inbox."}
          </p>
        </div>
        <Link
          href="/#templates"
          className="inline-flex items-center gap-2 rounded-lg bg-[#0f2942] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#163a5c]"
        >
          <Plus className="h-4 w-4" />
          Create New Invitation
        </Link>
      </div>

      {invitations.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
          <h2 className="font-serif text-2xl font-bold text-[#0f2942]">
            No invitations yet
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Pick a template from the marketplace to start customizing your invitation.
          </p>
          <Link
            href="/#templates"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0f2942] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#163a5c]"
          >
            Browse Templates
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {invitations.map((inv) => {
            const tpl = TEMPLATE_CATALOG[inv.template_id];
            const isPublished = inv.status === "published";
            const invOrder = initialOrders.find((o) => o.invitation_id === inv.id);
            const isPendingVerification =
              !isPublished && invOrder?.status === "pending" && Boolean(invOrder.payment_id);
            return (
              <div
                key={inv.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md px-2.5 py-1 text-[11px] font-bold uppercase ${
                        isPublished
                          ? "bg-emerald-50 text-emerald-700"
                          : isPendingVerification
                          ? "bg-amber-50 text-amber-800"
                          : "bg-blue-50 text-[#0f2942]"
                      }`}
                    >
                      {isPublished
                        ? "Published"
                        : isPendingVerification
                        ? "Pending Verification"
                        : "Draft"}
                    </span>
                    <span className="text-xs text-slate-500">
                      {tpl?.name ?? inv.template_id}
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif text-2xl font-bold text-[#0f2942]">
                    {inv.data.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-600">
                    {inv.data.date} — {inv.data.venue}
                  </p>
                  <p className="mt-2 font-mono text-xs text-[#0f2942]/80">
                    /i/{inv.slug}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  <Link
                    href={`/customize/${inv.template_id}?invitationId=${inv.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0f2942] hover:bg-slate-50"
                  >
                    Edit
                  </Link>

                  {isPublished && (
                    <>
                      <Link
                        href={`/i/${inv.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f2942] px-3 py-2 text-xs font-semibold text-white hover:bg-[#163a5c]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Open Live
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleCopyLink(inv)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0f2942] hover:bg-slate-50"
                      >
                        {copiedId === inv.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        Copy Link
                      </button>
                      <a
                        href={`/api/export-zip/${inv.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0f2942] hover:bg-slate-50"
                      >
                        .ZIP
                      </a>
                      <button
                        type="button"
                        onClick={async () => {
                          await fetch("/api/export-video", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ invitationId: inv.id }),
                          });
                          alert("1080×1920 MP4 video render queued!");
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0f2942] hover:bg-slate-50"
                      >
                        .MP4
                      </button>
                      <button
                        type="button"
                        onClick={() => openWishesInbox(inv)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#0f2942]/25 bg-blue-50/70 px-3 py-2 text-xs font-semibold text-[#0f2942] hover:bg-blue-100/70"
                      >
                        Wishes Inbox
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Guest Wishes Inbox Modal */}
      {activeWishesInv && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
        >
          <div className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#0f2942]">
                  Guest Wishes Inbox
                </h3>
                <p className="text-xs text-slate-500">
                  {activeWishesInv.data.title} — {wishes.length} wishes
                </p>
              </div>
              <div className="flex items-center gap-2">
                {wishes.length > 0 && (
                  <button
                    type="button"
                    onClick={exportWishesCsv}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0f2942] hover:bg-slate-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export CSV
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActiveWishesInv(null)}
                  aria-label="Close wishes inbox"
                  className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-6">
              {loadingWishes ? (
                <p className="text-center text-sm text-slate-500">
                  Loading guest wishes...
                </p>
              ) : wishes.length === 0 ? (
                <p className="text-center text-sm text-slate-500">
                  No wishes received yet. Share your live link so guests can send blessings!
                </p>
              ) : (
                wishes.map((w) => (
                  <div
                    key={w.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-base font-semibold text-[#0f2942]">
                        {w.guest_name}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {new Date(w.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {w.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
