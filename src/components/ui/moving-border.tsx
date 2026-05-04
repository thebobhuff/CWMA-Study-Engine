"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function MovingBorderButton({
  children,
  className,
  onClick,
}: Readonly<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}>) {
  return (
    <button
      className={cn(
        "group relative h-12 overflow-hidden rounded-lg p-px text-sm font-semibold text-white",
        className,
      )}
      onClick={onClick}
      type="button"
    >
      <motion.span
        className="absolute inset-[-80%] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0deg,#14b8a6_80deg,#f43f5e_140deg,#f59e0b_220deg,transparent_300deg)]"
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
      <span className="relative flex h-full items-center justify-center gap-2 rounded-[7px] bg-zinc-950 px-5 transition group-hover:bg-zinc-900">
        {children}
      </span>
    </button>
  );
}
