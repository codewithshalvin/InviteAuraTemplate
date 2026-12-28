"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export function Navbar() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let active = true;
    const loadSession = async () => {
      try {
        const res = await fetch("/api/auth/me");
        const json = (await res.json()) as {
          email?: string | null;
          isAdmin?: boolean;
        };
        if (active) {
          setUserEmail(json.email ?? null);
          setIsAdmin(Boolean(json.isAdmin));
        }
      } catch {
        // Ignore auth check errors
      }
    };
    loadSession();

    if (!isSupabaseConfigured()) return;
    const supabase = createClient();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      loadSession();
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      await supabase.auth.signOut();
    }
    setUserEmail(null);
    setIsAdmin(false);
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-serif text-xl font-bold tracking-tight text-[#0f2942]">
            InviteAura
          </span>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/#templates"
            className="text-xs font-medium text-slate-600 transition hover:text-[#0f2942] sm:text-sm"
          >
            Templates
          </Link>
          <Link
            href="/dashboard"
            className="text-xs font-medium text-slate-600 transition hover:text-[#0f2942] sm:text-sm"
          >
            Dashboard
          </Link>
          {isAdmin && (
            <Link
              href="/admin"
              className="rounded-lg border border-[#0f2942]/25 bg-blue-50/70 px-3 py-1.5 text-xs font-semibold text-[#0f2942] transition hover:bg-blue-100/70"
            >
              Admin
            </Link>
          )}
          {userEmail ? (
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0f2942] transition hover:bg-slate-50 sm:text-sm"
            >
              Sign Out
            </button>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center rounded-lg bg-[#0f2942] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#163a5c] sm:text-sm"
            >
              Sign In
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
