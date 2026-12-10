"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Little pandas that sit on cards, carry them through the marquees and react
 * to moods. Each variant wears its own accessory.
 *
 * - `carry`   → both arms raised, holding whatever sits on its head
 * - `walking` → legs/arms step via CSS (see `.panda-walk` in globals.css), so a
 *               parent `.walk-row:hover` can pause every panda at once.
 */

type Accessory = "cap" | "beanie" | "headphones" | "glasses" | "scarf" | "crown" | "bow";
export type CritterMood = "idle" | "typing" | "curious" | "cheer" | "talk" | "sleep";

const INK = "#1f2330";
const FUR = "#fdfdfb";
const BELLY = "#eeece4";

const variants: { acc: Accessory; accColor: string }[] = [
  { acc: "cap", accColor: "#ef4444" },
  { acc: "scarf", accColor: "#38bdf8" },
  { acc: "headphones", accColor: "#34d399" },
  { acc: "glasses", accColor: INK },
  { acc: "beanie", accColor: "#f97316" },
  { acc: "crown", accColor: "#fbbf24" },
  { acc: "bow", accColor: "#f472b6" },
];

export const CRITTER_COUNT = variants.length;

type Props = {
  variant?: number;
  size?: number;
  mood?: CritterMood;
  look?: { x: number; y: number };
  active?: boolean;
  carry?: boolean;
  walking?: boolean;
  facing?: -1 | 1;
  /** walking backwards (moonwalk-style) — legs/arms run the stride in reverse */
  backward?: boolean;
  className?: string;
};

const Limb = ({ d, w = 6 }: { d: string; w?: number }) => (
  <path d={d} stroke={INK} strokeWidth={w} strokeLinecap="round" fill="none" />
);

export const Critter = ({
  variant = 0,
  size = 56,
  mood = "idle",
  look,
  active = false,
  carry = false,
  walking = false,
  facing,
  backward = false,
  className,
}: Props) => {
  const v = variants[((variant % variants.length) + variants.length) % variants.length];
  const reduce = useReducedMotion();
  const still = !!reduce;
  const cheering = mood === "cheer";
  const typing = mood === "typing";
  const waving = !carry && (active || mood === "talk");
  const seed = (variant * 7) % 5;
  const mirrored = walking && facing === -1;
  const lookX = look?.x ?? (walking ? 0.8 : facing ? facing * 0.8 : 0);
  const lookY = look?.y ?? (carry ? -0.3 : 0);
  const lx = Math.max(-1, Math.min(1, lookX)) * 1.1;
  const ly = Math.max(-1, Math.min(1, lookY)) * 1.1;
  // Framer-driven motion only when not in CSS walk mode.
  const fm = !still && !walking;

  return (
    <motion.svg
      viewBox="0 0 64 84"
      width={size}
      height={(size * 84) / 64}
      aria-hidden
      animate={
        !fm
          ? undefined
          : mood === "sleep"
          ? { scaleY: [1, 1.035, 1], y: [0, -0.6, 0] }
          : cheering
          ? { y: [0, -14, 0, -10, 0], rotate: [0, -4, 4, 0, 0] }
          : active
          ? { y: [0, -6, 0] }
          : { y: [0, -1.2, 0] }
      }
      transition={
        mood === "sleep"
          ? { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
          : cheering
          ? { duration: 0.9, ease: "easeOut" }
          : active
          ? { duration: 0.45, ease: "easeOut" }
          : { duration: 2.6 + seed * 0.2, repeat: Infinity, ease: "easeInOut" }
      }
      className={`${className ?? ""} ${walking && backward ? "walk-back" : ""}`}
      style={{ overflow: "visible", rotate: facing && walking ? facing * (backward ? -2 : 3) : 0 }}
    >
      <g className={walking ? "p-sway" : undefined}>
      <g transform={mirrored ? "translate(64 0) scale(-1 1)" : undefined}>
      {/* legs */}
      {walking ? (
        <>
          <g className="p-leg">
            <Limb d="M27 62 L26 74" w={7} />
            <ellipse cx={25} cy={76.5} rx={4.4} ry={2.8} fill={INK} />
          </g>
          <g className="p-leg p-leg-r">
            <Limb d="M37 62 L38 74" w={7} />
            <ellipse cx={39} cy={76.5} rx={4.4} ry={2.8} fill={INK} />
          </g>
        </>
      ) : (
        <>
          <motion.g
            style={{ originX: 0.5, originY: 0 }}
            animate={still ? undefined : { rotate: typing ? [0, 14, 0] : [0, 10, 0, -6, 0] }}
            transition={{ duration: typing ? 0.5 : 2.2, repeat: Infinity, ease: "easeInOut", delay: seed * 0.15 }}
          >
            <Limb d="M27 62 L26 74" w={7} />
            <ellipse cx={24.6} cy={76.5} rx={4.4} ry={2.8} fill={INK} />
            <ellipse cx={24.6} cy={76} rx={2} ry={1.1} fill="#4b5263" />
          </motion.g>
          <motion.g
            style={{ originX: 0.5, originY: 0 }}
            animate={still ? undefined : { rotate: typing ? [0, -14, 0] : [0, -8, 0, 8, 0] }}
            transition={{ duration: typing ? 0.5 : 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.3 + seed * 0.1 }}
          >
            <Limb d="M37 62 L38 74" w={7} />
            <ellipse cx={39.4} cy={76.5} rx={4.4} ry={2.8} fill={INK} />
            <ellipse cx={39.4} cy={76} rx={2} ry={1.1} fill="#4b5263" />
          </motion.g>
        </>
      )}

      {/* body */}
      <rect x={20} y={44.5} width={24} height={20.5} rx={10} fill={FUR} stroke={INK} strokeWidth={1.6} />
      <ellipse cx={32} cy={56.5} rx={6.4} ry={5.2} fill={BELLY} />
      {/* black shoulder band */}
      <path d="M20.6 50.5 Q32 44 43.4 50.5 L43.6 47 Q32 41 20.4 47 Z" fill={INK} />

      {/* arms */}
      {walking && !carry ? (
        <>
          <g className="p-swing">
            <Limb d="M22 49 Q16.5 54 17 60.5" w={6.4} />
          </g>
          <g className="p-swing p-swing-r">
            <Limb d="M42 49 Q47.5 54 47 60.5" w={6.4} />
          </g>
        </>
      ) : carry ? (
        <>
          <g className="p-arm">
            <Limb d="M22.5 47 Q10.5 42 10 30 Q9.8 20 13.5 12.5" w={7} />
            <ellipse cx={14} cy={11} rx={4.2} ry={3.4} fill={INK} transform="rotate(-25 14 11)" />
            <ellipse cx={15} cy={10.2} rx={1.5} ry={1.1} fill="#4b5263" transform="rotate(-25 15 10.2)" />
          </g>
          <g className="p-arm p-arm-r">
            <Limb d="M41.5 47 Q53.5 42 54 30 Q54.2 20 50.5 12.5" w={7} />
            <ellipse cx={50} cy={11} rx={4.2} ry={3.4} fill={INK} transform="rotate(25 50 11)" />
            <ellipse cx={49} cy={10.2} rx={1.5} ry={1.1} fill="#4b5263" transform="rotate(25 49 10.2)" />
          </g>
        </>
      ) : (
        <>
          <motion.g
            style={{ originX: 1, originY: 0 }}
            animate={still ? undefined : cheering ? { rotate: [0, 130, 110, 130] } : typing ? { rotate: [0, -18, 0] } : { rotate: 0 }}
            transition={typing ? { duration: 0.22, repeat: Infinity } : { duration: 0.5 }}
          >
            <Limb d="M22 49 Q15 53.5 16 60" w={6.4} />
          </motion.g>
          <motion.g
            style={{ originX: 0, originY: 0 }}
            animate={
              still
                ? undefined
                : cheering
                ? { rotate: [0, -130, -110, -130] }
                : waving
                ? { rotate: [0, -140, -105, -140, -105, -140, 0] }
                : typing
                ? { rotate: [0, 18, 0] }
                : { rotate: 0 }
            }
            transition={typing ? { duration: 0.22, repeat: Infinity, delay: 0.11 } : waving ? { duration: 1.3, ease: "easeInOut" } : { duration: 0.5 }}
          >
            <Limb d="M42 49 Q49 53.5 48 60" w={6.4} />
          </motion.g>
        </>
      )}

      {v.acc === "scarf" && (
        <g>
          <path d="M19.5 43.5 Q32 49 44.5 43.5 L44.5 48 Q32 53.5 19.5 48 Z" fill={v.accColor} stroke={INK} strokeWidth={1.4} />
          <path d="M35.5 49 L39.5 58.5 L34 57.5 Z" fill={v.accColor} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
        </g>
      )}

      <g className={walking ? "p-head" : undefined}>
      {/* ears */}
      <circle cx={16.5} cy={19.5} r={6} fill={INK} />
      <circle cx={47.5} cy={19.5} r={6} fill={INK} />
      <circle cx={16.8} cy={19.8} r={2.6} fill="#4b5263" />
      <circle cx={47.2} cy={19.8} r={2.6} fill="#4b5263" />

      {/* head */}
      <ellipse cx={32} cy={31.5} rx={19} ry={15} fill={FUR} stroke={INK} strokeWidth={1.6} />

      {/* eye patches */}
      <ellipse cx={24.5} cy={32} rx={5.6} ry={7.2} fill={INK} transform="rotate(28 24.5 32)" />
      <ellipse cx={39.5} cy={32} rx={5.6} ry={7.2} fill={INK} transform="rotate(-28 39.5 32)" />

      {/* eyes */}
      {mood === "sleep" ? (
        <g stroke="#fff" strokeWidth={1.3} strokeLinecap="round" fill="none">
          <path d="M22.4 31.4 Q25 33.4 27.6 31.4" />
          <path d="M36.4 31.4 Q39 33.4 41.6 31.4" />
        </g>
      ) : (
      <>
      <g className={still ? undefined : "p-blink"} style={{ animationDelay: `${seed * 0.7}s` }}>
        <circle cx={25} cy={30.8} r={2.9} fill="#fff" />
        <circle cx={39} cy={30.8} r={2.9} fill="#fff" />
        <motion.g animate={{ x: lx, y: ly }} transition={{ type: "spring", stiffness: 260, damping: 20 }}>
          <circle cx={25} cy={31} r={1.8} fill={INK} />
          <circle cx={39} cy={31} r={1.8} fill={INK} />
          <circle cx={25.7} cy={30.2} r={0.65} fill="#fff" />
          <circle cx={39.7} cy={30.2} r={0.65} fill="#fff" />
        </motion.g>
      </g>

      </>
      )}

      {/* cheeks */}
      <ellipse cx={18} cy={38.5} rx={2.5} ry={1.4} fill="#fb7185" opacity={0.5} />
      <ellipse cx={46} cy={38.5} rx={2.5} ry={1.4} fill="#fb7185" opacity={0.5} />

      {/* nose + mouth */}
      <ellipse cx={32} cy={37} rx={2.5} ry={1.7} fill={INK} />
      {cheering || waving || active ? (
        <path d="M28.6 39.6 Q32 45.6 35.4 39.6 Z" fill={INK} />
      ) : mood === "sleep" ? (
        <ellipse cx={32} cy={41} rx={1.3} ry={1} fill={INK} />
      ) : mood === "curious" || typing ? (
        <ellipse cx={32} cy={41.2} rx={1.6} ry={1.9} fill={INK} />
      ) : (
        <path d="M29 39.4 Q30.5 41.6 32 39.6 Q33.5 41.6 35 39.4" stroke={INK} strokeWidth={1.3} strokeLinecap="round" fill="none" />
      )}

      {/* accessories */}
      {v.acc === "glasses" && (
        <g fill="none" stroke={INK} strokeWidth={1.6}>
          <circle cx={25} cy={31} r={6.6} fill="#fff" fillOpacity={0.08} />
          <circle cx={39} cy={31} r={6.6} fill="#fff" fillOpacity={0.08} />
          <path d="M31.6 30.5 Q32 29.4 32.4 30.5" />
        </g>
      )}
      {v.acc === "cap" && (
        <g stroke={INK} strokeWidth={1.4} strokeLinejoin="round">
          <path d="M15 24 Q15.5 11.5 32 11.5 Q48.5 11.5 49 24 Z" fill={v.accColor} />
          <path d="M43 22.5 Q55 21.5 57.5 25.8 Q49 26.8 43 25.6 Z" fill={v.accColor} />
          <circle cx={32} cy={11.8} r={1.7} fill="#fff" />
        </g>
      )}
      {v.acc === "beanie" && (
        <g stroke={INK} strokeWidth={1.4}>
          <path d="M15 24 Q15.5 10.5 32 10.5 Q48.5 10.5 49 24 Z" fill={v.accColor} />
          <rect x={14} y={20.5} width={36} height={5.2} rx={2.6} fill={v.accColor} />
          <rect x={14} y={20.5} width={36} height={5.2} rx={2.6} fill="#fff" opacity={0.3} />
          <circle cx={32} cy={9} r={3.8} fill="#fff" />
        </g>
      )}
      {v.acc === "headphones" && (
        <g stroke={INK} strokeWidth={1.4}>
          <path d="M14.5 29 Q14 11 32 11 Q50 11 49.5 29" fill="none" strokeWidth={3} />
          <rect x={9.5} y={25} width={7.5} height={12} rx={3.4} fill={v.accColor} />
          <rect x={47} y={25} width={7.5} height={12} rx={3.4} fill={v.accColor} />
        </g>
      )}
      {v.acc === "crown" && (
        <path d="M22 19 L23.6 9 L28.2 14.5 L32 7 L35.8 14.5 L40.4 9 L42 19 Z" fill={v.accColor} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      )}
      {v.acc === "bow" && (
        <g stroke={INK} strokeWidth={1.3} strokeLinejoin="round" fill={v.accColor}>
          <path d="M23 15.5 L16.5 11 L17.5 19.5 Z" />
          <path d="M23 15.5 L28.5 9.5 L29.5 18 Z" />
          <circle cx={23} cy={15.5} r={2} />
        </g>
      )}
      </g>
      </g>
      </g>
    </motion.svg>
  );
};
