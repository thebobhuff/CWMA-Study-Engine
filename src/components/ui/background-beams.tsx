"use client";

import { motion } from "framer-motion";

export function BackgroundBeams() {
  const beams = [
    "M-120 70 C120 40 180 230 430 150 C650 80 820 10 1120 110",
    "M-80 420 C160 260 330 540 560 360 C760 210 920 250 1180 170",
    "M120 700 C260 500 520 660 700 470 C860 300 1060 380 1240 260",
    "M-180 230 C60 130 250 370 440 280 C690 160 790 330 1130 280",
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(244,63,94,0.16),transparent_28%),radial-gradient(circle_at_80%_10%,rgba(20,184,166,0.14),transparent_28%),radial-gradient(circle_at_60%_80%,rgba(245,158,11,0.12),transparent_30%)]" />
      <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 1200 760" fill="none">
        {beams.map((path, index) => (
          <motion.path
            key={path}
            d={path}
            stroke={`url(#beam-${index})`}
            strokeWidth="1.2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 1], opacity: [0, 0.85, 0.15] }}
            transition={{
              duration: 5 + index,
              repeat: Infinity,
              repeatDelay: 1.2,
              ease: "easeInOut",
              delay: index * 0.7,
            }}
          />
        ))}
        <defs>
          {beams.map((_, index) => (
            <linearGradient key={index} id={`beam-${index}`} x1="0" y1="0" x2="1" y2="0">
              <stop stopColor="#f43f5e" stopOpacity="0" />
              <stop offset="0.45" stopColor="#14b8a6" />
              <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
      </svg>
    </div>
  );
}
