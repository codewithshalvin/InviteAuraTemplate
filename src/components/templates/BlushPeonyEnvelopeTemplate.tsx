"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, Clock, MapPin, Heart, MailOpen, Sparkles } from "lucide-react";
import type { TemplateComponentProps } from "@/types/invitation";
import { ThemeWrapper } from "./shared/ThemeWrapper";
import { FlipCountdown } from "./shared/FlipCountdown";
import { ScratchOffWishCard } from "./shared/ScratchOffWishCard";
import {
  BotanicalSprig,
  PeonyCluster,
  FloatingPetals,
  WaxSeal,
} from "./shared/Ornaments";

export function BlushPeonyEnvelopeTemplate({
  data,
  isPreview = false,
  onWishSubmit,
}: TemplateComponentProps) {
  const prefersReduced = useReducedMotion();
  const [envelopeOpen, setEnvelopeOpen] = useState(false);

  const primary = data.theme.primary || "#F4C2C2";
  const secondary = data.theme.secondary || "#9D5C63";
  const accent = data.theme.accent || "#C08497";
  const cardBg = data.theme.cardBg || "#FFF5F7";

  return (
    <ThemeWrapper theme={data.theme} isPreview={isPreview}>
      <FloatingPetals active={envelopeOpen} color="#F4A4B8" />
      <div
        className="relative min-h-screen w-full overflow-hidden"
        style={{
          background: `radial-gradient(circle at top, ${cardBg} 0%, ${primary}55 55%, #FCE7F3 100%)`,
          color: "#4A252C",
        }}
      >
        {/* 3D Pocket Envelope Hero */}
        <section
          className={`relative mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-12 ${
            envelopeOpen ? "" : "min-h-screen"
          }`}
        >
          <div
            className="relative w-full max-w-xl"
            style={{ perspective: "1500px" }}
          >
            {/* Peony Floral Blooms Framing the Envelope */}
            <PeonyCluster
              petalColor={primary}
              innerColor={secondary}
              leafColor="#5F7A61"
              className="absolute -top-10 -left-10 z-30 h-32 w-32 drop-shadow-md"
            />
            <PeonyCluster
              petalColor={accent}
              innerColor={secondary}
              leafColor="#5F7A61"
              className="absolute -right-10 -bottom-10 z-30 h-32 w-32 drop-shadow-md"
            />

            {/* Envelope Pocket Back */}
            <div
              className="relative overflow-hidden rounded-3xl border-2 p-6 shadow-2xl sm:p-10"
              style={{
                borderColor: `${accent}88`,
                background: `linear-gradient(145deg, ${primary}, #FADADD)`,
                boxShadow: "0 24px 55px -18px rgba(157, 92, 99, 0.35)",
              }}
            >
              {/* Realistic 3D Triangular Envelope V-Flap */}
              <motion.div
                initial={false}
                animate={{
                  rotateX: envelopeOpen ? 175 : 0,
                  opacity: envelopeOpen ? 0.18 : 1,
                }}
                transition={{ duration: prefersReduced ? 0.1 : 0.85, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: "top center",
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  background: `linear-gradient(180deg, ${accent}ee, ${primary})`,
                }}
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-44 shadow-xl"
              />

              {/* Pull-out Botanical Card */}
              <motion.div
                initial={false}
                animate={{
                  y: envelopeOpen ? -6 : 16,
                  scale: envelopeOpen ? 1 : 0.96,
                }}
                transition={{ duration: prefersReduced ? 0.1 : 0.75, ease: "easeOut" }}
                className="relative z-10 rounded-2xl border bg-white/95 p-7 text-center shadow-xl sm:p-10"
                style={{ borderColor: `${accent}66` }}
              >
                <BotanicalSprig color={accent} className="mx-auto" />
                <p
                  className="mt-3 text-[11px] font-semibold tracking-[0.25em] uppercase"
                  style={{ color: secondary }}
                >
                  {data.hosts}
                </p>

                {!envelopeOpen ? (
                  <div className="mt-5 flex flex-col items-center">
                    <motion.button
                      type="button"
                      onClick={() => setEnvelopeOpen(true)}
                      whileHover={prefersReduced ? undefined : { scale: 1.06 }}
                      whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                      aria-label="Unseal pastel envelope"
                    >
                      <WaxSeal
                        monogram={data.monogram || "TV"}
                        color={secondary}
                        highlight="#FFE4E6"
                        textColor="#FFFFFF"
                      />
                    </motion.button>
                    <p className="mt-4 text-xs font-medium text-rose-950/75">
                      Tap the wax seal to unseal envelope
                    </p>
                  </div>
                ) : (
                  <>
                    <h1
                      className="mt-3 font-serif text-4xl font-bold sm:text-5xl"
                      style={{ color: secondary }}
                    >
                      {data.title}
                    </h1>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-rose-950/75">
                      {data.wording}
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-2 text-xs font-medium">
                      <span
                        className="rounded-full px-3.5 py-1.5"
                        style={{ backgroundColor: cardBg, color: secondary }}
                      >
                        {data.date}
                      </span>
                      <span
                        className="rounded-full px-3.5 py-1.5"
                        style={{ backgroundColor: cardBg, color: secondary }}
                      >
                        {data.time}
                      </span>
                      <span
                        className="rounded-full px-3.5 py-1.5"
                        style={{ backgroundColor: cardBg, color: secondary }}
                      >
                        {data.venue}
                      </span>
                    </div>
                  </>
                )}
              </motion.div>
            </div>
          </div>
          {envelopeOpen && (
            <button
              type="button"
              onClick={() => setEnvelopeOpen(false)}
              className="mt-4 text-xs font-medium underline opacity-75 hover:opacity-100"
              style={{ color: secondary }}
            >
              Close Envelope
            </button>
          )}
        </section>

        {envelopeOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Floating 3D Pastel Polaroid Stack */}
        {data.coupleImages.length > 0 && (
          <section className="mx-auto max-w-4xl px-4 py-8">
            <div className="grid gap-6 sm:grid-cols-2">
              {data.coupleImages.map((src, idx) => (
                <motion.div
                  key={`${src}-${idx}`}
                  whileHover={
                    prefersReduced
                      ? undefined
                      : { rotate: idx % 2 === 0 ? -2 : 2, y: -6 }
                  }
                  className="rounded-2xl border border-rose-200 bg-white p-3.5 shadow-xl"
                  style={{
                    transform: idx % 2 === 0 ? "rotate(-1.5deg)" : "rotate(1.5deg)",
                  }}
                >
                  <img
                    src={src}
                    alt={`${data.title} keepsake ${idx + 1}`}
                    className="h-64 w-full rounded-xl object-cover"
                  />
                  <p
                    className="mt-3 text-center font-serif text-sm italic"
                    style={{ color: secondary }}
                  >
                    {idx === 0 ? data.date : data.venue}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Pastel Countdown */}
        <section className="mx-auto max-w-2xl px-4 py-8 text-center">
          <FlipCountdown
            targetDate={data.start}
            accentColor={secondary}
            surfaceColor="#FFFFFF"
            textColor={secondary}
          />
        </section>

        {/* 2-Column Scrapbook Postcard: Story & Stamped Event Details */}
        <section className="mx-auto max-w-4xl px-4 py-8">
          <div className="grid gap-6 rounded-3xl border-2 border-rose-200/80 bg-white/90 p-6 shadow-xl backdrop-blur-sm md:grid-cols-2 sm:p-8">
            <div className="border-rose-200/70 md:border-r md:pr-6">
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5" style={{ color: secondary }} />
                <h2 className="font-serif text-2xl font-bold" style={{ color: secondary }}>
                  Our Story
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-rose-950/80">
                {data.story}
              </p>
            </div>

            <div className="flex flex-col justify-between space-y-4 md:pl-2">
              <div className="flex items-center justify-between border-b border-dashed border-rose-200 pb-3">
                <span className="text-[11px] font-bold tracking-widest uppercase" style={{ color: accent }}>
                  Postcard Details
                </span>
                <span
                  className="rounded-full border px-3 py-0.5 font-serif text-xs font-bold"
                  style={{ borderColor: accent, color: secondary }}
                >
                  {data.monogram || "TV"}
                </span>
              </div>
              <div className="space-y-2.5 text-sm">
                <div className="flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 shrink-0" style={{ color: secondary }} />
                  <span>{data.date} ({data.day})</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0" style={{ color: secondary }} />
                  <span>{data.time}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 shrink-0" style={{ color: secondary }} />
                  <span>{data.venue} — {data.address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal Ribbon Schedule */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {data.schedule.map((item, idx) => (
              <div
                key={item.id}
                className="relative flex-1 rounded-2xl border border-rose-200 bg-white/90 p-5 shadow-md"
              >
                <span
                  className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white"
                  style={{ backgroundColor: accent }}
                >
                  0{idx + 1} • {item.time}
                </span>
                <h3
                  className="mt-2 font-serif text-base font-bold"
                  style={{ color: secondary }}
                >
                  {item.title}
                </h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-900/70">
                  <MapPin className="h-3 w-3" /> {item.location}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Scratch-Off Wish Card */}
        <section className="mx-auto max-w-3xl px-4 py-12">
          <ScratchOffWishCard
            coupleTitle={data.title}
            accentColor={primary}
            primaryColor={secondary}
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
