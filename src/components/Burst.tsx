"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

const COLORS = ["#6ee7b7", "#38bdf8", "#facc15", "#f472b6", "#fb923c", "#c4b5fd"];

/** One-shot confetti burst. Re-mount (change `key`) to fire again. */
export const Burst = ({ count = 26 }: { count?: number }) => {
  const parts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 60 + Math.random() * 70;
        return {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist - 30,
          rot: Math.random() * 540 - 270,
          color: COLORS[i % COLORS.length],
          w: 5 + Math.random() * 5,
          round: Math.random() > 0.5,
        };
      }),
    [count]
  );
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 z-30">
      {parts.map((p, i) => (
        <motion.span
          key={i}
          className="absolute block"
          style={{ width: p.w, height: p.round ? p.w : p.w * 1.8, background: p.color, borderRadius: p.round ? 999 : 2 }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.6 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 60], opacity: [1, 1, 0], rotate: p.rot, scale: 1 }}
          transition={{ duration: 1.3, ease: "easeOut" }}
        />
      ))}
    </div>
  );
};
