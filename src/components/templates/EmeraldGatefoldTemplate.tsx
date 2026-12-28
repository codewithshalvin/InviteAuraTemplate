"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  RotateCw,
  ChevronDown,
  Phone,
} from "lucide-react";
import type { TemplateComponentProps } from "@/types/invitation";
import { ThemeWrapper } from "./shared/ThemeWrapper";
import { FlipCountdown } from "./shared/FlipCountdown";
import { ScratchOffWishCard } from "./shared/ScratchOffWishCard";
import {
  FiligreeCorner,
  VelvetCurtains,
  PeonyCluster,
  FloralGarland,
  FloatingPetals,
  WaxSeal,
} from "./shared/Ornaments";

export function EmeraldGatefoldTemplate({
  data,
  isPreview = false,
  onWishSubmit,
}: TemplateComponentProps) {
  const prefersReduced = useReducedMotion();
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [cardFlipped, setCardFlipped] = useState(false);

  const primary = data.theme.primary || "#064E3B";
  const secondary = data.theme.secondary || "#022C22";
  const accent = data.theme.accent || "#D4AF37";
  const cardBg = data.theme.cardBg || "#ECFDF5";

  return (
    <ThemeWrapper theme={data.theme} isPreview={isPreview}>
      <FloatingPetals active={doorsOpen} color="#FDE68A" />
      <div
        className="relative min-h-screen w-full overflow-hidden text-amber-50"
        style={{
          background: `radial-gradient(circle at top, ${primary}, ${secondary} 65%, #011812 100%)`,
        }}
      >
        {/* 3D Gatefold Doors Hero with Velvet Curtains */}
        <section
          className={`relative mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-12 ${
            doorsOpen ? "min-h-[540px] sm:min-h-[620px]" : "min-h-screen"
          }`}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border shadow-2xl"
            style={{
              perspective: "1600px",
              borderColor: `${accent}66`,
              backgroundColor: secondary,
              minHeight: "480px",
              boxShadow: "0 30px 70px -15px rgba(0,0,0,0.75)",
            }}
          >
            {/* Draped Velvet Curtains */}
            <VelvetCurtains
              open={doorsOpen}
              primaryColor={primary}
              darkColor={secondary}
              goldColor={accent}
            />

            {/* Floral Garland at Top of Stage */}
            <div className="pointer-events-none absolute inset-x-0 top-6 z-10 px-6 opacity-90">
              <FloralGarland
                flowerColor={accent}
                secondaryFlower="#FEF3C7"
                leafColor="#10B981"
              />
            </div>

            {/* Inner Revealed Invitation */}
            <div className="relative z-10 flex min-h-[480px] flex-col items-center justify-center p-6 pt-16 text-center sm:p-10 sm:pt-18">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="w-full"
                style={{ perspective: "1200px" }}
              >
                <p
                  className="text-xs font-semibold tracking-[0.35em] uppercase"
                  style={{ color: accent }}
                >
                  {data.hosts}
                </p>

                {/* 3D Flippable Hero Card */}
                <div
                  onClick={() => setCardFlipped((prev) => !prev)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setCardFlipped((prev) => !prev);
                    }
                  }}
                  aria-label="Flip hero invitation card"
                  className="relative mx-auto mt-5 h-72 w-full max-w-md cursor-pointer"
                  style={{ perspective: "1200px" }}
                >
                  <motion.div
                    animate={{ rotateY: cardFlipped ? 180 : 0 }}
                    transition={
                      prefersReduced
                        ? { duration: 0.1 }
                        : { type: "spring", stiffness: 120, damping: 16 }
                    }
                    className="relative h-full w-full"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Front Face */}
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-2xl border p-6 shadow-xl"
                      style={{
                        backfaceVisibility: "hidden",
                        borderColor: `${accent}88`,
                        background: `linear-gradient(145deg, ${primary}dd, ${secondary}f2)`,
                      }}
                    >
                      <FiligreeCorner color={accent} className="absolute top-2 left-2" />
                      <FiligreeCorner color={accent} className="absolute top-2 right-2 rotate-90" />
                      <FiligreeCorner color={accent} className="absolute bottom-2 left-2 -rotate-90" />
                      <FiligreeCorner color={accent} className="absolute right-2 bottom-2 rotate-180" />
                      <div
                        className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border-2 font-serif text-xl font-bold shadow-inner"
                        style={{ borderColor: accent, color: accent }}
                      >
                        {data.monogram || "AA"}
                      </div>
                      <h1 className="font-serif text-3xl font-bold tracking-wide text-amber-50 sm:text-4xl">
                        {data.title}
                      </h1>
                      <p className="mt-3 max-w-xs text-xs leading-relaxed text-amber-100/85 sm:text-sm">
                        {data.wording}
                      </p>
                      <span
                        className="mt-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium"
                        style={{ borderColor: `${accent}66`, color: accent }}
                      >
                        <RotateCw className="h-3 w-3" /> Tap to flip card
                      </span>
                    </div>

                    {/* Back Face */}
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-2xl border p-5 shadow-xl"
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                        borderColor: `${accent}88`,
                        backgroundColor: cardBg,
                        color: secondary,
                      }}
                    >
                      {data.coupleImages[0] ? (
                        <img
                          src={data.coupleImages[0]}
                          alt={data.title}
                          className="mb-3 h-40 w-full rounded-xl object-cover shadow-md"
                        />
                      ) : null}
                      <p className="font-serif text-lg font-bold">{data.date}</p>
                      <p className="text-xs font-medium opacity-80">
                        {data.venue} • {data.time}
                      </p>
                      <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold opacity-70">
                        <RotateCw className="h-3 w-3" /> Tap to flip back
                      </span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Left & Right 3D Gatefold Doors (stay mounted so 3D swing animates smoothly) */}
            <div
              className={`absolute inset-0 z-20 flex ${
                doorsOpen ? "pointer-events-none" : ""
              }`}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Left Door */}
              <motion.div
                initial={false}
                animate={{
                  rotateY: doorsOpen ? -125 : 0,
                  opacity: doorsOpen ? 0 : 1,
                }}
                transition={{ duration: prefersReduced ? 0.15 : 1.05, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: "left center",
                  background: `linear-gradient(135deg, ${primary}, ${secondary})`,
                  borderRight: `2px solid ${accent}88`,
                  backfaceVisibility: "hidden",
                }}
                className="relative flex h-full w-1/2 flex-col items-end justify-center overflow-hidden p-4 shadow-2xl"
              >
                <PeonyCluster
                  petalColor={accent}
                  innerColor="#92400E"
                  leafColor="#10B981"
                  className="absolute -top-6 -left-6 h-28 w-28 opacity-75"
                />
                <FiligreeCorner color={accent} className="absolute bottom-3 left-3 -rotate-90" />
              </motion.div>

              {/* Right Door */}
              <motion.div
                initial={false}
                animate={{
                  rotateY: doorsOpen ? 125 : 0,
                  opacity: doorsOpen ? 0 : 1,
                }}
                transition={{ duration: prefersReduced ? 0.15 : 1.05, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: "right center",
                  background: `linear-gradient(225deg, ${primary}, ${secondary})`,
                  borderLeft: `2px solid ${accent}88`,
                  backfaceVisibility: "hidden",
                }}
                className="relative flex h-full w-1/2 flex-col items-start justify-center overflow-hidden p-4 shadow-2xl"
              >
                <PeonyCluster
                  petalColor={accent}
                  innerColor="#92400E"
                  leafColor="#10B981"
                  className="absolute -top-6 -right-6 h-28 w-28 opacity-75"
                />
                <FiligreeCorner color={accent} className="absolute right-3 bottom-3 rotate-180" />
              </motion.div>

              {/* Draggable Gold Satin Bow & Embossed Wax Seal */}
              {!doorsOpen && (
                <motion.div
                  drag={prefersReduced ? false : "y"}
                  dragConstraints={{ top: -80, bottom: 80 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.y) > 28 || Math.abs(info.offset.x) > 28) {
                      setDoorsOpen(true);
                    }
                  }}
                  onClick={() => setDoorsOpen(true)}
                  className="pointer-events-auto absolute inset-0 z-30 flex cursor-pointer flex-col items-center justify-center"
                >
                  {/* Gold Satin Ribbon Band */}
                  <div
                    className="h-3.5 w-full opacity-95 shadow-lg"
                    style={{
                      background: `linear-gradient(90deg, ${accent}88, #FEF3C7, ${accent})`,
                    }}
                  />
                  {/* Realistic Wax Seal */}
                  <motion.button
                    type="button"
                    whileHover={prefersReduced ? undefined : { scale: 1.07 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                    className="-mt-11"
                    aria-label="Tap seal to open invitation"
                  >
                    <WaxSeal
                      monogram={data.monogram || "AA"}
                      color={accent}
                      highlight="#FEF3C7"
                      textColor={secondary}
                    />
                  </motion.button>
                  <span
                    className="mt-4 rounded-full bg-black/55 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase backdrop-blur-sm"
                    style={{ color: accent }}
                  >
                    Drag Ribbon or Tap Seal to Open
                  </span>
                </motion.div>
              )}
            </div>
          </div>

          {doorsOpen && (
            <>
              <button
                type="button"
                onClick={() => setDoorsOpen(false)}
                className="mt-4 text-xs font-medium underline opacity-75 hover:opacity-100"
                style={{ color: accent }}
              >
                Close Gatefold Doors
              </button>
              <div className="mt-6 flex items-center gap-1.5 text-xs opacity-70">
                <ChevronDown className="h-4 w-4 animate-bounce" />
                Scroll for celebration details
              </div>
            </>
          )}
        </section>

        {doorsOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* 2-Column Split: Couple Story & Photos (Left) + Details & Countdown (Right) */}
            <section className="mx-auto max-w-5xl px-4 py-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                {/* Left Column: Story & Photo Mosaic */}
                <div
                  className="rounded-3xl border p-6 sm:p-8 lg:col-span-7"
                  style={{
                    borderColor: `${accent}44`,
                    backgroundColor: `${secondary}cc`,
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5" style={{ color: accent }} />
                    <h2 className="font-serif text-2xl font-bold text-amber-50">
                      Our Story
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-amber-100/85 sm:text-base">
                    {data.story}
                  </p>
                  {data.coupleImages.length > 0 && (
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {data.coupleImages.map((src, idx) => (
                        <motion.div
                          key={`${src}-${idx}`}
                          whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                          className="overflow-hidden rounded-2xl border"
                          style={{ borderColor: `${accent}44` }}
                        >
                          <img
                            src={src}
                            alt={`${data.title} moment ${idx + 1}`}
                            className="h-52 w-full object-cover"
                          />
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Column: Stacked Event Details & Countdown */}
                <div className="space-y-4 lg:col-span-5">
                  {[
                    {
                      icon: Calendar,
                      label: "Date & Day",
                      title: data.date,
                      sub: data.day,
                    },
                    {
                      icon: Clock,
                      label: "Celebration Time",
                      title: data.time,
                      sub: "Doors open 30 mins prior",
                    },
                    {
                      icon: MapPin,
                      label: "Royal Venue",
                      title: data.venue,
                      sub: data.address,
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-start gap-4 rounded-2xl border p-4 shadow-lg"
                        style={{
                          borderColor: `${accent}44`,
                          background: `linear-gradient(145deg, ${primary}cc, ${secondary}ee)`,
                        }}
                      >
                        <div
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                          style={{ backgroundColor: `${accent}22`, color: accent }}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p
                            className="text-[11px] font-semibold tracking-[0.2em] uppercase"
                            style={{ color: accent }}
                          >
                            {item.label}
                          </p>
                          <h3 className="mt-0.5 font-serif text-base font-bold text-amber-50">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-amber-100/75">
                            {item.sub}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                  <div className="pt-2 text-center">
                    <FlipCountdown
                      targetDate={data.start}
                      accentColor={accent}
                      surfaceColor={primary}
                      textColor="#FEF3C7"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Alternating Vertical Spine Timeline */}
            {data.schedule.length > 0 && (
              <section className="mx-auto max-w-4xl px-4 py-10">
                <h2 className="mb-8 text-center font-serif text-2xl font-bold text-amber-50 sm:text-3xl">
                  Ceremony Timeline
                </h2>
                <div className="relative space-y-6 before:absolute before:top-0 before:bottom-0 before:left-4 before:w-0.5 before:bg-amber-400/30 md:before:left-1/2">
                  {data.schedule.map((stage, idx) => {
                    const isLeft = idx % 2 === 0;
                    return (
                      <motion.div
                        key={stage.id}
                        initial={prefersReduced ? false : { opacity: 0, x: isLeft ? -16 : 16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.45 }}
                        className={`relative pl-10 md:w-1/2 md:pl-0 ${
                          isLeft ? "md:pr-8 md:text-right" : "md:ml-auto md:pl-8"
                        }`}
                      >
                        <div
                          className="rounded-2xl border p-5 shadow-lg"
                          style={{
                            borderColor: `${accent}44`,
                            background: `linear-gradient(120deg, ${primary}aa, ${secondary}dd)`,
                          }}
                        >
                          <span
                            className="text-xs font-bold tracking-widest uppercase"
                            style={{ color: accent }}
                          >
                            {stage.time}
                          </span>
                          <h3 className="mt-1 font-serif text-lg font-semibold text-amber-50">
                            {stage.title}
                          </h3>
                          {stage.description && (
                            <p className="mt-1 text-xs text-amber-100/75">
                              {stage.description}
                            </p>
                          )}
                          <p
                            className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${
                              isLeft ? "md:justify-end" : ""
                            }`}
                            style={{ color: accent }}
                          >
                            <MapPin className="h-3.5 w-3.5" />
                            {stage.location}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </section>
            )}

        {/* Scratch-Off Magical Wish Card */}
        <section className="mx-auto max-w-3xl px-4 py-12">
          <ScratchOffWishCard
            coupleTitle={data.title}
            accentColor={accent}
            primaryColor={primary}
            onSubmitWish={onWishSubmit}
            isPreview={isPreview}
          />
          {data.rsvpContact && (
            <p className="mt-6 flex items-center justify-center gap-2 text-xs text-amber-100/75">
              <Phone className="h-3.5 w-3.5" style={{ color: accent }} />
              RSVP Concierge: {data.rsvpContact}
            </p>
          )}
        </section>
          </motion.div>
        )}
      </div>
    </ThemeWrapper>
  );
}
