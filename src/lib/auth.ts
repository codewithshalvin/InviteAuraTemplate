import type { User } from "@supabase/supabase-js";
import { createServerSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";

export function isAdminUser(user: User | null): boolean {
  if (!user) return false;
  if (user.app_metadata?.role === "admin") return true;

  const rawEmails = process.env.ADMIN_EMAILS || "";
  const adminEmails = rawEmails
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  if (adminEmails.length === 0) return false;
  return Boolean(user.email && adminEmails.includes(user.email.toLowerCase()));
}

export async function getCurrentUser(): Promise<User | null> {
  if (!isSupabaseServerConfigured()) return null;
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user ?? null;
}
