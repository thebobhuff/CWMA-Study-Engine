"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function CardSpotlight({
  children,
  className,
}: Readonly<{
  children: React.ReactNode;
  className?: string;
}>) {
  const [position, setPosition] = useState({ x: 50, y: 50 });

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border border-white/10 bg-zinc-950/80 shadow-2xl shadow-black/30 backdrop-blur-xl",
        className,
      )}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setPosition({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        });
      }}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-70 transition duration-300"
        style={{
          background: `radial-gradient(520px circle at ${position.x}px ${position.y}px, rgba(20,184,166,0.18), transparent 42%)`,
        }}
      />
      <div className="relative h-full min-h-0">{children}</div>
    </div>
  );
}
