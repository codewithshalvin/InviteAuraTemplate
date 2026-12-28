"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, Send, Sparkles, CheckCircle2 } from "lucide-react";

interface ScratchOffWishCardProps {
  coupleTitle: string;
  accentColor?: string;
  primaryColor?: string;
  onSubmitWish?: (guestName: string, message: string) => Promise<void>;
  isPreview?: boolean;
}

export function ScratchOffWishCard({
  coupleTitle,
  accentColor = "#D4AF37",
  primaryColor = "#064E3B",
  onSubmitWish,
  isPreview = false,
}: ScratchOffWishCardProps) {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [scratchPct, setScratchPct] = useState(0);
  const [isDrawing, setIsDrawing] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = (canvas.width = canvas.offsetWidth * 2);
    const height = (canvas.height = canvas.offsetHeight * 2);

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, accentColor);
    grad.addColorStop(0.5, "#FDE68A");
    grad.addColorStop(1, accentColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(15, 23, 42, 0.14)";
    for (let i = 0; i < 45; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * width,
        Math.random() * height,
        Math.random() * 6 + 2,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    ctx.fillStyle = primaryColor;
    ctx.font = "bold 28px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✦ SCRATCH TO UNLOCK WISH CARD ✦", width / 2, height / 2);
  }, [accentColor, primaryColor, revealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 42, 0, Math.PI * 2);
    ctx.fill();

    // Sample pixel alpha to detect scratch progress
    const sample = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    const step = 32;
    for (let i = 3; i < sample.length; i += 4 * step) {
      if (sample[i] < 128) transparent++;
    }
    const total = sample.length / (4 * step);
    const pct = Math.min(100, Math.round((transparent / total) * 100));
    setScratchPct(pct);
    if (pct >= 38) {
      setRevealed(true);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !message.trim()) {
      setError("Please enter your name and a blessing.");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      if (onSubmitWish) {
        await onSubmitWish(guestName.trim(), message.trim());
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send wish.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5 }}
      className="relative mx-auto w-full max-w-lg overflow-hidden rounded-2xl border p-6 shadow-2xl backdrop-blur-md"
      style={{
        borderColor: `${accentColor}66`,
        background: `linear-gradient(145deg, ${primaryColor}ee, rgba(15, 23, 42, 0.92))`,
      }}
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5" style={{ color: accentColor }} />
          <h3 className="font-serif text-lg font-semibold text-amber-50 sm:text-xl">
            Magical Scratch-Off Wish Card
          </h3>
        </div>
        {!revealed && (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="rounded-full border px-3 py-1 text-xs font-medium text-amber-100 transition hover:bg-white/10"
            style={{ borderColor: `${accentColor}55` }}
          >
            Tap to Reveal
          </button>
        )}
      </div>

      <div className="relative min-h-[210px] rounded-xl border border-white/10 bg-black/25 p-5">
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-6 text-center">
            <CheckCircle2 className="mb-3 h-10 w-10 text-emerald-400" />
            <p className="font-serif text-lg font-semibold text-amber-50">
              Blessing Delivered!
            </p>
            <p className="mt-1 text-sm text-amber-100/80">
              Thank you, {guestName}. Your wish for {coupleTitle} has been sealed.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setGuestName("");
                setMessage("");
              }}
              className="mt-4 text-xs underline opacity-80 hover:opacity-100"
              style={{ color: accentColor }}
            >
              Send another wish
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <p className="text-xs text-amber-100/80">
              Leave a heartfelt blessing for{" "}
              <span className="font-semibold text-amber-200">{coupleTitle}</span>
              {isPreview ? " (Demo mode in preview)" : ""}.
            </p>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Your Name"
              className="w-full rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-amber-300 focus:outline-none"
            />
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your wishes & blessings..."
              className="w-full rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-amber-300 focus:outline-none"
            />
            {error && <p className="text-xs text-rose-300">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg transition hover:brightness-110 disabled:opacity-60"
              style={{ backgroundColor: accentColor }}
            >
              <Heart className="h-4 w-4" />
              {submitting ? "Sealing Wish..." : "Send Magical Wish"}
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        )}

        {!revealed && (
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              setIsDrawing(true);
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (isDrawing) scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => setIsDrawing(false)}
            onPointerLeave={() => setIsDrawing(false)}
            className="absolute inset-0 h-full w-full cursor-grab touch-none rounded-xl active:cursor-grabbing"
            aria-label="Scratch off gold foil to reveal wish form"
          />
        )}
      </div>

      {!revealed && scratchPct > 0 && (
        <p className="mt-2 text-center text-xs text-amber-200/75">
          Scratched {scratchPct}% — keep going!
        </p>
      )}
    </motion.div>
  );
}
