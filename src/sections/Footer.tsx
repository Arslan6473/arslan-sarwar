"use client";

import UpwardIcon from "@/assets/icons/arrow-up-right.svg";
import { useI18n } from "@/components/Providers";
import { Critter, CritterMood } from "@/components/Critter";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useMusicPlaying } from "@/components/musicStore";

const links = [
  { title: "Email", link: "mailto:Arslansarwarwebdev@gmail.com" },
  { title: "Github", link: "https://github.com/Arslan6473" },
  { title: "Instagram", link: "https://www.instagram.com/arslansarwar_064?igsh=YzljYTk1ODg3Zg==" },
  { title: "Twitter", link: "https://x.com/Arslans82555659?s=08" },
  { title: "Linkedin", link: "https://www.linkedin.com/in/arslan-sarwar64/" },
];

const css = (vars: Record<string, string>) => vars as CSSProperties;

/** A swaying bamboo stalk with a couple of leaves. */
const Bamboo = ({ h, className = "", dur = "4s", start = "0s" }: { h: number; className?: string; dur?: string; start?: string }) => {
  const nodes = Math.max(2, Math.floor(h / 26));
  return (
    <svg width={22} height={h} viewBox={`0 0 22 ${h}`} aria-hidden className={`bamboo absolute bottom-0 ${className}`} style={css({ "--dur": dur, "--start": start })}>
      <rect x={8} y={4} width={6} height={h - 4} rx={3} fill="#4ade80" />
      <rect x={8} y={4} width={2} height={h - 4} rx={1} fill="#fff" opacity={0.25} />
      {Array.from({ length: nodes }).map((_, i) => (
        <rect key={i} x={7} y={h - (i + 1) * (h / nodes)} width={8} height={2.2} rx={1.1} fill="#15803d" />
      ))}
      <path d={`M14 ${h * 0.35} Q22 ${h * 0.3} 21 ${h * 0.22} Q16 ${h * 0.28} 14 ${h * 0.35}Z`} fill="#22c55e" />
      <path d={`M8 ${h * 0.55} Q0 ${h * 0.5} 1 ${h * 0.42} Q6 ${h * 0.48} 8 ${h * 0.55}Z`} fill="#22c55e" />
      <path d={`M14 ${h * 0.12} Q21 ${h * 0.04} 19 0 Q15 ${h * 0.06} 14 ${h * 0.12}Z`} fill="#22c55e" />
    </svg>
  );
};

/** A panda that hangs out in place and cheers when clicked. */
const Hangout = ({ variant, mood = "idle", size = 46, className = "", children }: { variant: number; mood?: CritterMood; size?: number; className?: string; children?: React.ReactNode }) => {
  const [hover, setHover] = useState(false);
  const [cheer, setCheer] = useState(false);
  const music = useMusicPlaying();
  const asleep = mood === "sleep" && !music;
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button
      type="button"
      aria-label="Panda"
      data-cursor="Boop"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => {
        setCheer(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCheer(false), 1000);
      }}
      className={`absolute bottom-1.5 ${className}`}
    >
      {asleep && children}
      {hover && !cheer && (
        <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#fff] px-2 py-0.5 text-[11px] font-bold text-ink shadow">
          {music ? "🎶 vibing!" : asleep ? "shh… 😴" : "hi! 👋"}
        </span>
      )}
      <div className={music ? "panda-dance" : undefined}>
        <Critter variant={variant} size={size} mood={cheer || music ? "cheer" : mood} active={hover && !asleep} />
      </div>
    </button>
  );
};

const walkers = [
  { variant: 1, size: 40, dur: "46s", start: "-4s", o: "-0.1s", left: false },
  { variant: 4, size: 34, dur: "58s", start: "-30s", o: "-0.5s", left: false },
  { variant: 6, size: 38, dur: "52s", start: "-18s", o: "-0.3s", left: true },
];

export const Footer = () => {
  const { t } = useI18n();
  const music = useMusicPlaying();
  return (
    <footer className="relative z-0 overflow-x-clip">
      <div className="absolute h-[400px] w-[1600px] bottom-0 left-1/2 -translate-x-1/2 bg-emerald-300/30 [mask-image:radial-gradient(50%_50%_at_bottom_center,black,transparent)] -z-10" />
      <div className="container">
        <div className="relative border-t border-white/15 py-6 text-sm flex flex-col items-center md:flex-row md:justify-between gap-8">
          <div className="text-white/50">
            &copy; <span className="font-mono">{new Date().getFullYear()}</span> | {t.footer.rights}
          </div>
          <nav className="flex flex-col md:flex-row items-center gap-8">
            {links.map((link) => (
              <a
                href={link.link}
                key={link.title}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-white hover:text-emerald-300 transition-colors duration-300"
              >
                <span className="font-semibold">{link.title}</span>
                <UpwardIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* ---------- panda park ---------- */}
      <div dir="ltr" className="relative h-32 md:h-36 mt-2 overflow-hidden">
        {/* ground */}
        <div className="absolute inset-x-0 bottom-0 h-3 bg-gradient-to-t from-emerald-400/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-1.5 border-t-2 border-dashed border-emerald-300/30" />

        {/* bamboo grove */}
        <Bamboo h={110} className="left-[3%]" dur="4.2s" />
        <Bamboo h={84} className="left-[5%]" dur="3.6s" start="-1s" />
        <Bamboo h={70} className="left-[46%] hidden md:block" dur="4.6s" start="-2s" />
        <Bamboo h={120} className="right-[4%]" dur="3.9s" start="-0.5s" />
        <Bamboo h={92} className="right-[6.5%]" dur="4.4s" start="-1.6s" />

        {/* sleepy panda */}
        <Hangout variant={4} mood="sleep" className="left-[12%]">
          {["z", "z", "Z"].map((z, i) => (
            <span key={i} className="float-up -top-1 right-0 font-bold text-white/60 text-sm" style={css({ "--start": `${i * 0.9}s`, "--dur": "2.7s", "--dx": "16px", "--rot": "12deg" })}>
              {z}
            </span>
          ))}
        </Hangout>

        {/* friendly waver */}
        <Hangout variant={5} className="left-[31%] hidden sm:block" />

        {/* DJ panda: dances (with floating notes) while a song plays */}
        <div className="absolute bottom-1.5 left-[64%] md:left-[70%]">
          <Hangout variant={2} className="!relative !bottom-0" />
          {music && ["♪", "♫", "♪", "♬"].map((n, i) => (
            <span
              key={i}
              className="float-up top-0 left-1/2 text-emerald-300 text-base"
              style={css({ "--start": `${i * 0.6}s`, "--dx": `${i % 2 ? -18 : 18}px`, "--rot": `${i % 2 ? -20 : 20}deg` })}
            >
              {n}
            </span>
          ))}
        </div>

        {/* strollers crossing the park */}
        {walkers.map((w, i) => (
          <div key={i} className={`park-walker z-10 ${w.left ? "to-left" : ""}`} style={css({ "--dur": w.dur, "--start": w.start })}>
            <div className="panda-walk w-max" style={css({ "--o": w.o })}>
              <Critter variant={w.variant} size={w.size} walking facing={w.left ? -1 : 1} />
            </div>
          </div>
        ))}

        {/* the show-off doing cartwheels */}
        <div className="park-walker z-10" style={css({ "--dur": "34s", "--start": "-12s" })}>
          <div className="panda-cartwheel w-max">
            <Critter variant={0} size={36} mood="cheer" />
          </div>
        </div>
      </div>
    </footer>
  );
};
