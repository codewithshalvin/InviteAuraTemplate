"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import type { TemplateCategory, TemplateId, TemplateMetadata } from "@/types/invitation";
import { TEMPLATE_LIST } from "@/lib/templates-data";
import { TEMPLATES } from "@/components/templates/registry";

const CATEGORIES: TemplateCategory[] = [
  "All",
  "Engagement",
  "Wedding",
  "Reception",
  "Birthday",
  "Save the Date",
];

function RealisticCardModel({ tpl }: { tpl: TemplateMetadata }) {
  const { primary, secondary, accent, cardBg } = tpl.defaultData.theme;
  const photo = tpl.defaultData.coupleImages[0];

  if (tpl.id === "emerald-gatefold") {
    return (
      <div
        className="relative flex h-64 w-full items-center justify-center overflow-hidden p-5"
        style={{ background: `radial-gradient(circle, ${primary}, ${secondary})` }}
      >
        <div
          className="relative flex h-44 w-72 overflow-hidden rounded-2xl border shadow-2xl transition-transform duration-500 group-hover:scale-105"
          style={{ borderColor: accent }}
        >
          <div
            className="h-full w-1/2 border-r"
            style={{
              borderColor: `${accent}88`,
              background: `linear-gradient(135deg, ${primary}, ${secondary})`,
            }}
          />
          <div
            className="h-full w-1/2 border-l"
            style={{
              borderColor: `${accent}88`,
              background: `linear-gradient(225deg, ${primary}, ${secondary})`,
            }}
          />
          <div
            className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2"
            style={{ background: `linear-gradient(90deg, ${accent}, #FDE68A, ${accent})` }}
          />
          <div
            className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 font-serif text-sm font-black shadow-xl"
            style={{
              background: `radial-gradient(circle at 30% 30%, #FDE68A, ${accent})`,
              borderColor: "#FEF3C7",
              color: secondary,
            }}
          >
            {tpl.defaultData.monogram}
          </div>
        </div>
      </div>
    );
  }

  if (tpl.id === "royal-cobalt-arch") {
    return (
      <div
        className="relative flex h-64 w-full items-center justify-center overflow-hidden p-5"
        style={{ background: `radial-gradient(circle, ${primary}, ${secondary})` }}
      >
        <div
          className="relative flex h-48 w-64 flex-col items-center justify-center overflow-hidden rounded-t-[120px] rounded-b-2xl border-2 p-4 text-center shadow-2xl transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-105"
          style={{ borderColor: accent, background: `linear-gradient(180deg, ${primary}, ${secondary})` }}
        >
          {photo && (
            <img
              src={photo}
              alt={tpl.name}
              className="mb-2 h-20 w-24 rounded-t-[60px] rounded-b-lg border object-cover"
              style={{ borderColor: accent }}
            />
          )}
          <p className="font-serif text-lg font-bold text-white">{tpl.defaultData.title}</p>
          <p className="text-[10px] tracking-widest uppercase" style={{ color: accent }}>
            {tpl.defaultData.date}
          </p>
        </div>
      </div>
    );
  }

  if (tpl.id === "ivory-floral-scroll") {
    return (
      <div
        className="relative flex h-64 w-full items-center justify-center overflow-hidden p-5"
        style={{ background: `linear-gradient(145deg, ${cardBg}, #FCE7F3)` }}
      >
        <div className="w-64 transition-transform duration-500 group-hover:scale-105">
          <div
            className="h-3.5 w-full rounded-full shadow-md"
            style={{ background: `linear-gradient(90deg, ${accent}, #FBCFE8, ${primary})` }}
          />
          <div className="mx-2 rounded-b-xl border-x border-b border-rose-200 bg-white/95 p-4 text-center shadow-xl">
            <p className="text-[10px] font-bold tracking-widest uppercase" style={{ color: accent }}>
              {tpl.category}
            </p>
            <p className="mt-1 font-serif text-xl font-bold" style={{ color: primary }}>
              {tpl.defaultData.title}
            </p>
            <p className="mt-1 text-[11px] text-rose-900/70">{tpl.defaultData.venue}</p>
          </div>
        </div>
      </div>
    );
  }

  if (tpl.id === "blush-peony-envelope") {
    return (
      <div
        className="relative flex h-64 w-full items-center justify-center overflow-hidden p-5"
        style={{ background: `linear-gradient(145deg, ${cardBg}, ${primary})` }}
      >
        <div
          className="relative w-68 rounded-2xl border-2 p-4 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105"
          style={{ borderColor: accent, backgroundColor: primary }}
        >
          <div
            className="absolute inset-x-0 top-0 h-12 rounded-b-[60px] border-b border-white/60 opacity-85"
            style={{ backgroundColor: accent }}
          />
          <div className="relative z-10 mt-4 rounded-xl bg-white/95 p-4 text-center shadow-md">
            <span
              className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold"
              style={{ backgroundColor: cardBg, color: secondary }}
            >
              Pastel Envelope
            </span>
            <p className="mt-1.5 font-serif text-xl font-bold" style={{ color: secondary }}>
              {tpl.defaultData.title}
            </p>
            <p className="text-[11px] text-rose-900/70">{tpl.defaultData.date}</p>
          </div>
        </div>
      </div>
    );
  }

  if (tpl.id === "sage-lavender-prism") {
    return (
      <div
        className="relative flex h-64 w-full items-center justify-center overflow-hidden p-5"
        style={{ background: `linear-gradient(145deg, ${cardBg}, #EDE9FE, ${primary})` }}
      >
        <div className="relative flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
          <div
            className="absolute -left-8 h-36 w-48 -rotate-6 rounded-2xl border bg-white/70 shadow-lg"
            style={{ borderColor: primary }}
          />
          <div
            className="relative z-10 w-56 rounded-2xl border-2 bg-white/95 p-3 text-center shadow-2xl"
            style={{ borderColor: accent }}
          >
            {photo && (
              <img
                src={photo}
                alt={tpl.name}
                className="h-24 w-full rounded-xl object-cover"
              />
            )}
            <p className="mt-2 font-serif text-base font-bold" style={{ color: secondary }}>
              {tpl.defaultData.title}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // modern-midnight-minimal
  return (
    <div
      className="relative flex h-64 w-full items-center justify-center overflow-hidden p-5"
      style={{ background: `radial-gradient(circle at top right, ${primary}, ${secondary})` }}
    >
      <div className="grid w-72 grid-cols-3 gap-2 transition-transform duration-500 group-hover:scale-105">
        <div
          className="col-span-2 rounded-2xl border p-3.5 shadow-xl"
          style={{ borderColor: `${accent}55`, backgroundColor: cardBg }}
        >
          <span className="text-[10px] font-bold uppercase" style={{ color: accent }}>
            {tpl.defaultData.monogram}
          </span>
          <p className="mt-1 font-serif text-lg font-bold text-white">
            {tpl.defaultData.title}
          </p>
          <p className="mt-0.5 text-[10px] text-slate-400">{tpl.defaultData.date}</p>
        </div>
        <div
          className="overflow-hidden rounded-2xl border shadow-xl"
          style={{ borderColor: `${accent}55`, backgroundColor: cardBg }}
        >
          {photo && <img src={photo} alt={tpl.name} className="h-full w-full object-cover" />}
        </div>
      </div>
    </div>
  );
}

export function MarketplaceClient({
  templates = TEMPLATE_LIST,
}: {
  templates?: TemplateMetadata[];
}) {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory>("All");
  const [previewTemplateId, setPreviewTemplateId] = useState<TemplateId | null>(null);

  const filteredTemplates = useMemo(() => {
    if (selectedCategory === "All") return templates;
    return templates.filter((tpl) => tpl.category === selectedCategory);
  }, [selectedCategory, templates]);

  const activePreviewEntry = previewTemplateId ? TEMPLATES[previewTemplateId] : null;

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#0f2942] uppercase">
            Digital Invitation Studio
          </p>
          <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-[#0f2942] sm:text-6xl">
            Bespoke 3D Invitations That Unfold Like Magic
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Customize filigree gatefold doors, palatial archways, pastel pocket envelopes, and
            3D photo carousels with your own story, photos, and color palette. Publish instantly
            to a live web app link, downloadable ZIP bundle, and vertical video.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#templates"
              className="inline-flex items-center rounded-lg bg-[#0f2942] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#163a5c]"
            >
              Explore Templates
            </a>
            <Link
              href="/dashboard"
              className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0f2942] transition hover:bg-slate-50"
            >
              Open Dashboard
            </Link>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 text-left sm:grid-cols-4">
            {[
              { title: "6 Unique 3D Models", sub: "Royal, Minimal & Pastel" },
              { title: "Curated Palettes", sub: "8 luxury theme presets" },
              { title: "Offline .ZIP", sub: "Self-contained web bundle" },
              { title: "1080×1920 MP4", sub: "WhatsApp & Reels ready" },
            ].map((feat) => (
              <div
                key={feat.title}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <p className="text-xs font-bold text-[#0f2942]">{feat.title}</p>
                <p className="mt-0.5 text-[11px] text-slate-600">{feat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Template Marketplace */}
      <section id="templates" className="mx-auto max-w-7xl bg-white px-4 py-14 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-3xl font-bold text-[#0f2942]">
              Invitation Collection
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Each template features a distinct 3D opening model, curated color presets,
              and an interactive Wish Card.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#0f2942] text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-[#0f2942]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((tpl) => (
            <motion.article
              key={tpl.id}
              whileHover={prefersReduced ? undefined : { y: -4 }}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="relative">
                <RealisticCardModel tpl={tpl} />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-[#0f2942] shadow-sm">
                    {tpl.category}
                  </span>
                </div>
                <span className="absolute top-3 right-3 rounded-md bg-[#0f2942] px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                  {tpl.price === 0 ? "FREE" : `₹${tpl.price}`}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#0f2942]">{tpl.name}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {tpl.description}
                  </p>
                </div>

                <div className="mt-5 flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPreviewTemplateId(tpl.id)}
                    className="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-[#0f2942] transition hover:bg-slate-50"
                  >
                    Preview
                  </button>
                  <Link
                    href={`/customize/${tpl.id}`}
                    className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#0f2942] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#163a5c]"
                  >
                    Customize
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Live 3D Interactive Preview Modal */}
      {activePreviewEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Live 3D Preview of ${activePreviewEntry.meta.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"
        >
          <div className="relative flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3.5">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#0f2942]">
                  {activePreviewEntry.meta.name}
                </h3>
                <p className="text-xs text-slate-500">
                  Interactive Preview — open the card to view all invitation details
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Link
                  href={`/customize/${activePreviewEntry.meta.id}`}
                  className="rounded-lg bg-[#0f2942] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#163a5c]"
                >
                  Customize Template
                </Link>
                <button
                  type="button"
                  onClick={() => setPreviewTemplateId(null)}
                  aria-label="Close preview modal"
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              <activePreviewEntry.Component
                data={activePreviewEntry.meta.defaultData}
                isPreview={true}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
