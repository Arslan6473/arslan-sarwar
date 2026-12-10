"use client";
import Image from "next/image";
import memoji from "@/assets/images/memoji-computer.png";
import ArrowDown from "@/assets/icons/arrow-down.svg";
import grainImage from "@/assets/images/grain.jpg";
import StartIcon from "@/assets/icons/star.svg";
import HeroOrbit from "@/components/HeroOrbit";
import SparkalIcon from "@/assets/icons/sparkle.svg";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Fragment, useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/Providers";
import { Magnetic } from "@/components/Magnetic";
import { CodeWindow } from "@/components/CodeWindow";
import { Critter } from "@/components/Critter";

const statValues = [
  { to: 2.5, suffix: "+", decimals: 1 },
  { to: 10, suffix: "+", decimals: 0 },
  { to: 500, suffix: "+", decimals: 0 },
  { to: 100, suffix: "+", decimals: 0 },
];

const Counter = ({ to, suffix, decimals }: { to: number; suffix: string; decimals: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const [text, setText] = useState((0).toFixed(decimals));
  useEffect(() => {
    if (!inView) return;
    if (reduce) return setText(to.toFixed(decimals));
    const ctrl = animate(mv, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setText(v.toFixed(decimals)) });
    return () => ctrl.stop();
  }, [inView, reduce, to, decimals, mv]);
  return (
    <span ref={ref} dir="ltr">
      {text}
      {suffix}
    </span>
  );
};

const scrollToSection = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const { t, locale } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const orbitY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const orbitOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const fadeUp = (delay: number) => ({
    initial: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] },
  });

  return (
    <div id="home" ref={sectionRef} className="pt-32 pb-20 md:pt-40 lg:pt-44 relative z-0 overflow-x-clip">
      <motion.div
        style={shouldReduceMotion ? undefined : { y: orbitY, opacity: orbitOpacity }}
        className="absolute inset-0 pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_70%,transparent)]"
      >
        <div className="absolute inset-0 -z-30 opacity-5" style={{ backgroundImage: `url(${grainImage.src})` }} />
        <div className="absolute inset-0 -z-40 dot-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        {[620, 820, 1020, 1220].map((s) => (
          <div
            key={s}
            className="absolute -z-30 border-2 top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-emerald-300/10 shadow-[0_0_80px_inset] shadow-emerald-300/5"
            style={{ width: s, height: s }}
          />
        ))}
        <div className="absolute top-[38%] left-0 right-0">
          <HeroOrbit rotation={-14} shouldOrbit orbitDuration="30s" shouldSpin spinDuration="3s" size={430}><SparkalIcon className="text-emerald-300 size-8 opacity-20" /></HeroOrbit>
          <HeroOrbit rotation={79} shouldOrbit orbitDuration="32s" shouldSpin spinDuration="3s" size={440}><SparkalIcon className="text-emerald-300 size-5 opacity-20" /></HeroOrbit>
          <HeroOrbit rotation={-41} shouldOrbit orbitDuration="34s" size={520}><div className="bg-emerald-300 size-2 rounded-full opacity-20" /></HeroOrbit>
          <HeroOrbit rotation={178} shouldOrbit orbitDuration="36s" shouldSpin spinDuration="3s" size={530}><SparkalIcon className="text-emerald-300 size-10 opacity-20" /></HeroOrbit>
          <HeroOrbit rotation={20} shouldOrbit orbitDuration="38s" shouldSpin spinDuration="10s" size={550}><StartIcon className="text-emerald-300 size-12" /></HeroOrbit>
          <HeroOrbit rotation={98} shouldOrbit orbitDuration="40s" shouldSpin spinDuration="10s" size={590}><StartIcon className="text-emerald-300 size-8" /></HeroOrbit>
          <HeroOrbit rotation={-5} shouldOrbit orbitDuration="42s" size={650}><div className="bg-emerald-300 size-2 rounded-full opacity-20" /></HeroOrbit>
          <HeroOrbit rotation={144} shouldOrbit orbitDuration="44s" shouldSpin spinDuration="10s" size={710}><SparkalIcon className="text-emerald-300 size-14 opacity-20" /></HeroOrbit>
          <HeroOrbit rotation={85} shouldOrbit orbitDuration="46s" size={720}><div className="bg-emerald-300 size-3 rounded-full opacity-20" /></HeroOrbit>
          <HeroOrbit rotation={-72} shouldOrbit orbitDuration="48s" shouldSpin spinDuration="6s" size={800}><StartIcon className="text-emerald-300 size-28" /></HeroOrbit>
        </div>
      </motion.div>

      <div className="container">
        <div className="flex flex-col justify-center items-center">
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image src={memoji} className="size-[100px]" alt="Arslan" priority />
          </motion.div>
          <motion.div {...fadeUp(0.1)} className="bg-gray-950 border border-white/10 px-4 py-1.5 rounded-lg inline-flex items-center gap-4">
            <div className="bg-green-500 size-2.5 rounded-full relative">
              <div className="bg-green-500 absolute inset-0 animate-ping-large rounded-full" />
            </div>
            <div className="text-sm font-medium">{t.hero.status}</div>
          </motion.div>
        </div>

        <div className="max-w-xl mx-auto">
          <h1 key={locale} className="font-serif text-3xl md:text-5xl text-center mt-8 tracking-tight">
            {t.hero.title.map((word, wordIndex) => (
              <Fragment key={word}>
                <motion.span
                  className={`inline-block ${
                    wordIndex === t.hero.highlight
                      ? "bg-gradient-to-r from-emerald-300 via-sky-400 to-emerald-300 bg-[length:200%_100%] animate-gradient-shift text-transparent bg-clip-text"
                      : ""
                  }`}
                  initial={shouldReduceMotion ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 24, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.6, delay: 0.25 + wordIndex * 0.12, ease: [0.21, 0.47, 0.32, 0.98] }}
                >
                  {word}
                </motion.span>
                {wordIndex < t.hero.title.length - 1 ? " " : ""}
              </Fragment>
            ))}
          </h1>
          <motion.p {...fadeUp(0.9)} className="mt-4 text-center md:text-lg text-white/60">
            {t.hero.subtitle}
          </motion.p>
        </div>

        <motion.div {...fadeUp(1.1)} className="flex flex-col md:flex-row md:justify-center items-center mt-8 gap-4">
          <Magnetic className="w-full max-w-xs md:w-auto">
            <button
              onClick={() => scrollToSection("projects")}
              className="group inline-flex items-center justify-center w-full gap-2 border border-white/15 px-6 h-12 rounded-xl transition-all duration-300 hover:bg-white/10 hover:border-white/30 active:scale-95"
            >
              <span className="font-semibold">{t.hero.explore}</span>
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </button>
          </Magnetic>
          <Magnetic className="w-full max-w-xs md:w-auto">
            <a
              href="/Muhammad_Arslan_Sarwar.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full gap-2 border border-emerald-300/40 bg-emerald-300/10 text-emerald-200 px-6 h-12 rounded-xl font-semibold transition-all duration-300 hover:bg-emerald-300/20 hover:border-emerald-300/70 active:scale-95"
            >
              <span>📄</span>
              <span>{t.hero.resume}</span>
            </a>
          </Magnetic>
          <Magnetic className="w-full max-w-xs md:w-auto">
            <a
              href="https://www.linkedin.com/in/arslan-sarwar64/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex font-semibold items-center justify-center w-full gap-2 border border-white bg-white text-gray-900 px-6 h-12 rounded-xl transition-all duration-300 hover:bg-white/90 hover:shadow-lg active:scale-95"
            >
              <span>👋</span>
              <span>{t.hero.connect}</span>
            </a>
          </Magnetic>
        </motion.div>

        <motion.dl {...fadeUp(1.3)} className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-12 md:mt-16">
          {statValues.map((stat, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/10 bg-gray-800/60 backdrop-blur px-4 py-5 text-center transition-all duration-300 hover:border-emerald-300/40 hover:-translate-y-1"
            >
              <dt className="sr-only">{t.hero.stats[i]}</dt>
              <dd className="font-serif text-3xl md:text-4xl bg-gradient-to-r from-emerald-300 to-sky-400 text-transparent bg-clip-text">
                <Counter {...stat} />
              </dd>
              <dd className="mt-1 text-xs md:text-sm text-white/50">{t.hero.stats[i]}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.div {...fadeUp(1.5)} className="relative max-w-xl mx-auto mt-14">
          <div className="absolute -top-[62px] right-8 z-10">
            <Critter variant={2} size={48} mood="typing" />
          </div>
          <CodeWindow />
        </motion.div>
      </div>
    </div>
  );
};
