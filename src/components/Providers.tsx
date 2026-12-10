"use client";

import { createContext, PropsWithChildren, useCallback, useContext, useEffect, useState } from "react";
import { dictionaries, Dictionary, Locale, locales } from "@/i18n/dictionaries";

/* ---------------- Theme ---------------- */
type Theme = "dark" | "light";
type ThemeCtx = { theme: Theme; toggleTheme: (origin?: { x: number; y: number }) => void };
const ThemeContext = createContext<ThemeCtx>({ theme: "dark", toggleTheme: () => {} });

/* ---------------- Locale ---------------- */
type LocaleCtx = { locale: Locale; t: Dictionary; setLocale: (l: Locale) => void };
const LocaleContext = createContext<LocaleCtx>({ locale: "en", t: dictionaries.en, setLocale: () => {} });

const safeGet = (k: string) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const safeSet = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {}
};

export function Providers({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [locale, setLocaleState] = useState<Locale>("en");

  // Sync with whatever the inline head script / storage decided.
  useEffect(() => {
    setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
    const stored = safeGet("locale") as Locale | null;
    if (stored && stored in dictionaries) setLocaleState(stored);
  }, []);

  useEffect(() => {
    const meta = locales.find((l) => l.code === locale)!;
    document.documentElement.lang = locale;
    document.documentElement.dir = meta.dir;
  }, [locale]);

  const applyTheme = (next: Theme) => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(next);
    setTheme(next);
    safeSet("theme", next);
  };

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const next: Theme = theme === "dark" ? "light" : "dark";
      const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!doc.startViewTransition || reduce) {
        applyTheme(next);
        return;
      }
      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? 0;
      const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const vt = doc.startViewTransition(() => applyTheme(next));
      vt.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(.7,0,.3,1)", pseudoElement: "::view-transition-new(root)" }
        );
      });
    },
    [theme]
  );

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    safeSet("locale", l);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <LocaleContext.Provider value={{ locale, t: dictionaries[locale], setLocale }}>{children}</LocaleContext.Provider>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
export const useI18n = () => useContext(LocaleContext);
