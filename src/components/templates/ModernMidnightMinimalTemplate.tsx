"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, Clock, MapPin, Sparkles, Compass } from "lucide-react";
import { ScratchOffWishCard } from "./shared/ScratchOffWishCard";
import type { TemplateComponentProps } from "@/types/invitation";
import { ThemeWrapper } from "./shared/ThemeWrapper";
import { FlipCountdown } from "./shared/FlipCountdown";
import {
  FiligreeCorner,
  FloatingPetals,
  WaxSeal,
} from "./shared/Ornaments";

export function ModernMidnightMinimalTemplate({
  data,
  isPreview = false,
  onWishSubmit,
}: TemplateComponentProps) {
  const prefersReduced = useReducedMotion();
  const [cardOpen, setCardOpen] = useState(false);
  const primary = data.theme.primary || "#0F172A";
  const secondary = data.theme.secondary || "#020617";
  const accent = data.theme.accent || "#EAB308";
  const cardBg = data.theme.cardBg || "#1E293B";

  return (
    <ThemeWrapper theme={data.theme} isPreview={isPreview}>
      <FloatingPetals active={cardOpen} color={accent} />
      <div
        className="relative min-h-screen w-full overflow-hidden text-slate-100"
        style={{
          background: `radial-gradient(circle at top right, ${primary}, ${secondary} 70%)`,
        }}
      >
        {!cardOpen ? (
          <div className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-4 py-12">
            <div
              className="relative w-full overflow-hidden rounded-3xl border p-10 text-center shadow-2xl"
              style={{ borderColor: `${accent}44`, backgroundColor: cardBg }}
            >
              <FiligreeCorner color={accent} className="absolute top-3 left-3 opacity-70" />
              <FiligreeCorner color={accent} className="absolute right-3 bottom-3 rotate-180 opacity-70" />
              <div
                className="pointer-events-none absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 opacity-80"
                style={{
                  background: `linear-gradient(90deg, transparent, ${accent}, #FEF3C7, ${accent}, transparent)`,
                }}
              />
              <p className="relative z-10 text-xs font-medium tracking-widest text-slate-300 uppercase">
                {data.hosts}
              </p>
              <div className="relative z-10 mt-6 flex justify-center">
                <motion.button
                  type="button"
                  onClick={() => setCardOpen(true)}
                  whileHover={prefersReduced ? undefined : { scale: 1.06 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                  aria-label="Open invitation"
                >
                  <WaxSeal
                    monogram={data.monogram || "IA"}
                    color={accent}
                    highlight="#FEF3C7"
                    textColor={secondary}
                  />
                </motion.button>
              </div>
              <p className="relative z-10 mt-5 text-xs text-slate-300">
                Tap the gold seal to open your folio
              </p>
            </div>
          </div>
        ) : (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-4xl px-4 py-12"
          >
            <div className="mb-4 text-center">
              <button
                type="button"
                onClick={() => setCardOpen(false)}
                className="text-xs font-medium underline opacity-75 hover:opacity-100"
                style={{ color: accent }}
              >
                Close Card
              </button>
            </div>
          {/* 3D Bento Grid */}
          <div className="grid gap-4 md:grid-cols-12">
            {/* Hero Tile */}
            <motion.div
              whileHover={prefersReduced ? undefined : { y: -4 }}
              className="flex flex-col justify-between rounded-3xl border p-7 shadow-2xl md:col-span-7"
              style={{
                borderColor: `${accent}44`,
                backgroundColor: cardBg,
              }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full border px-3 py-1 text-[11px] font-semibold tracking-widest uppercase"
                    style={{ borderColor: `${accent}55`, color: accent }}
                  >
                    {data.monogram || "IA"}
                  </span>
                  <Sparkles className="h-4 w-4" style={{ color: accent }} />
                </div>
                <p className="mt-5 text-xs font-medium tracking-widest text-slate-400 uppercase">
                  {data.hosts}
                </p>
                <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {data.title}
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {data.wording}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5">
                  <Calendar className="h-3.5 w-3.5" style={{ color: accent }} />
                  {data.date}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5">
                  <Clock className="h-3.5 w-3.5" style={{ color: accent }} />
                  {data.time}
                </span>
              </div>
            </motion.div>

            {/* Photo Tile */}
            <motion.div
              whileHover={prefersReduced ? undefined : { scale: 1.02 }}
              className="overflow-hidden rounded-3xl border shadow-2xl md:col-span-5"
              style={{ borderColor: `${accent}44`, backgroundColor: cardBg }}
            >
              {data.coupleImages[0] ? (
                <img
                  src={data.coupleImages[0]}
                  alt={data.title}
                  className="h-full min-h-[260px] w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[260px] items-center justify-center text-sm text-slate-400">
                  Event Portrait
                </div>
              )}
            </motion.div>

            {/* Venue Tile */}
            <div
              className="rounded-3xl border p-6 md:col-span-5"
              style={{ borderColor: `${accent}44`, backgroundColor: cardBg }}
            >
              <Compass className="mb-2 h-5 w-5" style={{ color: accent }} />
              <p
                className="text-[11px] font-semibold tracking-widest uppercase"
                style={{ color: accent }}
              >
                Destination
              </p>
              <h2 className="mt-1 font-serif text-xl font-bold text-white">
                {data.venue}
              </h2>
              <p className="mt-1 text-xs text-slate-400">{data.address}</p>
            </div>

            {/* Countdown Tile */}
            <div
              className="flex flex-col items-center justify-center rounded-3xl border p-6 md:col-span-7"
              style={{ borderColor: `${accent}44`, backgroundColor: cardBg }}
            >
              <FlipCountdown
                targetDate={data.start}
                accentColor={accent}
                surfaceColor={secondary}
                textColor="#F8FAFC"
              />
            </div>

            {/* Story Tile */}
            <div
              className="rounded-3xl border p-6 md:col-span-12"
              style={{ borderColor: `${accent}44`, backgroundColor: cardBg }}
            >
              <h2 className="font-serif text-xl font-bold text-white">
                The Note
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {data.story}
              </p>
            </div>

            {/* Schedule Tiles */}
            {data.schedule.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border p-5 md:col-span-4"
                style={{ borderColor: `${accent}33`, backgroundColor: cardBg }}
              >
                <p className="text-xs font-bold" style={{ color: accent }}>
                  {item.time}
                </p>
                <h3 className="mt-1 font-serif text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="h-3 w-3" /> {item.location}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <ScratchOffWishCard
              coupleTitle={data.title}
              accentColor={accent}
              primaryColor={primary}
              onSubmitWish={onWishSubmit}
              isPreview={isPreview}
            />
          </div>
          </motion.div>
        )}
      </div>
    </ThemeWrapper>
  );
}
