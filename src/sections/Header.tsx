"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FiGlobe, FiMoon, FiSun } from "react-icons/fi";
import { useI18n, useTheme } from "@/components/Providers";
import { locales } from "@/i18n/dictionaries";

const sections = ["home", "projects", "experience", "skills", "about", "contact"] as const;
const mobileHidden = new Set(["experience", "skills"]);

const scrollToSection = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export const Header = () => {
  const { t, locale, setLocale } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState<string>("home");
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!langRef.current?.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  return (
    <div className="fixed top-3 inset-x-0 z-30 flex justify-center items-center gap-2 px-2">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="flex gap-0.5 p-0.5 border backdrop-blur-md bg-gray-800/60 border-white/15 rounded-full shadow-lg shadow-black/5"
      >
        {sections.map((id) => (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className={`nav-item relative isolate ${mobileHidden.has(id) ? "hidden md:inline-block" : ""} ${
              active === id ? "text-onaccent hover:text-onaccent hover:bg-transparent" : ""
            }`}
          >
            {active === id && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-emerald-300 to-sky-400"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            {t.nav[id]}
          </button>
        ))}
      </motion.nav>

      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="flex items-center gap-0.5 p-0.5 border backdrop-blur-md bg-gray-800/60 border-white/15 rounded-full shadow-lg shadow-black/5"
      >
        <button
          onClick={(e) => toggleTheme({ x: e.clientX, y: e.clientY })}
          aria-label={theme === "dark" ? t.ui.light : t.ui.dark}
          title={theme === "dark" ? t.ui.light : t.ui.dark}
          className="relative grid place-items-center size-8 md:size-9 rounded-full text-white/80 hover:bg-white/10 hover:text-white transition overflow-hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={{ y: 14, rotate: -90, opacity: 0 }}
              animate={{ y: 0, rotate: 0, opacity: 1 }}
              exit={{ y: -14, rotate: 90, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {theme === "dark" ? <FiSun /> : <FiMoon />}
            </motion.span>
          </AnimatePresence>
        </button>

        <div ref={langRef} className="relative">
          <button
            onClick={() => setLangOpen((o) => !o)}
            aria-label={t.ui.language}
            aria-expanded={langOpen}
            className="inline-flex items-center gap-1.5 h-8 md:h-9 px-2.5 rounded-full text-xs md:text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white transition"
          >
            <FiGlobe />
            <span>{locales.find((l) => l.code === locale)?.short}</span>
          </button>
          <AnimatePresence>
            {langOpen && (
              <motion.ul
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                transition={{ duration: 0.18 }}
                className="absolute end-0 mt-2 min-w-[150px] p-1 rounded-2xl bg-gray-800 border border-white/10 shadow-2xl"
              >
                {locales.map((l) => (
                  <li key={l.code}>
                    <button
                      onClick={() => {
                        setLocale(l.code);
                        setLangOpen(false);
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-sm text-start transition ${
                        l.code === locale ? "bg-emerald-300/15 text-emerald-300" : "text-white/80 hover:bg-white/10"
                      }`}
                    >
                      <span>{l.label}</span>
                      <span className="font-mono text-[10px] opacity-60">{l.code.toUpperCase()}</span>
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
