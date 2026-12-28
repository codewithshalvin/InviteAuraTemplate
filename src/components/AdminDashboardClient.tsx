"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ExternalLink, X } from "lucide-react";
import type { InvitationRecord, OrderRecord } from "@/types/invitation";

function parsePaymentProof(paymentId: string | null): {
  utr: string;
  screenshot: string | null;
} {
  if (!paymentId) return { utr: "—", screenshot: null };
  if (paymentId.startsWith("{")) {
    try {
      const parsed = JSON.parse(paymentId) as { utr?: string; screenshot?: string };
      return {
        utr: parsed.utr || "Screenshot uploaded",
        screenshot: parsed.screenshot || null,
      };
    } catch {
      return { utr: paymentId, screenshot: null };
    }
  }
  return { utr: paymentId, screenshot: null };
}

export interface AdminTemplateRow {
  id: string;
  name: string;
  category: string;
  price: number;
  is_active: boolean;
}

export interface AdminUserRow {
  id: string;
  email: string;
  created_at: string;
  last_sign_in_at: string | null;
  confirmed: boolean;
}

interface AdminDashboardClientProps {
  adminEmail: string;
  initialTemplates: AdminTemplateRow[];
  initialInvitations: InvitationRecord[];
  initialOrders: OrderRecord[];
  initialUsers: AdminUserRow[];
  totalWishes: number;
  totalVisits: number;
}

export function AdminDashboardClient({
  adminEmail,
  initialTemplates,
  initialInvitations,
  initialOrders,
  initialUsers,
  totalWishes,
  totalVisits,
}: AdminDashboardClientProps) {
  const [tab, setTab] = useState<"analytics" | "orders" | "users" | "invitations" | "templates">("analytics");
  const [templates, setTemplates] = useState<AdminTemplateRow[]>(initialTemplates);
  const [invitations, setInvitations] = useState<InvitationRecord[]>(initialInvitations);
  const [orders, setOrders] = useState<OrderRecord[]>(initialOrders);
  const [proofModal, setProofModal] = useState<{
    utr: string;
    screenshot: string;
    amount: number;
  } | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const paidOrders = orders.filter((o) => o.status === "paid");
  const pendingOrders = orders.filter((o) => o.status === "pending");
  const pendingWithProof = pendingOrders.filter((o) => Boolean(o.payment_id));
  const totalRevenue = paidOrders.reduce((sum, o) => sum + (o.amount || 0), 0);
  const publishedCount = invitations.filter((i) => i.status === "published").length;

  const now = new Date();
  const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const currentMonthEarnings = paidOrders
    .filter((o) => o.created_at.startsWith(currentMonthKey))
    .reduce((sum, o) => sum + (o.amount || 0), 0);

  const monthlyBreakdown = Array.from(
    paidOrders.reduce((map, o) => {
      const d = new Date(o.created_at);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const label = d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
      const prev = map.get(key) ?? { key, label, amount: 0, count: 0 };
      map.set(key, {
        key,
        label,
        amount: prev.amount + (o.amount || 0),
        count: prev.count + 1,
      });
      return map;
    }, new Map<string, { key: string; label: string; amount: number; count: number }>())
  )
    .map(([, v]) => v)
    .sort((a, b) => b.key.localeCompare(a.key));

  const maxMonthlyAmount = Math.max(1, ...monthlyBreakdown.map((m) => m.amount));

  const handleTemplateSave = async (tpl: AdminTemplateRow) => {
    setSavingId(tpl.id);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_template",
          id: tpl.id,
          price: tpl.price,
          is_active: tpl.is_active,
        }),
      });
      const json = (await res.json()) as { template?: AdminTemplateRow; error?: string };
      if (!res.ok || !json.template) {
        throw new Error(json.error || "Update failed");
      }
      setTemplates((prev) =>
        prev.map((item) => (item.id === tpl.id ? json.template! : item))
      );
      setFeedback(`Updated "${tpl.name}" pricing & status.`);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Failed to update template");
    } finally {
      setSavingId(null);
    }
  };

  const handleToggleInvitationStatus = async (inv: InvitationRecord) => {
    const nextStatus = inv.status === "published" ? "draft" : "published";
    setSavingId(inv.id);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_invitation_status",
          id: inv.id,
          status: nextStatus,
        }),
      });
      const json = (await res.json()) as {
        invitation?: { id: string; status: "draft" | "published" };
        error?: string;
      };
      if (!res.ok || !json.invitation) {
        throw new Error(json.error || "Failed to update invitation");
      }
      setInvitations((prev) =>
        prev.map((item) =>
          item.id === inv.id ? { ...item, status: json.invitation!.status } : item
        )
      );
      setFeedback(`Updated "/i/${inv.slug}" to ${nextStatus}.`);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Failed to update invitation");
    } finally {
      setSavingId(null);
    }
  };

  const handleApproveOrder = async (order: OrderRecord) => {
    setSavingId(order.id);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "approve_order",
          orderId: order.id,
          invitationId: order.invitation_id,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        throw new Error(json.error || "Failed to approve order");
      }
      setOrders((prev) =>
        prev.map((o) => (o.id === order.id ? { ...o, status: "paid" } : o))
      );
      setInvitations((prev) =>
        prev.map((inv) =>
          inv.id === order.invitation_id ? { ...inv, status: "published" } : inv
        )
      );
      setFeedback("Payment approved and invitation published!");
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Failed to approve order");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#0f2942] uppercase">
            Administrator Console
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-[#0f2942]">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-xs text-slate-500">Signed in as {adminEmail}</p>
        </div>
        <Link
          href="/dashboard"
          className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0f2942] hover:bg-slate-50"
        >
          Customer Dashboard
        </Link>
      </div>

      {/* Metrics */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {[
          {
            label: "Monthly Earnings",
            value: `₹${currentMonthEarnings.toLocaleString("en-IN")}`,
            sub: `₹${totalRevenue.toLocaleString("en-IN")} total`,
          },
          {
            label: "Pending Verification",
            value: pendingOrders.length,
            sub: `${pendingWithProof.length} screenshots uploaded`,
          },
          {
            label: "Site Visits",
            value: totalVisits.toLocaleString("en-IN"),
            sub: "Total page views",
          },
          {
            label: "Registered Users",
            value: initialUsers.length,
            sub: `${initialUsers.filter((u) => u.confirmed).length} verified`,
          },
          {
            label: "Invitations",
            value: invitations.length,
            sub: `${publishedCount} published • ${totalWishes} wishes`,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-xs font-semibold text-slate-500">{stat.label}</p>
            <p className="mt-1 font-serif text-2xl font-bold text-[#0f2942]">
              {stat.value}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: "analytics" as const, label: "Analytics" },
          { id: "orders" as const, label: `Payment Verification (${pendingOrders.length} pending)` },
          { id: "users" as const, label: `Users (${initialUsers.length})` },
          { id: "invitations" as const, label: `Invitations (${invitations.length})` },
          { id: "templates" as const, label: `Templates & Pricing (${templates.length})` },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
              tab === item.id
                ? "bg-[#0f2942] text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {feedback && (
        <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-medium text-[#0f2942]">
          {feedback}
        </div>
      )}

      {/* Analytics Tab */}
      {tab === "analytics" && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Monthly Earnings Breakdown */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-[#0f2942]">
              Monthly Earnings
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Verified paid orders grouped by month.
            </p>
            {monthlyBreakdown.length === 0 ? (
              <p className="mt-6 text-xs text-slate-500">
                No verified paid orders yet.
              </p>
            ) : (
              <div className="mt-5 space-y-3">
                {monthlyBreakdown.map((m) => (
                  <div key={m.key}>
                    <div className="flex items-center justify-between text-xs font-semibold text-[#0f2942]">
                      <span>{m.label}</span>
                      <span>
                        ₹{m.amount.toLocaleString("en-IN")} ({m.count} orders)
                      </span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-[#0f2942]"
                        style={{
                          width: `${Math.max(8, Math.round((m.amount / maxMonthlyAmount) * 100))}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pending Payment Verifications Quick Queue */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#0f2942]">
                  Pending Payment Verifications
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Customers waiting for admin approval.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTab("orders")}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0f2942] hover:bg-slate-50"
              >
                Open All Orders
              </button>
            </div>
            {pendingOrders.length === 0 ? (
              <p className="mt-6 text-xs text-slate-500">
                All payments are verified — no pending requests!
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {pendingOrders.slice(0, 5).map((order) => {
                  const inv = invitations.find((i) => i.id === order.invitation_id);
                  const owner = initialUsers.find((u) => u.id === order.user_id);
                  return (
                    <div
                      key={order.id}
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[#0f2942]">
                          {inv?.data.title ?? order.invitation_id.slice(0, 8)} — ₹{order.amount}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {owner?.email ?? "Guest"} • {new Date(order.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setTab("orders")}
                        className="rounded-md bg-[#0f2942] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#163a5c]"
                      >
                        Review
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Users Tab */}
      {tab === "users" && (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 uppercase">
              <tr>
                <th className="px-4 py-3">User Email</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Invitations</th>
                <th className="px-4 py-3">Paid Orders</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3">Last Sign In</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {initialUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    No registered users found.
                  </td>
                </tr>
              ) : (
                initialUsers.map((u) => {
                  const userInvCount = invitations.filter((i) => i.user_id === u.id).length;
                  const userPaidCount = paidOrders.filter((o) => o.user_id === u.id).length;
                  return (
                    <tr key={u.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-semibold text-[#0f2942]">
                        {u.email}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                            u.confirmed
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-800"
                          }`}
                        >
                          {u.confirmed ? "Verified" : "Unconfirmed"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{userInvCount}</td>
                      <td className="px-4 py-3 text-slate-600">{userPaidCount}</td>
                      <td className="px-4 py-3 text-slate-500">
                        {new Date(u.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 text-slate-500">
                        {u.last_sign_in_at
                          ? new Date(u.last_sign_in_at).toLocaleDateString()
                          : "—"}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Invitations Tab */}
      {tab === "invitations" && (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 uppercase">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Slug</th>
                <th className="px-4 py-3">Template</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {invitations.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    No invitations created yet.
                  </td>
                </tr>
              ) : (
                invitations.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-semibold text-[#0f2942]">
                      {inv.data.title}
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-600">
                      /i/{inv.slug}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{inv.template_id}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                          inv.status === "published"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-blue-50 text-[#0f2942]"
                        }`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          disabled={savingId === inv.id}
                          onClick={() => handleToggleInvitationStatus(inv)}
                          className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0f2942] hover:bg-slate-50"
                        >
                          {inv.status === "published" ? "Set Draft" : "Publish"}
                        </button>
                        {inv.status === "published" && (
                          <Link
                            href={`/i/${inv.slug}`}
                            className="inline-flex items-center gap-1 rounded-md bg-[#0f2942] px-2.5 py-1 text-[11px] font-semibold text-white"
                          >
                            Live <ExternalLink className="h-3 w-3" />
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Templates & Pricing Tab */}
      {tab === "templates" && (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 uppercase">
              <tr>
                <th className="px-4 py-3">Template</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price (INR)</th>
                <th className="px-4 py-3">Active</th>
                <th className="px-4 py-3 text-right">Save</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {templates.map((tpl) => (
                <tr key={tpl.id}>
                  <td className="px-4 py-3 font-semibold text-[#0f2942]">{tpl.name}</td>
                  <td className="px-4 py-3 text-slate-600">{tpl.category}</td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      min={0}
                      value={tpl.price}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setTemplates((prev) =>
                          prev.map((item) =>
                            item.id === tpl.id ? { ...item, price: val } : item
                          )
                        );
                      }}
                      className="w-24 rounded-md border border-slate-300 px-2 py-1 text-xs text-[#0f2942]"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={tpl.is_active}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setTemplates((prev) =>
                          prev.map((item) =>
                            item.id === tpl.id ? { ...item, is_active: checked } : item
                          )
                        );
                      }}
                      className="h-4 w-4 accent-[#0f2942]"
                    />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      disabled={savingId === tpl.id}
                      onClick={() => handleTemplateSave(tpl)}
                      className="rounded-md bg-[#0f2942] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#163a5c] disabled:opacity-60"
                    >
                      {savingId === tpl.id ? "Saving..." : "Save"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Orders Tab */}
      {tab === "orders" && (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold text-slate-600 uppercase">
              <tr>
                <th className="px-4 py-3">Invitation</th>
                <th className="px-4 py-3">UTR / Reference</th>
                <th className="px-4 py-3">Screenshot</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    No orders recorded yet.
                  </td>
                </tr>
              ) : (
                orders.map((order) => {
                  const proof = parsePaymentProof(order.payment_id);
                  const linkedInv = invitations.find((i) => i.id === order.invitation_id);
                  return (
                    <tr key={order.id}>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#0f2942]">
                          {linkedInv?.data.title ?? order.invitation_id.slice(0, 8)}
                        </p>
                        {linkedInv && (
                          <p className="font-mono text-[11px] text-slate-500">
                            /i/{linkedInv.slug}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3 font-mono text-slate-600">
                        {proof.utr}
                      </td>
                      <td className="px-4 py-3">
                        {proof.screenshot ? (
                          <button
                            type="button"
                            onClick={() =>
                              setProofModal({
                                utr: proof.utr,
                                screenshot: proof.screenshot!,
                                amount: order.amount,
                              })
                            }
                            className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0f2942] hover:bg-slate-50"
                          >
                            View Screenshot
                          </button>
                        ) : (
                          <span className="text-slate-400">None</span>
                        )}
                      </td>
                      <td className="px-4 py-3 font-semibold text-[#0f2942]">
                        {order.amount === 0 ? "FREE" : `₹${order.amount}`}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                            order.status === "paid"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-blue-50 text-[#0f2942]"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        {order.status === "pending" ? (
                          <button
                            type="button"
                            disabled={savingId === order.id}
                            onClick={() => handleApproveOrder(order)}
                            className="rounded-md bg-[#0f2942] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#163a5c] disabled:opacity-60"
                          >
                            {savingId === order.id ? "Approving..." : "Approve & Publish"}
                          </button>
                        ) : (
                          <span className="text-[11px] font-semibold text-emerald-700">
                            Verified
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Payment Screenshot Preview Modal */}
      {proofModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#0f2942]">
                  Payment Proof (₹{proofModal.amount})
                </h3>
                <p className="font-mono text-xs text-slate-500">
                  UTR: {proofModal.utr}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setProofModal(null)}
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4">
              <img
                src={proofModal.screenshot}
                alt="Customer GPay transaction screenshot"
                className="max-h-[65vh] w-full rounded-xl border border-slate-200 bg-slate-50 object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
