"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/Providers";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]=+*#$%&";

/** Decodes text like a terminal when it scrolls into view, and again on hover. */
export const ScrambleText = ({ text, className }: { text: string; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const { locale } = useI18n();
  const [out, setOut] = useState(text);
  const frame = useRef<number>();

  const run = useCallback(() => {
    // Scrambling Latin glyphs over Urdu script looks broken — skip it there.
    if (reduce || locale === "ur") {
      setOut(text);
      return;
    }
    let i = 0;
    const total = text.length * 2.2;
    cancelAnimationFrame(frame.current!);
    const tick = () => {
      i++;
      const revealed = Math.floor(i / 2.2);
      setOut(
        text
          .split("")
          .map((ch, idx) => (ch === " " || idx < revealed ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("")
      );
      if (i < total) frame.current = requestAnimationFrame(tick);
    };
    tick();
  }, [text, reduce, locale]);

  useEffect(() => {
    if (inView) run();
    else setOut(text);
    return () => cancelAnimationFrame(frame.current!);
  }, [inView, run, text]);

  return (
    <span ref={ref} className={className} onMouseEnter={run} aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  );
};
