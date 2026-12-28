"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, Clock, MapPin, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import type { TemplateComponentProps } from "@/types/invitation";
import { ThemeWrapper } from "./shared/ThemeWrapper";
import {
  PeonyCluster,
  BotanicalSprig,
  FloatingPetals,
  WaxSeal,
} from "./shared/Ornaments";
import { FlipCountdown } from "./shared/FlipCountdown";
import { ScratchOffWishCard } from "./shared/ScratchOffWishCard";

export function SageLavenderPrismTemplate({
  data,
  isPreview = false,
  onWishSubmit,
}: TemplateComponentProps) {
  const prefersReduced = useReducedMotion();
  const [cardOpen, setCardOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activePage, setActivePage] = useState<"overview" | "story" | "wishes">("overview");

  const primary = data.theme.primary || "#CFE1B9";
  const secondary = data.theme.secondary || "#4F6F52";
  const accent = data.theme.accent || "#8E7AB5";
  const cardBg = data.theme.cardBg || "#F7FAF2";

  const slides = [
    ...(data.coupleImages.length > 0
      ? data.coupleImages.map((img, i) => ({
          title: i === 0 ? data.title : data.venue,
          subtitle: i === 0 ? `${data.date} • ${data.time}` : data.address,
          image: img,
        }))
      : []),
    {
      title: "Celebrate With Us",
      subtitle: data.wording,
      image: "",
    },
  ];

  const currentSlide = slides[activeSlide % slides.length];

  return (
    <ThemeWrapper theme={data.theme} isPreview={isPreview}>
      <FloatingPetals active={cardOpen} color="#C4B5FD" />
      <div
        className="relative min-h-screen w-full overflow-hidden"
        style={{
          background: `linear-gradient(160deg, ${cardBg} 0%, #EDE9FE 48%, ${primary}66 100%)`,
          color: "#2D3A2F",
        }}
      >
        {!cardOpen ? (
          <section className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-4 py-12 text-center">
            <div
              className="relative w-full overflow-hidden rounded-[2rem] border-2 bg-white/85 p-10 shadow-2xl backdrop-blur-md"
              style={{ borderColor: `${accent}55` }}
            >
              <PeonyCluster
                petalColor="#DDD6FE"
                innerColor={accent}
                leafColor={secondary}
                className="absolute -top-8 -left-8 h-32 w-32 opacity-80"
              />
              <PeonyCluster
                petalColor={primary}
                innerColor={secondary}
                leafColor={secondary}
                className="absolute -right-8 -bottom-8 h-32 w-32 opacity-80"
              />
              <BotanicalSprig color={secondary} className="mx-auto" />
              <p
                className="mt-3 text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: accent }}
              >
                {data.hosts}
              </p>
              <div className="mt-6 flex justify-center">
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
                    highlight="#EDE9FE"
                    textColor="#FFFFFF"
                  />
                </motion.button>
              </div>
              <p className="mt-4 text-xs font-medium text-slate-600">
                Tap the botanical seal to open your invitation
              </p>
            </div>
          </section>
        ) : (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
        {/* Pastel Header & 3D Rotating Deck */}
        <section className="mx-auto max-w-4xl px-4 py-12 text-center">
          <div className="mb-4">
            <button
              type="button"
              onClick={() => setCardOpen(false)}
              className="text-xs font-medium underline opacity-75 hover:opacity-100"
              style={{ color: secondary }}
            >
              Close Card
            </button>
          </div>
          <div
            className="mx-auto inline-flex items-center gap-2 rounded-full border bg-white/75 px-4 py-1.5 text-xs font-semibold shadow-sm backdrop-blur-md"
            style={{ borderColor: `${accent}55`, color: accent }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {data.hosts}
          </div>

          <h1
            className="mt-5 font-serif text-4xl font-bold sm:text-5xl"
            style={{ color: secondary }}
          >
            {data.title}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-700">
            {data.wording}
          </p>

          {/* Interactive 3-Page Conservatory Booklet Tabs */}
          <div className="mx-auto mt-7 inline-flex flex-wrap justify-center gap-2 rounded-full border border-white/80 bg-white/75 p-1.5 shadow-md backdrop-blur-md">
            {[
              { id: "overview" as const, label: "Overview & Gallery" },
              { id: "story" as const, label: "Story & Schedule" },
              { id: "wishes" as const, label: "Countdown & Wishes" },
            ].map((tab) => {
              const active = activePage === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActivePage(tab.id)}
                  className="rounded-full px-4 py-1.5 text-xs font-bold transition"
                  style={{
                    backgroundColor: active ? secondary : "transparent",
                    color: active ? "#FFFFFF" : secondary,
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activePage === "overview" && (
            <motion.div
              key="overview"
              initial={prefersReduced ? false : { opacity: 0, rotateX: -6 }}
              animate={{ opacity: 1, rotateX: 0 }}
              transition={{ duration: 0.35 }}
            >
              {/* 3D Perspective Carousel Card */}
              <div className="mx-auto mt-8 max-w-lg" style={{ perspective: "1200px" }}>
                <motion.div
                  key={activeSlide}
                  initial={prefersReduced ? false : { rotateY: -12, opacity: 0.7, scale: 0.96 }}
                  animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45 }}
                  className="overflow-hidden rounded-[2rem] border-2 bg-white/90 p-4 shadow-2xl backdrop-blur-md"
                  style={{ borderColor: `${accent}55` }}
                >
                  {currentSlide.image ? (
                    <img
                      src={currentSlide.image}
                      alt={currentSlide.title}
                      className="h-72 w-full rounded-[1.5rem] object-cover"
                    />
                  ) : (
                    <div
                      className="flex h-72 flex-col items-center justify-center rounded-[1.5rem] p-6"
                      style={{ backgroundColor: `${primary}55` }}
                    >
                      <span
                        className="font-serif text-3xl font-bold"
                        style={{ color: secondary }}
                      >
                        {data.monogram}
                      </span>
                    </div>
                  )}
                  <div className="mt-4 flex items-center justify-between px-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
                      }
                      aria-label="Previous slide"
                      className="rounded-full border border-slate-200 p-2 hover:bg-slate-100"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <div>
                      <p className="font-serif text-lg font-bold" style={{ color: secondary }}>
                        {currentSlide.title}
                      </p>
                      <p className="text-xs text-slate-500">{currentSlide.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                      aria-label="Next slide"
                      className="rounded-full border border-slate-200 p-2 hover:bg-slate-100"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              </div>

              <div className="mx-auto mt-8 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
                {[
                  { icon: Calendar, label: "When", value: `${data.date} • ${data.day}` },
                  { icon: Clock, label: "Time", value: data.time },
                  { icon: MapPin, label: "Where", value: `${data.venue}, ${data.address}` },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-3xl border bg-white/80 p-5 shadow-md backdrop-blur-md"
                      style={{ borderColor: `${accent}44` }}
                    >
                      <Icon className="mb-2 h-5 w-5" style={{ color: accent }} />
                      <p className="text-[11px] font-bold uppercase opacity-60">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold" style={{ color: secondary }}>
                        {item.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activePage === "story" && (
            <motion.div
              key="story"
              initial={prefersReduced ? false : { opacity: 0, rotateX: -6 }}
              animate={{ opacity: 1, rotateX: 0 }}
              transition={{ duration: 0.35 }}
              className="mx-auto mt-8 max-w-3xl space-y-6 text-left"
            >
              <div
                className="rounded-3xl border bg-white/85 p-7 shadow-lg"
                style={{ borderColor: `${accent}44` }}
              >
                <h2 className="font-serif text-2xl font-bold" style={{ color: secondary }}>
                  Celebration Note
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {data.story}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {data.schedule.map((stage) => (
                  <div
                    key={stage.id}
                    className="rounded-2xl border bg-white/85 p-4 shadow-sm"
                    style={{ borderColor: `${primary}` }}
                  >
                    <p className="text-xs font-bold" style={{ color: accent }}>
                      {stage.time}
                    </p>
                    <h3 className="mt-1 font-serif text-base font-bold" style={{ color: secondary }}>
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">{stage.location}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activePage === "wishes" && (
            <motion.div
              key="wishes"
              initial={prefersReduced ? false : { opacity: 0, rotateX: -6 }}
              animate={{ opacity: 1, rotateX: 0 }}
              transition={{ duration: 0.35 }}
              className="mx-auto mt-8 max-w-3xl space-y-8"
            >
              <FlipCountdown
                targetDate={data.start}
                accentColor={accent}
                surfaceColor="#FFFFFF"
                textColor={secondary}
              />
              <ScratchOffWishCard
                coupleTitle={data.title}
                accentColor={primary}
                primaryColor={secondary}
                onSubmitWish={onWishSubmit}
                isPreview={isPreview}
              />
            </motion.div>
          )}
        </section>
          </motion.div>
        )}
      </div>
    </ThemeWrapper>
  );
}
