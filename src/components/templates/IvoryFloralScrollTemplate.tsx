"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  PeonyCluster,
  FloralGarland,
  FloatingPetals,
  BotanicalSprig,
} from "./shared/Ornaments";
import { Calendar, Clock, MapPin, Flower2, ScrollText } from "lucide-react";
import type { TemplateComponentProps } from "@/types/invitation";
import { ThemeWrapper } from "./shared/ThemeWrapper";
import { FlipCountdown } from "./shared/FlipCountdown";
import { ScratchOffWishCard } from "./shared/ScratchOffWishCard";

export function IvoryFloralScrollTemplate({
  data,
  isPreview = false,
  onWishSubmit,
}: TemplateComponentProps) {
  const prefersReduced = useReducedMotion();
  const [unrolled, setUnrolled] = useState(false);

  const primary = data.theme.primary || "#881337";
  const accent = data.theme.accent || "#E11D48";
  const cardBg = data.theme.cardBg || "#FFFBF5";

  return (
    <ThemeWrapper theme={data.theme} isPreview={isPreview}>
      <FloatingPetals active={unrolled} color="#FDA4AF" />
      <div
        className="relative min-h-screen w-full overflow-hidden"
        style={{
          background: `linear-gradient(180deg, ${cardBg} 0%, #FDF2F8 50%, ${cardBg} 100%)`,
          color: "#3F1D2B",
        }}
      >
        {/* 3D Unfolding Scroll Section */}
        <section
          className={`relative mx-auto max-w-3xl px-4 py-12 ${
            unrolled ? "" : "flex min-h-screen flex-col justify-center"
          }`}
        >
          {/* Top Scroll Rod with Brass Finials */}
          <div className="relative mx-auto flex w-full max-w-xl items-center">
            <span
              className="h-9 w-4 rounded-l-full border shadow-md"
              style={{
                background: "linear-gradient(180deg, #FEF3C7, #D4AF37, #92400E)",
                borderColor: "#92400E",
              }}
            />
            <div
              className="flex h-7 flex-1 items-center justify-between px-4 shadow-md"
              style={{
                background: `linear-gradient(90deg, ${primary}, ${accent}, ${primary})`,
              }}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-amber-100" />
              <button
                type="button"
                onClick={() => setUnrolled((prev) => !prev)}
                className="flex items-center gap-1.5 text-[11px] font-bold tracking-widest text-white uppercase"
              >
                <ScrollText className="h-3.5 w-3.5" />
                {unrolled ? "Roll Scroll" : "Unfold Scroll"}
              </button>
              <span className="h-2.5 w-2.5 rounded-full bg-amber-100" />
            </div>
            <span
              className="h-9 w-4 rounded-r-full border shadow-md"
              style={{
                background: "linear-gradient(180deg, #FEF3C7, #D4AF37, #92400E)",
                borderColor: "#92400E",
              }}
            />
          </div>

          {!unrolled ? (
            <div className="relative mx-auto w-full max-w-xl overflow-hidden rounded-b-3xl border-x border-b border-rose-200 bg-[#FFFDF9] p-8 text-center shadow-2xl">
              <PeonyCluster
                petalColor="#FBCFE8"
                innerColor={primary}
                leafColor="#4D7C5F"
                className="mx-auto h-24 w-24"
              />
              <p
                className="mt-2 text-xs font-semibold tracking-[0.25em] uppercase"
                style={{ color: primary }}
              >
                {data.hosts}
              </p>
              <p className="mt-2 text-xs text-rose-950/70">
                Untie the silk ribbon to unroll the royal scroll
              </p>
              <button
                type="button"
                onClick={() => setUnrolled(true)}
                className="mt-5 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold text-white shadow-lg transition hover:brightness-105"
                style={{ backgroundColor: primary }}
              >
                <ScrollText className="h-4 w-4" />
                Unfold Scroll
              </button>
            </div>
          ) : (
            <motion.div
              initial={prefersReduced ? false : { scaleY: 0.14, opacity: 0.45 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ duration: prefersReduced ? 0.1 : 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top center" }}
              className="relative mx-auto max-w-xl overflow-hidden rounded-b-3xl border-x border-b border-rose-200 bg-[#FFFDF9] p-8 text-center shadow-2xl sm:p-12"
            >
              <FloralGarland
                flowerColor={accent}
                secondaryFlower="#FDE68A"
                leafColor="#4D7C5F"
                className="mx-auto -mt-4 mb-2 max-w-sm"
              />
              <BotanicalSprig color={accent} className="mx-auto" />
            <p
              className="mt-3 text-xs font-semibold tracking-[0.25em] uppercase"
              style={{ color: primary }}
            >
              {data.hosts}
            </p>
            <h1
              className="mt-4 font-serif text-4xl font-bold sm:text-5xl"
              style={{ color: primary }}
            >
              {data.title}
            </h1>
            <div
              className="mx-auto my-4 h-px w-24"
              style={{ backgroundColor: accent }}
            />
            <p className="text-sm leading-relaxed text-rose-950/80">
              {data.wording}
            </p>

            {data.coupleImages[0] && (
              <div className="mt-6 overflow-hidden rounded-2xl border border-rose-200 shadow-md">
                <img
                  src={data.coupleImages[0]}
                  alt={data.title}
                  className="h-64 w-full object-cover"
                />
              </div>
            )}

            <div className="mt-8 grid gap-3 border-y border-rose-200/80 py-5 text-left sm:grid-cols-3">
              <div className="p-2">
                <Calendar className="mb-1 h-4 w-4" style={{ color: accent }} />
                <p className="text-[11px] font-semibold uppercase opacity-65">Date</p>
                <p className="text-sm font-semibold">{data.date}</p>
              </div>
              <div className="border-rose-200/60 p-2 sm:border-x sm:px-4">
                <Clock className="mb-1 h-4 w-4" style={{ color: accent }} />
                <p className="text-[11px] font-semibold uppercase opacity-65">Time</p>
                <p className="text-sm font-semibold">{data.time}</p>
              </div>
              <div className="p-2">
                <MapPin className="mb-1 h-4 w-4" style={{ color: accent }} />
                <p className="text-[11px] font-semibold uppercase opacity-65">Venue</p>
                <p className="text-sm font-semibold">{data.venue}</p>
              </div>
            </div>

            {/* Manuscript Story inside the same scroll */}
            <div className="mt-8 text-center">
              <h2 className="font-serif text-2xl font-bold" style={{ color: primary }}>
                Our Journey
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-rose-950/80">
                {data.story}
              </p>
            </div>

            <BotanicalSprig color={accent} className="mx-auto my-8" />

            {/* Ledger Schedule inside the scroll */}
            {data.schedule.length > 0 && (
              <div className="text-left">
                <h2
                  className="mb-4 text-center font-serif text-2xl font-bold"
                  style={{ color: primary }}
                >
                  Order of Events
                </h2>
                <div className="divide-y divide-rose-200/70 border-y border-rose-200/70">
                  {data.schedule.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-3.5"
                    >
                      <div>
                        <p className="text-xs font-bold" style={{ color: accent }}>
                          {item.time}
                        </p>
                        <h3 className="font-serif text-base font-semibold">
                          {item.title}
                        </h3>
                      </div>
                      <span className="text-xs font-medium opacity-75">
                        {item.location}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Countdown inside the scroll */}
            <div className="my-10">
              <FlipCountdown
                targetDate={data.start}
                accentColor={accent}
                surfaceColor={primary}
                textColor="#FFF1F2"
              />
            </div>

            {/* Wish Card inside the scroll */}
            <div className="mt-6">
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

          {/* Bottom Brass-Capped Scroll Rod */}
          {unrolled && (
            <div className="relative mx-auto flex w-full max-w-xl items-center">
              <span
                className="h-8 w-4 rounded-l-full border shadow-md"
                style={{
                  background: "linear-gradient(180deg, #FEF3C7, #D4AF37, #92400E)",
                  borderColor: "#92400E",
                }}
              />
              <div
                className="h-5 flex-1 shadow-md"
                style={{
                  background: `linear-gradient(90deg, ${primary}, ${accent}, ${primary})`,
                }}
              />
              <span
                className="h-8 w-4 rounded-r-full border shadow-md"
                style={{
                  background: "linear-gradient(180deg, #FEF3C7, #D4AF37, #92400E)",
                  borderColor: "#92400E",
                }}
              />
            </div>
          )}
        </section>
      </div>
    </ThemeWrapper>
  );
}
