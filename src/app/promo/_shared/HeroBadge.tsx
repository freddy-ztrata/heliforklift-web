"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";

interface HeroBadgeProps {
  /** Color del círculo: verde litio o rojo HELI */
  tone?: "emerald" | "red";
  icon?: ComponentType<{ className?: string }>;
  /** Dato principal, en grande (ej. «24V», «2,5 t») */
  big: string;
  /** Línea secundaria en tipografía de títulos (ej. «LITIO-ION») */
  mid?: string;
  /** Sello inferior (ej. «Carga rápida») */
  pill?: string;
  /** Tamaño del dato principal: texto muy corto (2-4 caracteres) o palabra larga */
  bigSize?: "lg" | "md";
}

const TONES = {
  emerald: {
    circle:
      "bg-gradient-to-br from-emerald-300 via-emerald-500 to-emerald-700 shadow-[0_0_50px_rgba(16,185,129,0.65)]",
    pulse: "bg-emerald-400/60",
    inner: "bg-emerald-600/40",
    pillText: "text-emerald-700",
  },
  red: {
    circle:
      "bg-gradient-to-br from-heli-red-light via-heli-red to-heli-red-dark shadow-[0_0_50px_rgba(206,20,45,0.65)]",
    pulse: "bg-heli-red/60",
    inner: "bg-heli-red-dark/40",
    pillText: "text-heli-red-dark",
  },
} as const;

/** Círculo destacado del hero de las landings promo (grande, con aro y pulso). */
export default function HeroBadge({
  tone = "red",
  icon: Icon,
  big,
  mid,
  pill,
  bigSize = "lg",
}: HeroBadgeProps) {
  const t = TONES[tone];
  return (
    <motion.div
      initial={{ scale: 0, rotate: -10 }}
      animate={{ scale: 1, rotate: -8 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      className="absolute -right-1 top-0 sm:right-2 sm:top-4 lg:-right-4"
    >
      <div className="relative">
        <motion.span
          aria-hidden
          animate={{ scale: [1, 1.18, 1], opacity: [0.55, 0, 0.55] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          className={`absolute inset-0 rounded-full ${t.pulse}`}
        />
        <div
          className={`relative flex h-32 w-32 flex-col items-center justify-center rounded-full p-1.5 text-white sm:h-44 sm:w-44 lg:h-52 lg:w-52 ${t.circle}`}
        >
          <div
            className={`flex h-full w-full flex-col items-center justify-center rounded-full border-2 border-dashed border-white/70 backdrop-blur-sm ${t.inner}`}
          >
            {Icon ? (
              <Icon className="h-6 w-6 sm:h-9 sm:w-9 lg:h-11 lg:w-11" />
            ) : null}
            <span
              className={`font-heading mt-0.5 leading-none tracking-tight drop-shadow ${
                bigSize === "lg"
                  ? "text-[2.6rem] sm:text-6xl lg:text-7xl"
                  : "text-3xl sm:text-5xl lg:text-6xl"
              }`}
            >
              {big}
            </span>
            {mid ? (
              <span className="font-heading text-sm leading-none tracking-wider sm:mt-1 sm:text-xl lg:text-2xl">
                {mid}
              </span>
            ) : null}
            {pill ? (
              <span
                className={`mt-1 rounded-full bg-white px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-widest sm:text-[10px] lg:text-xs ${t.pillText}`}
              >
                {pill}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
