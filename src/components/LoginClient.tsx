"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

interface LoginClientProps {
  nextPath: string;
  isAdminLogin?: boolean;
}

export function LoginClient({
  nextPath,
  isAdminLogin = false,
}: LoginClientProps) {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!isSupabaseConfigured()) {
      setError("Supabase is not configured. Check .env.local.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      if (mode === "signin" || isAdminLogin) {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInError) throw signInError;
        router.push(isAdminLogin ? "/admin" : nextPath);
        router.refresh();
      } else {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        });
        if (signUpError) throw signUpError;
        if (data.session) {
          router.push(nextPath);
          router.refresh();
        } else {
          setMessage(
            "Account created! Please check your email to confirm your address, then sign in."
          );
          setMode("signin");
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-center px-4 py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#0f2942] uppercase">
            {isAdminLogin ? "Administrator Access" : "InviteAura Account"}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold text-[#0f2942]">
            {isAdminLogin
              ? "Admin Sign In"
              : mode === "signin"
              ? "Welcome Back"
              : "Create Account"}
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            {isAdminLogin
              ? "Sign in with your administrator credentials to manage templates & orders."
              : "Save drafts, publish invitations, and view your guest wishes."}
          </p>
        </div>

        {error && (
          <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
            {error}
          </div>
        )}
        {message && (
          <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-700">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={isAdminLogin ? "admin@example.com" : "you@example.com"}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0f2942] focus:border-[#0f2942] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0f2942] focus:border-[#0f2942] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#0f2942] py-2.5 text-sm font-semibold text-white transition hover:bg-[#163a5c] disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : isAdminLogin || mode === "signin"
              ? "Sign In"
              : "Create Account"}
          </button>
        </form>

        {!isAdminLogin && (
          <div className="mt-5 border-t border-slate-200 pt-4 text-center text-xs text-slate-600">
            {mode === "signin" ? (
              <>
                New to InviteAura?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setError(null);
                  }}
                  className="font-semibold text-[#0f2942] hover:underline"
                >
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("signin");
                    setError(null);
                  }}
                  className="font-semibold text-[#0f2942] hover:underline"
                >
                  Sign in
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
