"use client";

import { motion, useReducedMotion } from "framer-motion";

function RoadIllustration() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative mb-6 w-screen overflow-hidden -mt-6 mb-12">
      <svg
        viewBox="0 0 1000 360"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Дорога сужается к горам за горизонтом"
        className="block w-full"
        style={{ height: "clamp(240px, 36vw, 420px)" }}
      >
        <circle
          cx="500"
          cy="210"
          r="230"
          fill="var(--note-blue)"
          opacity="0.35"
        />
        <motion.circle
          cx="710"
          cy="150"
          r="38"
          fill="var(--note-yellow)"
          animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }
        />

        <path
          d="m20 242 165-103 61 48 137-109 139 151 121-92 156 112 76-61 105 63Z"
          fill="var(--note-blue)"
        />
        <path
          d="m88 246 178-73 133 37 160-105 133 100 104-42 139 83Z"
          fill="var(--note-green)"
          opacity="0.9"
        />
        <path
          d="M0 225c139-28 218 17 355-2 156-22 284 15 410-1 94-12 162-4 235-17v155H0Z"
          fill="var(--note-green)"
        />

        <path
          d="M500 216c-42 50-136 105-500 144h1000c-356-39-450-94-500-144Z"
          fill="var(--surface-secondary)"
        />
        <motion.path
          d="M500 218c-12 43-12 89 0 142"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="2 16"
          animate={
            shouldReduceMotion ? undefined : { strokeDashoffset: [0, -36] }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 2, repeat: Infinity, ease: "linear" }
          }
        />
      </svg>
    </div>
  );
}

export function HomeScreen() {
  return (
    <section className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-start px-6 py-6 text-center">
      <RoadIllustration />
      <h1 className="relative z-10 mt-12 text-3xl font-semibold leading-tight tracking-tight">
        Это главный экран вашего приложения
      </h1>
      <p className="mt-5 text-lg font-medium text-foreground">
        Путь в тысячу ли начинается с первого шага.
      </p>
    </section>
  );
}
