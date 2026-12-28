"use client";

import React, { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function FiligreeCorner({
  color = "#D4AF37",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={`pointer-events-none h-16 w-16 opacity-85 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M6 94C6 46 20 20 56 10C72 6 84 6 94 6"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M14 86C14 48 26 28 56 18C68 14 78 14 86 14"
        stroke={color}
        strokeWidth="0.9"
        strokeOpacity="0.6"
      />
      {/* Organic vine leaves */}
      <path
        d="M20 42C12 36 14 24 24 26C28 27 27 36 20 42Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1"
      />
      <path
        d="M42 20C36 12 24 14 26 24C27 28 36 27 42 20Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1"
      />
      <path
        d="M16 16C26 16 30 24 23 30C16 36 10 26 16 16Z"
        fill={color}
        fillOpacity="0.3"
        stroke={color}
        strokeWidth="1.1"
      />
      <circle cx="12" cy="12" r="2.2" fill={color} />
    </svg>
  );
}

export function BotanicalSprig({
  color = "#C08497",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 160 48"
      fill="none"
      className={`pointer-events-none h-10 w-36 opacity-90 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M8 24C38 24 56 14 80 24C104 34 122 24 152 24"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M44 19C39 10 49 6 54 15C56 19 48 22 44 19Z"
        fill={color}
        fillOpacity="0.25"
        stroke={color}
        strokeWidth="1"
      />
      <path
        d="M104 29C109 38 119 34 114 25C112 21 104 24 104 29Z"
        fill={color}
        fillOpacity="0.25"
        stroke={color}
        strokeWidth="1"
      />
      {/* Center blossom */}
      <circle cx="80" cy="24" r="5" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1" />
      <circle cx="80" cy="18" r="3" fill={color} fillOpacity="0.22" />
      <circle cx="80" cy="30" r="3" fill={color} fillOpacity="0.22" />
      <circle cx="74" cy="24" r="3" fill={color} fillOpacity="0.22" />
      <circle cx="86" cy="24" r="3" fill={color} fillOpacity="0.22" />
      <circle cx="80" cy="24" r="2" fill={color} />
    </svg>
  );
}

/**
 * Realistic layered multi-petal floral cluster with leaves and subtle sway.
 */
export function PeonyCluster({
  petalColor = "#F4A4B8",
  innerColor = "#9D5C63",
  leafColor = "#5F7A61",
  className = "",
}: {
  petalColor?: string;
  innerColor?: string;
  leafColor?: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const prefersReduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      animate={
        prefersReduced
          ? undefined
          : { rotate: [-1.5, 1.5, -1.5], scale: [1, 1.02, 1] }
      }
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      <defs>
        <radialGradient id={`petal-${uid}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.7" />
          <stop offset="55%" stopColor={petalColor} stopOpacity="0.95" />
          <stop offset="100%" stopColor={innerColor} stopOpacity="0.85" />
        </radialGradient>
        <linearGradient id={`leaf-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={leafColor} stopOpacity="0.9" />
          <stop offset="100%" stopColor={leafColor} stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* Foliage leaves */}
      <path
        d="M26 88C10 74 12 52 34 50C44 49 48 72 26 88Z"
        fill={`url(#leaf-${uid})`}
      />
      <path
        d="M112 90C128 76 126 54 104 52C94 51 90 74 112 90Z"
        fill={`url(#leaf-${uid})`}
      />
      <path
        d="M68 118C52 130 34 118 42 98C47 86 64 96 68 118Z"
        fill={`url(#leaf-${uid})`}
      />

      {/* Outer petals */}
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={`outer-${angle}`}
          cx="70"
          cy="44"
          rx="20"
          ry="26"
          fill={`url(#petal-${uid})`}
          transform={`rotate(${angle} 70 70)`}
          opacity="0.92"
        />
      ))}

      {/* Middle petals */}
      {[30, 90, 150, 210, 270, 330].map((angle) => (
        <ellipse
          key={`mid-${angle}`}
          cx="70"
          cy="52"
          rx="14"
          ry="18"
          fill={`url(#petal-${uid})`}
          transform={`rotate(${angle} 70 70)`}
          opacity="0.95"
        />
      ))}

      {/* Inner bud & golden stamen */}
      <circle cx="70" cy="70" r="14" fill={innerColor} fillOpacity="0.45" />
      <circle cx="70" cy="70" r="7" fill="#FDE68A" fillOpacity="0.9" />
      <circle cx="66" cy="67" r="1.5" fill="#92400E" />
      <circle cx="73" cy="68" r="1.5" fill="#92400E" />
      <circle cx="70" cy="73" r="1.5" fill="#92400E" />
    </motion.svg>
  );
}

/**
 * Hanging floral & leaf garland (toran) for arches, scrolls, and canopies.
 */
export function FloralGarland({
  flowerColor = "#F59E0B",
  secondaryFlower = "#FEF3C7",
  leafColor = "#15803D",
  className = "",
}: {
  flowerColor?: string;
  secondaryFlower?: string;
  leafColor?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 420 90"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none w-full select-none ${className}`}
    >
      {/* Draped vine */}
      <path
        d="M10 12C90 62 150 68 210 68C270 68 330 62 410 12"
        stroke={leafColor}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.8"
      />
      {/* Leaves along vine */}
      {[45, 95, 145, 210, 275, 325, 375].map((x, idx) => {
        const y = idx === 3 ? 68 : idx === 2 || idx === 4 ? 62 : idx === 1 || idx === 5 ? 48 : 28;
        return (
          <g key={x} transform={`translate(${x}, ${y})`}>
            <ellipse cx="-8" cy="4" rx="7" ry="3.5" fill={leafColor} opacity="0.75" transform="rotate(-25)" />
            <ellipse cx="8" cy="4" rx="7" ry="3.5" fill={leafColor} opacity="0.75" transform="rotate(25)" />
            <circle cx="0" cy="0" r="8" fill={idx % 2 === 0 ? flowerColor : secondaryFlower} opacity="0.95" />
            <circle cx="0" cy="0" r="3.5" fill={idx % 2 === 0 ? secondaryFlower : flowerColor} />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Realistic draped velvet curtains that part smoothly in 3D when `open` is true.
 */
export function VelvetCurtains({
  open,
  primaryColor = "#064E3B",
  darkColor = "#022C22",
  goldColor = "#D4AF37",
}: {
  open: boolean;
  primaryColor?: string;
  darkColor?: string;
  goldColor?: string;
}) {
  const prefersReduced = useReducedMotion();

  const pleatGradient = `repeating-linear-gradient(
    90deg,
    ${darkColor} 0px,
    ${primaryColor} 18px,
    ${darkColor} 34px,
    ${primaryColor} 52px,
    ${darkColor} 68px
  )`;

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {/* Top Valance Swag */}
      <div
        className="absolute inset-x-0 top-0 z-20 h-8 border-b shadow-lg"
        style={{
          background: `linear-gradient(180deg, ${darkColor}, ${primaryColor})`,
          borderColor: `${goldColor}66`,
        }}
      />

      {/* Left Velvet Curtain */}
      <motion.div
        initial={false}
        animate={{
          x: open ? "-72%" : "0%",
          scaleX: open ? 0.55 : 1,
        }}
        transition={{ duration: prefersReduced ? 0.15 : 1.05, ease: [0.22, 1, 0.36, 1] }}
        style={{
          transformOrigin: "left center",
          backgroundImage: pleatGradient,
          borderRight: `2px solid ${goldColor}77`,
          boxShadow: "inset -24px 0 40px rgba(0,0,0,0.45), 12px 0 32px rgba(0,0,0,0.4)",
        }}
        className="absolute inset-y-0 left-0 w-1/2"
      />

      {/* Right Velvet Curtain */}
      <motion.div
        initial={false}
        animate={{
          x: open ? "72%" : "0%",
          scaleX: open ? 0.55 : 1,
        }}
        transition={{ duration: prefersReduced ? 0.15 : 1.05, ease: [0.22, 1, 0.36, 1] }}
        style={{
          transformOrigin: "right center",
          backgroundImage: pleatGradient,
          borderLeft: `2px solid ${goldColor}77`,
          boxShadow: "inset 24px 0 40px rgba(0,0,0,0.45), -12px 0 32px rgba(0,0,0,0.4)",
        }}
        className="absolute inset-y-0 right-0 w-1/2"
      />
    </div>
  );
}

/**
 * Gentle drifting organic flower petals (not geometric circles/squares).
 */
const PETAL_SEEDS = [
  { left: "8%", delay: 0, duration: 9, size: 16, drift: 26 },
  { left: "22%", delay: 1.4, duration: 11, size: 14, drift: -22 },
  { left: "38%", delay: 0.7, duration: 10, size: 18, drift: 18 },
  { left: "55%", delay: 2.1, duration: 12, size: 15, drift: -28 },
  { left: "72%", delay: 0.4, duration: 9.5, size: 17, drift: 20 },
  { left: "88%", delay: 1.8, duration: 11.5, size: 14, drift: -18 },
];

export function FloatingPetals({
  active,
  color = "#F4A4B8",
}: {
  active: boolean;
  color?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (!active || prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {PETAL_SEEDS.map((p, idx) => (
        <motion.svg
          key={idx}
          viewBox="0 0 24 24"
          width={p.size}
          height={p.size}
          style={{ left: p.left, top: "-5%" }}
          className="absolute opacity-70"
          initial={{ y: -30, x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ["0vh", "105vh"],
            x: [0, p.drift, -p.drift * 0.6, p.drift * 0.4],
            rotate: [0, 140, 280, 360],
            opacity: [0, 0.75, 0.75, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <path
            d="M12 2C17 6 20 13 15 19C12 22 7 20 5 15C3 10 7 5 12 2Z"
            fill={color}
          />
        </motion.svg>
      ))}
    </div>
  );
}

/**
 * Tactile embossed 3D Wax Seal with organic irregular rim & monogram.
 */
export function WaxSeal({
  monogram,
  color = "#D4AF37",
  highlight = "#FDE68A",
  textColor = "#022C22",
}: {
  monogram: string;
  color?: string;
  highlight?: string;
  textColor?: string;
}) {
  return (
    <div
      className="relative flex h-20 w-20 items-center justify-center rounded-full shadow-2xl"
      style={{
        background: `radial-gradient(circle at 30% 28%, ${highlight}, ${color} 68%, #78350F 100%)`,
        boxShadow:
          "0 14px 28px rgba(0,0,0,0.45), inset 0 2px 4px rgba(255,255,255,0.55), inset 0 -4px 8px rgba(0,0,0,0.35)",
      }}
    >
      <div
        className="flex h-15 w-15 items-center justify-center rounded-full border-2 border-dashed"
        style={{ borderColor: `${highlight}aa` }}
      >
        <span
          className="font-serif text-lg font-black tracking-wider drop-shadow-sm"
          style={{ color: textColor }}
        >
          {monogram}
        </span>
      </div>
    </div>
  );
}

/**
 * Ornate multi-tiered Crystal & Gold Chandelier with warm ambient halo and gentle sway.
 */
export function CrystalChandelier({
  goldColor = "#F59E0B",
  className = "",
}: {
  goldColor?: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none relative flex flex-col items-center select-none ${className}`}
      animate={prefersReduced ? undefined : { rotate: [-0.8, 0.8, -0.8] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      style={{ transformOrigin: "top center" }}
    >
      {/* Warm Radial Ambient Glow */}
      <div
        className="pointer-events-none absolute top-6 h-36 w-52 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(254,243,199,0.42) 0%, rgba(245,158,11,0.16) 50%, transparent 75%)",
        }}
      />
      <svg viewBox="0 0 220 130" fill="none" className="relative h-28 w-48 drop-shadow-xl">
        <defs>
          <radialGradient id={`bulb-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor={goldColor} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`crystal-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#E0F2FE" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Hanging Chain & Crown */}
        <line x1="110" y1="0" x2="110" y2="26" stroke={goldColor} strokeWidth="2.4" />
        <circle cx="110" cy="26" r="5" fill={goldColor} />

        {/* Upper Curved Arms */}
        <path d="M110 30C80 30 58 46 46 60" stroke={goldColor} strokeWidth="2" />
        <path d="M110 30C140 30 162 46 174 60" stroke={goldColor} strokeWidth="2" />
        <path d="M110 34C88 40 76 54 72 68" stroke={goldColor} strokeWidth="1.6" />
        <path d="M110 34C132 40 144 54 148 68" stroke={goldColor} strokeWidth="1.6" />

        {/* Center Tier Ring */}
        <ellipse cx="110" cy="70" rx="58" ry="10" stroke={goldColor} strokeWidth="2" fill="none" />
        <path d="M62 72C84 96 136 96 158 72" stroke={goldColor} strokeWidth="1.4" strokeOpacity="0.8" />

        {/* Glowing Candle Bulbs */}
        {[46, 72, 110, 148, 174].map((x, idx) => {
          const y = idx === 0 || idx === 4 ? 54 : idx === 1 || idx === 3 ? 62 : 58;
          return (
            <g key={x}>
              <circle cx={x} cy={y} r="12" fill={`url(#bulb-${uid})`} />
              <rect x={x - 2} y={y + 2} width="4" height="8" rx="1" fill="#FFFBEB" />
              <ellipse cx={x} cy={y} rx="2.8" ry="4.5" fill="#FEF08A" />
            </g>
          );
        })}

        {/* Hanging Crystal Prisms */}
        {[58, 78, 94, 110, 126, 142, 162].map((x, idx) => {
          const topY = idx === 3 ? 88 : idx === 2 || idx === 4 ? 85 : 78;
          const len = idx === 3 ? 26 : idx % 2 === 0 ? 18 : 22;
          return (
            <g key={x}>
              <line x1={x} y1={topY} x2={x} y2={topY + 4} stroke={goldColor} strokeWidth="0.9" />
              <path
                d={`M${x} ${topY + 4}L${x + 4} ${topY + 4 + len * 0.65}L${x} ${topY + 4 + len}L${x - 4} ${topY + 4 + len * 0.65}Z`}
                fill={`url(#crystal-${uid})`}
                stroke="#FFFFFF"
                strokeOpacity="0.65"
                strokeWidth="0.6"
              />
            </g>
          );
        })}
      </svg>
    </motion.div>
  );
}

/**
 * Realistic Wax Pillar Candle with brass holder and flickering teardrop flame.
 */
export function PillarCandle({
  height = 56,
  goldColor = "#F59E0B",
  className = "",
}: {
  height?: number;
  goldColor?: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative flex flex-col items-center select-none ${className}`}
    >
      {/* Candlelight Halo */}
      <motion.div
        animate={prefersReduced ? undefined : { opacity: [0.55, 0.85, 0.6], scale: [0.95, 1.08, 0.98] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none -mb-3 h-12 w-12 rounded-full blur-md"
        style={{
          background:
            "radial-gradient(circle, rgba(254,240,138,0.8) 0%, rgba(245,158,11,0.3) 55%, transparent 75%)",
        }}
      />

      {/* Flickering Teardrop Flame */}
      <motion.svg
        viewBox="0 0 24 32"
        className="relative z-10 -mb-1 h-7 w-5"
        animate={
          prefersReduced
            ? undefined
            : { scaleY: [1, 1.12, 0.94, 1.06, 1], rotate: [-2, 2, -1, 1, 0] }
        }
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "bottom center" }}
      >
        <path
          d="M12 2C16 10 20 16 19 22C18 27 15 30 12 30C9 30 6 27 5 22C4 16 8 10 12 2Z"
          fill="#F59E0B"
        />
        <path
          d="M12 8C14.5 14 16.5 18 16 22.5C15.5 26 14 28 12 28C10 28 8.5 26 8 22.5C7.5 18 9.5 14 12 8Z"
          fill="#FEF08A"
        />
        <ellipse cx="12" cy="23.5" rx="2.2" ry="3.2" fill="#FFFFFF" />
      </motion.svg>

      {/* Wax Body */}
      <div
        className="relative w-6 rounded-t-sm shadow-inner"
        style={{
          height: `${height}px`,
          background: "linear-gradient(90deg, #FDE68A 0%, #FFFBEB 45%, #F5DEB3 100%)",
          boxShadow: "inset 0 4px 6px rgba(245,158,11,0.25)",
        }}
      >
        {/* Melted Wax Rim */}
        <div className="h-1.5 w-full rounded-t-sm bg-amber-100/90" />
      </div>

      {/* Brass Holder */}
      <div
        className="h-2.5 w-8 rounded-b-md border-t shadow-md"
        style={{
          background: `linear-gradient(90deg, #92400E, ${goldColor}, #92400E)`,
          borderColor: "#FEF3C7",
        }}
      />
    </div>
  );
}

/**
 * Twinkling Warm Fairy Lights draped along the top arch.
 */
export function FairyLights({ className = "" }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  const bulbs = [
    { x: 25, y: 42 },
    { x: 65, y: 26 },
    { x: 110, y: 16 },
    { x: 160, y: 12 },
    { x: 210, y: 10 },
    { x: 260, y: 12 },
    { x: 310, y: 16 },
    { x: 355, y: 26 },
    { x: 395, y: 42 },
  ];

  return (
    <svg
      viewBox="0 0 420 56"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none w-full select-none ${className}`}
    >
      <path
        d="M15 48C100 6 320 6 405 48"
        stroke="#FDE68A"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {bulbs.map((b, idx) => (
        <motion.g
          key={b.x}
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.45, 1, 0.55] }
          }
          transition={{
            duration: 2.4,
            delay: idx * 0.28,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <circle cx={b.x} cy={b.y} r="7" fill="#FEF08A" fillOpacity="0.28" />
          <circle cx={b.x} cy={b.y} r="3" fill="#FFFBEB" />
        </motion.g>
      ))}
    </svg>
  );
}
