import { redirect } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import {
  AdminDashboardClient,
  type AdminTemplateRow,
  type AdminUserRow,
} from "@/components/AdminDashboardClient";
import { getCurrentUser, isAdminUser } from "@/lib/auth";
import { createAdminClient, isServiceRoleConfigured } from "@/lib/supabase/admin";
import { getLocalVisitCount } from "@/lib/visits";
import type { InvitationRecord, OrderRecord } from "@/types/invitation";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/admin/login");
  }

  if (!isAdminUser(user)) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="mx-auto max-w-lg px-4 py-20 text-center">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h1 className="font-serif text-2xl font-bold text-[#0f2942]">
              Admin Access Required
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              You are signed in as <span className="font-semibold">{user.email}</span>,
              which is not listed in <code className="font-mono">ADMIN_EMAILS</code>.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Link
                href="/dashboard"
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0f2942] hover:bg-slate-50"
              >
                Go to Customer Dashboard
              </Link>
              <Link
                href="/admin/login"
                className="rounded-lg bg-[#0f2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163a5c]"
              >
                Switch Account
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  let templates: AdminTemplateRow[] = [];
  let invitations: InvitationRecord[] = [];
  let orders: OrderRecord[] = [];
  let users: AdminUserRow[] = [];
  let totalWishes = 0;
  let totalVisits = getLocalVisitCount();

  if (isServiceRoleConfigured()) {
    const admin = createAdminClient();
    const [tplRes, invRes, ordRes, wishRes, usersRes, visitsRes] = await Promise.all([
      admin
        .from("templates")
        .select("id, name, category, price, is_active")
        .order("price", { ascending: false }),
      admin
        .from("invitations")
        .select("*")
        .order("updated_at", { ascending: false }),
      admin
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false }),
      admin.from("wishes").select("id", { count: "exact", head: true }),
      admin.auth.admin.listUsers({ perPage: 200 }),
      admin.from("site_visits").select("id", { count: "exact", head: true }),
    ]);

    templates = (tplRes.data ?? []) as AdminTemplateRow[];
    invitations = (invRes.data ?? []) as InvitationRecord[];
    orders = (ordRes.data ?? []) as OrderRecord[];
    totalWishes = wishRes.count ?? 0;

    if (!visitsRes.error && typeof visitsRes.count === "number") {
      totalVisits = visitsRes.count;
    }

    if (usersRes.data?.users) {
      users = usersRes.data.users.map((u) => ({
        id: u.id,
        email: u.email ?? "Unknown",
        created_at: u.created_at,
        last_sign_in_at: u.last_sign_in_at ?? null,
        confirmed: Boolean(u.email_confirmed_at),
      }));
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <AdminDashboardClient
        adminEmail={user.email ?? "Admin"}
        initialTemplates={templates}
        initialInvitations={invitations}
        initialOrders={orders}
        initialUsers={users}
        totalWishes={totalWishes}
        totalVisits={totalVisits}
      />
    </div>
  );
}
