"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, Clock, MapPin, Crown, Sparkles } from "lucide-react";
import type { TemplateComponentProps } from "@/types/invitation";
import { ThemeWrapper } from "./shared/ThemeWrapper";
import { FlipCountdown } from "./shared/FlipCountdown";
import { ScratchOffWishCard } from "./shared/ScratchOffWishCard";
import {
  FiligreeCorner,
  VelvetCurtains,
  FloatingPetals,
  WaxSeal,
  CrystalChandelier,
  PillarCandle,
  FairyLights,
} from "./shared/Ornaments";

export function RoyalCobaltArchTemplate({
  data,
  isPreview = false,
  onWishSubmit,
}: TemplateComponentProps) {
  const prefersReduced = useReducedMotion();
  const [archOpen, setArchOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const primary = data.theme.primary || "#1E3A8A";
  const secondary = data.theme.secondary || "#0F172A";
  const accent = data.theme.accent || "#F59E0B";

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    setTilt({ x, y });
  };

  return (
    <ThemeWrapper theme={data.theme} isPreview={isPreview}>
      <FloatingPetals active={archOpen} color="#FDE68A" />
      <div
        className="relative min-h-screen w-full overflow-hidden text-slate-50"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${primary}, ${secondary} 70%, #020617 100%)`,
        }}
      >
        {/* Royal Archway Hero with Velvet Curtains & Floral Toran */}
        <section
          className={`relative mx-auto max-w-3xl px-4 py-12 ${
            archOpen ? "" : "flex min-h-screen flex-col justify-center"
          }`}
        >
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setTilt({ x: 0, y: 0 })}
            style={{ perspective: "1400px" }}
          >
            <motion.div
              animate={prefersReduced ? undefined : { rotateX: tilt.x, rotateY: tilt.y }}
              transition={{ type: "spring", stiffness: 180, damping: 20 }}
              className={`relative overflow-hidden rounded-t-[200px] rounded-b-3xl border-2 px-6 pb-20 text-center shadow-2xl sm:px-12 ${
                archOpen ? "pt-40 sm:pt-44" : "pt-32"
              }`}
              style={{
                borderColor: `${accent}88`,
                background: `linear-gradient(180deg, ${primary}ee, ${secondary}fa)`,
                boxShadow: `0 25px 60px -15px rgba(0,0,0,0.7), inset 0 0 40px ${accent}1a`,
              }}
            >
              {/* Royal Velvet Curtains Framing the Arch */}
              <VelvetCurtains
                open={archOpen}
                primaryColor={primary}
                darkColor={secondary}
                goldColor={accent}
              />

              {/* Twinkling Warm Fairy Lights Along Upper Arch */}
              <div className="pointer-events-none absolute inset-x-0 top-6 z-10 px-8">
                <FairyLights />
              </div>

              {/* Hanging Crystal & Gold Chandelier */}
              <div className="pointer-events-none absolute top-0 left-1/2 z-10 -translate-x-1/2">
                <CrystalChandelier goldColor={accent} />
              </div>

              {/* Flickering Pillar Candles on Both Sides of the Archway */}
              <div className="pointer-events-none absolute bottom-3 left-4 z-20 flex items-end gap-2 sm:left-7">
                <PillarCandle height={52} goldColor={accent} />
                <PillarCandle height={36} goldColor={accent} className="hidden sm:flex" />
              </div>
              <div className="pointer-events-none absolute right-4 bottom-3 z-20 flex items-end gap-2 sm:right-7">
                <PillarCandle height={36} goldColor={accent} className="hidden sm:flex" />
                <PillarCandle height={52} goldColor={accent} />
              </div>

              {/* Ornate Floral Corner Flourishes */}
              <FiligreeCorner color={accent} className="absolute bottom-3 left-3 -rotate-90 opacity-50" />
              <FiligreeCorner color={accent} className="absolute right-3 bottom-3 rotate-180 opacity-50" />

              {!archOpen ? (
                <div className="relative z-20 flex flex-col items-center py-8">
                  <p
                    className="text-xs font-semibold tracking-[0.25em] uppercase"
                    style={{ color: accent }}
                  >
                    {data.hosts}
                  </p>
                  <motion.button
                    type="button"
                    onClick={() => setArchOpen(true)}
                    whileHover={prefersReduced ? undefined : { scale: 1.06 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                    className="mt-6"
                    aria-label="Open Royal Invitation"
                  >
                    <WaxSeal
                      monogram={data.monogram || "KM"}
                      color={accent}
                      highlight="#FEF3C7"
                      textColor={secondary}
                    />
                  </motion.button>
                  <p className="mt-4 text-xs font-medium text-blue-100/90">
                    Tap the royal seal to part the curtains
                  </p>
                </div>
              ) : (
                <div className="relative z-10">
                  <div
                    className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border font-serif text-base font-bold"
                    style={{ borderColor: accent, color: accent }}
                  >
                    {data.monogram || "KM"}
                  </div>
                  <p
                    className="text-xs font-semibold tracking-[0.25em] uppercase"
                    style={{ color: accent }}
                  >
                    {data.hosts}
                  </p>
                  <h1 className="mt-4 font-serif text-4xl font-bold tracking-wide text-white sm:text-5xl">
                    {data.title}
                  </h1>

                  <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-blue-100/85">
                    {data.wording}
                  </p>

                  {data.coupleImages[0] && (
                    <div
                      className="mx-auto mt-8 max-w-xs overflow-hidden rounded-t-[140px] rounded-b-2xl border-2 shadow-xl sm:max-w-sm"
                      style={{ borderColor: `${accent}77` }}
                    >
                      <img
                        src={data.coupleImages[0]}
                        alt={data.title}
                        className="h-64 w-full object-cover"
                      />
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
          {archOpen && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setArchOpen(false)}
                className="text-xs font-medium underline opacity-75 hover:opacity-100"
                style={{ color: accent }}
              >
                Close Royal Archway
              </button>
            </div>
          )}
        </section>

        {archOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
        {/* Full-Width Royal Ribbon Banner */}
        <section className="mx-auto max-w-4xl px-4 py-6">
          <div
            className="grid divide-y divide-amber-400/25 rounded-2xl border backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            style={{
              borderColor: `${accent}55`,
              backgroundColor: "rgba(15, 23, 42, 0.65)",
            }}
          >
            {[
              { icon: Calendar, label: "Date", value: `${data.date} (${data.day})` },
              { icon: Clock, label: "Time", value: data.time },
              { icon: MapPin, label: "Venue", value: `${data.venue}, ${data.address}` },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.label} className="flex items-center gap-3 p-5">
                  <Icon className="h-5 w-5 shrink-0" style={{ color: accent }} />
                  <div>
                    <p
                      className="text-[10px] font-semibold tracking-widest uppercase"
                      style={{ color: accent }}
                    >
                      {card.label}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-white">{card.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Asymmetric Magazine Spread: Royal Story & Arch Portrait */}
        <section className="mx-auto max-w-4xl px-4 py-8">
          <div
            className="grid items-center gap-6 rounded-3xl border p-6 sm:grid-cols-12 sm:p-8"
            style={{
              borderColor: `${accent}44`,
              backgroundColor: "rgba(15, 23, 42, 0.5)",
            }}
          >
            <div className={data.coupleImages[1] ? "sm:col-span-7" : "sm:col-span-12"}>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" style={{ color: accent }} />
                <h2 className="font-serif text-2xl font-bold">The Royal Story</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-blue-100/85">
                {data.story}
              </p>
              <div className="mt-6">
                <FlipCountdown
                  targetDate={data.start}
                  accentColor={accent}
                  surfaceColor={primary}
                  textColor="#FFFFFF"
                />
              </div>
            </div>
            {data.coupleImages[1] && (
              <div className="sm:col-span-5">
                <img
                  src={data.coupleImages[1]}
                  alt={data.title}
                  className="h-72 w-full rounded-t-[120px] rounded-b-2xl border-2 object-cover shadow-xl"
                  style={{ borderColor: `${accent}66` }}
                />
              </div>
            )}
          </div>
        </section>

        {/* Schedule */}
        {data.schedule.length > 0 && (
          <section className="mx-auto max-w-3xl px-4 py-8">
            <h2 className="mb-5 text-center font-serif text-2xl font-bold">
              Wedding Itinerary
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {data.schedule.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border p-5"
                  style={{
                    borderColor: `${accent}44`,
                    backgroundColor: "rgba(30, 58, 138, 0.35)",
                  }}
                >
                  <p className="text-xs font-bold" style={{ color: accent }}>
                    {item.time}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-blue-100/75">{item.location}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Scratch-off Wish Card */}
        <section className="mx-auto max-w-3xl px-4 py-12">
          <ScratchOffWishCard
            coupleTitle={data.title}
            accentColor={accent}
            primaryColor={primary}
            onSubmitWish={onWishSubmit}
            isPreview={isPreview}
          />
        </section>
          </motion.div>
        )}
      </div>
    </ThemeWrapper>
  );
}
