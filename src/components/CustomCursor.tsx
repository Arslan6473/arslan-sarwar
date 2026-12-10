"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Dot + lagging ring cursor. The ring grows over interactive elements and
 * shows a label for anything marked with `data-cursor="Label"`.
 * Only active on fine pointers (mouse / trackpad).
 */
export const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hidden, setHidden] = useState(true);
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 350, damping: 28, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 350, damping: 28, mass: 0.6 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!mq.matches || reduce) return;
    setEnabled(true);
    document.documentElement.classList.add("custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
    };
    const over = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea")) {
        setHidden(true);
        return;
      }
      setHidden(false);
      const labelled = el.closest<HTMLElement>("[data-cursor]");
      setLabel(labelled?.dataset.cursor || null);
      setHovering(!!el.closest("a, button, [role=button], [data-cursor], [draggable], .cursor-grab"));
    };
    const leave = () => setHidden(true);
    const pDown = () => setDown(true);
    const pUp = () => setDown(false);

    window.addEventListener("pointermove", move);
    document.addEventListener("mouseover", over);
    document.documentElement.addEventListener("mouseleave", leave);
    window.addEventListener("pointerdown", pDown);
    window.addEventListener("pointerup", pUp);
    return () => {
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
      window.removeEventListener("pointerdown", pDown);
      window.removeEventListener("pointerup", pUp);
    };
  }, [x, y]);

  if (!enabled) return null;

  const ringSize = label ? 84 : hovering ? 56 : 34;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        className="absolute top-0 left-0 size-2 rounded-full bg-emerald-300"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: hidden || label ? 0 : 1, scale: down ? 0.5 : 1 }}
      />
      <motion.div
        className="absolute top-0 left-0 rounded-full border border-emerald-300/70 flex items-center justify-center backdrop-blur-[1px]"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: hidden ? 0 : 1,
          scale: down ? 0.85 : 1,
          backgroundColor: label ? "rgb(var(--em300) / 0.95)" : hovering ? "rgb(var(--em300) / 0.12)" : "rgb(var(--em300) / 0)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        <AnimatePresence>
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="text-[11px] font-bold uppercase tracking-wider text-onaccent"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
