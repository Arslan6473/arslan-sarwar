"use client";

import grainImage from "@/assets/images/grain.jpg";
import { CSSProperties, PropsWithChildren, useRef } from "react";
import { twMerge } from "tailwind-merge";

/** Grain card with a pointer-following spotlight glow. */
function Card({ className, style, children }: PropsWithChildren<{ className?: string; style?: CSSProperties }>) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      style={style}
      className={twMerge(
        "group/card bg-gray-800 rounded-3xl relative z-0 overflow-hidden shadow-[0_20px_50px_-30px_rgb(0_0_0/0.45)] after:z-10 after:content-[''] after:absolute after:inset-0 after:outline after:outline-2 after:-outline-offset-2 after:rounded-3xl after:outline-white/10 after:pointer-events-none",
        className
      )}
    >
      <div className="absolute inset-0 -z-10 opacity-5" style={{ backgroundImage: `url(${grainImage.src})` }} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--em300) / 0.12), transparent 60%)" }}
      />
      {children}
    </div>
  );
}
export default Card;
