"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Fragment, ReactNode, useState } from "react";
import { Critter } from "@/components/Critter";

export type MarqueeItem = {
  key: string;
  icon: ReactNode;
  name: string;
  badge?: string;
  meta?: string;
  metaRight?: string;
  onClick?: () => void;
  cursor?: string;
};

type Tab = { key: string; label: string; items: MarqueeItem[] };

const MarqueeCard = ({ item, index, facing }: { item: MarqueeItem; index: number; facing: -1 | 1 }) => {
  const [hover, setHover] = useState(false);
  const Tag = item.onClick ? "button" : "div";
  return (
    <div
      className="relative flex-none pb-[42px]"
      style={{ ["--o" as string]: `-${((index * 0.37) % 0.8).toFixed(2)}s` }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* the card rides on the panda's head */}
      <div className="carry-bob relative z-10">
        <Tag
          onClick={item.onClick}
          data-cursor={item.cursor}
          className="relative flex flex-col justify-between w-44 md:w-48 h-40 md:h-44 p-4 rounded-2xl bg-gray-800 outline outline-1 outline-white/10 text-start
            shadow-[0_14px_30px_-18px_rgb(0_0_0/0.55)] transition-all duration-300 hover:-translate-y-1 hover:outline-emerald-300/50"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="text-2xl text-white/80">{item.icon}</span>
            {item.badge && <span className="font-mono text-xs font-bold text-emerald-300">{item.badge}</span>}
          </div>
          <div>
            <p className="font-semibold text-sm md:text-[15px] leading-tight text-white line-clamp-2">{item.name}</p>
            <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-white/50">
              <span className="truncate">{item.meta}</span>
              {item.metaRight && <span className="flex-none">{item.metaRight}</span>}
            </div>
          </div>
        </Tag>
      </div>
      {/* two pandas facing each other; one walks forwards, the other backwards */}
      <div className="panda-shadow absolute bottom-0 left-3.5 w-8 h-1.5 rounded-full bg-black blur-[2px]" />
      <div className="panda-shadow absolute bottom-0 right-3.5 w-8 h-1.5 rounded-full bg-black blur-[2px]" />
      <div className="panda-walk absolute bottom-0.5 left-3 pointer-events-none">
        <Critter variant={index} size={36} carry walking facing={1} backward={facing !== 1} active={hover} />
      </div>
      <div className="panda-walk absolute bottom-0.5 right-3 pointer-events-none">
        <Critter variant={index + 3} size={36} carry walking facing={-1} backward={facing !== -1} active={hover} />
      </div>
    </div>
  );
};

const Row = ({ items, reverse, offset }: { items: MarqueeItem[]; reverse?: boolean; offset: number }) => {
  // Repeat until the row is wide enough to loop seamlessly.
  let filled = items;
  while (filled.length < 8 && items.length) filled = [...filled, ...items];
  // move-left scrolls content leftwards, so the pandas walk left (and vice versa).
  const facing: -1 | 1 = reverse ? 1 : -1;
  return (
    <div className="walk-row flex overflow-x-clip pt-6 pb-2 -my-2">
      <div
        className={`flex flex-none gap-10 pr-10 ${reverse ? "animate-move-right" : "animate-move-left"} hover:[animation-play-state:paused]`}
        style={{ animationDuration: `${filled.length * 6}s` }}
      >
        {[0, 1].map((dup) => (
          <Fragment key={dup}>
            {filled.map((item, i) => (
              <MarqueeCard key={`${dup}-${i}-${item.key}`} item={item} index={i + offset} facing={facing} />
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
};

export const CritterMarquee = ({ tabs }: { tabs: Tab[] }) => {
  const [active, setActive] = useState(tabs[0].key);
  const current = tabs.find((t) => t.key === active) ?? tabs[0];
  const half = Math.ceil(current.items.length / 2);
  const rowA = current.items.slice(0, half);
  const rowB = current.items.slice(half).length ? current.items.slice(half) : current.items;

  return (
    <div className="relative">
      <div role="tablist" className="relative flex border-b border-white/10 max-w-3xl mx-auto">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            role="tab"
            aria-selected={tab.key === active}
            onClick={() => setActive(tab.key)}
            className={`relative flex-1 py-3 text-sm md:text-base font-medium transition-colors ${
              tab.key === active ? "text-white" : "text-white/50 hover:text-white/80"
            }`}
          >
            {tab.label}
            {tab.key === active && (
              <motion.span
                layoutId={`tab-underline-${tabs[0].key}`}
                className="absolute inset-x-0 -bottom-px h-0.5 bg-gradient-to-r from-emerald-300 to-sky-400"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
          </button>
        ))}
      </div>

      <div dir="ltr" className="relative mt-6">
        {/* dotted gutters, antseed-style */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-40 dot-grid z-10 [mask-image:linear-gradient(to_right,black,transparent)]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-40 dot-grid z-10 [mask-image:linear-gradient(to_left,black,transparent)]" />
        <div className="[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
              transition={{ duration: 0.35 }}
              className="flex flex-col gap-6"
            >
              <Row items={rowA} offset={0} />
              <Row items={rowB} reverse offset={3} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
