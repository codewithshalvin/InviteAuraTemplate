"use client";

import React from "react";
import type { InvitationTheme } from "@/types/invitation";

interface ThemeWrapperProps {
  theme: InvitationTheme;
  isPreview?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function ThemeWrapper({
  theme,
  isPreview = false,
  children,
  className = "",
}: ThemeWrapperProps) {
  const style = {
    "--invite-primary": theme.primary,
    "--invite-secondary": theme.secondary,
    "--invite-accent": theme.accent,
    "--invite-card-bg": theme.cardBg,
  } as React.CSSProperties;

  return (
    <div
      style={style}
      className={`relative min-h-full w-full overflow-x-hidden select-none sm:select-auto ${className}`}
    >
      {isPreview && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center overflow-hidden opacity-[0.07]"
        >
          <div className="-rotate-24 whitespace-nowrap text-5xl font-black tracking-[0.35em] text-amber-300 uppercase sm:text-7xl">
            InviteAura Draft Preview • InviteAura Draft Preview
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
