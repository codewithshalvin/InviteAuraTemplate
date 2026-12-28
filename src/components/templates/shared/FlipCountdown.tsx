"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface FlipCountdownProps {
  targetDate: string;
  accentColor?: string;
  surfaceColor?: string;
  textColor?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetDate: string): TimeLeft {
  const diff = new Date(targetDate).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function FlipCountdown({
  targetDate,
  accentColor = "#D4AF37",
  surfaceColor = "rgba(2, 44, 34, 0.85)",
  textColor = "#FEF3C7",
}: FlipCountdownProps) {
  const prefersReduced = useReducedMotion();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(targetDate));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetDate));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2.5 sm:gap-4" style={{ perspective: "900px" }}>
      {units.map((unit) => {
        const formatted = String(unit.value).padStart(2, "0");
        return (
          <div key={unit.label} className="flex flex-col items-center">
            <div
              className="relative flex h-16 w-full min-w-[60px] items-center justify-center overflow-hidden rounded-xl border shadow-lg sm:h-20 sm:min-w-[76px]"
              style={{
                backgroundColor: surfaceColor,
                borderColor: `${accentColor}55`,
                boxShadow: `0 10px 25px -8px rgba(0,0,0,0.45), inset 0 1px 0 ${accentColor}33`,
              }}
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-1/2 h-px opacity-30"
                style={{ backgroundColor: accentColor }}
              />
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={formatted}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { rotateX: -75, opacity: 0, y: -6 }
                  }
                  animate={{ rotateX: 0, opacity: 1, y: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { rotateX: 75, opacity: 0, y: 6 }
                  }
                  transition={{ duration: prefersReduced ? 0.1 : 0.35, ease: "easeOut" }}
                  className="font-serif text-2xl font-bold tracking-wider sm:text-3xl"
                  style={{ color: textColor, transformStyle: "preserve-3d" }}
                >
                  {formatted}
                </motion.span>
              </AnimatePresence>
            </div>
            <span
              className="mt-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase sm:text-xs"
              style={{ color: accentColor }}
            >
              {unit.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
