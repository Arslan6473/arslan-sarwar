"use client"
import Image from "next/image";
import memoji from "@/assets/images/memoji-computer.png"
import ArrowDown from "@/assets/icons/arrow-down.svg"
import grainImage from "@/assets/images/grain.jpg"
import StartIcon from "@/assets/icons/star.svg"
import HeroOrbit from "@/components/HeroOrbit";
import SparkalIcon from "@/assets/icons/sparkle.svg";
import { motion, useReducedMotion } from "framer-motion";
import { Fragment } from "react";

const titleWords = ["Building", "AI-Powered", "Full-Stack", "Products"];

const stats = [
  { value: "2.5+", label: "Years experience" },
  { value: "10+", label: "AI models integrated" },
  { value: "500+", label: "Orders synced daily" },
  { value: "100+", label: "Ad channels automated" },
];

export const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  const fadeUp = (delay: number) => ({
    initial: shouldReduceMotion
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] },
  });
  return <div id="home" className="py-32 md:48 lg:py-68 relative z-0 overflow-x-clip">
    <div className="absolute inset-0 pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_70%,transparent)]">

      <div className="absolute inset-0 -z-30 opacity-5" style={{
        backgroundImage: `url(${grainImage.src})`,

      }}></div>
      <div className="absolute inset-0 -z-30 size-[620px] border-2 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-emerald-300/5 shadow-[0_0_80px_inset] shadow-emerald-300/5">
      </div>
      <div className="absolute inset-0 -z-30 size-[820px] border-2 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-emerald-300/5 shadow-[0_0_80px_inset] shadow-emerald-300/5">
      </div>
      <div className="absolute inset-0 -z-30 size-[1020px] border-2 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-emerald-300/5 shadow-[0_0_80px_inset] shadow-emerald-300/5">
      </div>
      <div className="absolute inset-0 -z-30 size-[1220px] border-2 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-emerald-300/5 shadow-[0_0_80px_inset] shadow-emerald-300/5">
      </div>
      <HeroOrbit rotation={-14} shouldOrbit orbitDuration="30s" shouldSpin spinDuration="3s" size={430}><SparkalIcon className="text-emerald-300 size-8 opacity-20" /></HeroOrbit>
      <HeroOrbit rotation={79} shouldOrbit orbitDuration="32s" shouldSpin spinDuration="3s" size={440}><SparkalIcon className="text-emerald-300 size-5 opacity-20" /></HeroOrbit>
      <HeroOrbit rotation={-41} shouldOrbit orbitDuration="34s" size={520}><div className="bg-emerald-300 size-2 rounded-full opacity-20"></div></HeroOrbit>
      <HeroOrbit rotation={178} shouldOrbit orbitDuration="36s" shouldSpin spinDuration="3s" size={530}><SparkalIcon className="text-emerald-300 size-10 opacity-20" /></HeroOrbit>
      <HeroOrbit rotation={20} shouldOrbit orbitDuration="38s" shouldSpin spinDuration="10s" size={550}><StartIcon className="text-emerald-300 size-12" /></HeroOrbit>
      <HeroOrbit rotation={98} shouldOrbit orbitDuration="40s" shouldSpin spinDuration="10s" size={590}><StartIcon className="text-emerald-300 size-8" /></HeroOrbit>
      <HeroOrbit rotation={-5} shouldOrbit orbitDuration="42s" size={650}><div className="bg-emerald-300 size-2 rounded-full opacity-20"></div></HeroOrbit>
      <HeroOrbit rotation={144} shouldOrbit orbitDuration="44s" shouldSpin spinDuration="10s" size={710}><SparkalIcon className="text-emerald-300 size-14 opacity-20" /></HeroOrbit>
      <HeroOrbit rotation={85} shouldOrbit orbitDuration="46s" size={720}><div className="bg-emerald-300 size-3 rounded-full opacity-20"></div></HeroOrbit>
      <HeroOrbit rotation={-72} shouldOrbit orbitDuration="48s" shouldSpin spinDuration="6s" size={800}><StartIcon className="text-emerald-300 size-28" /></HeroOrbit>
    </div>
    <div className="container">
      <div className="flex flex-col justify-center items-center">
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image src={memoji} className="size-[100px]" alt="Hero" />
        </motion.div>
        <motion.div {...fadeUp(0.1)} className="bg-gray-950 border border-gray-800 px-4 py-1.5 rounded-lg inline-flex items-center gap-4 ">
          <div className="bg-green-500 size-2.5 rounded-full relative">
            <div className="bg-green-500 absolute inset-0 animate-ping-large rounded-full "></div>
          </div>
          <div className="text-sm font-medium">Open to remote roles worldwide</div>
        </motion.div>
      </div>
      <div className="max-w-xl mx-auto">
        <h1 className="font-serif text-3xl md:text-5xl text-center mt-8 tracking-tight">
          {titleWords.map((word, wordIndex) => (
            <Fragment key={word}>
            <motion.span
              className={`inline-block ${
                word === "AI-Powered"
                  ? "bg-gradient-to-r from-emerald-300 to-sky-400 text-transparent bg-clip-text"
                  : ""
              }`}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 24, filter: "blur(8px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.6,
                delay: 0.25 + wordIndex * 0.12,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
            >
              {word}
            </motion.span>
            {wordIndex < titleWords.length - 1 ? " " : ""}
            </Fragment>
          ))}
        </h1>
        <motion.p {...fadeUp(0.9)} className="mt-4 text-center md:text-lg text-white/60">
          Full-stack developer shipping AI products end to end — from LLM integrations, RAG pipelines, and tool-calling agents to scalable APIs and polished frontends with Next.js, NestJS, and FastAPI.
        </motion.p>
      </div>
      <motion.div {...fadeUp(1.1)} className="flex flex-col md:flex-row md:justify-center items-center mt-8 gap-4">
        <button
          onClick={() => scrollToSection("projects")}
          className="inline-flex items-center justify-center w-full max-w-xs md:w-auto cursor-pointer gap-2 border border-white/15 px-6 h-12 rounded-xl
    transition-all duration-300 ease-in-out
    hover:bg-white/10
    hover:border-white/30
    active:scale-95"
        >
          <span className="font-semibold">Explore My Work</span>
          <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
        </button>

        <a
          href="/Muhammad_Arslan_Sarwar.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-full max-w-xs md:w-auto gap-2 border border-emerald-300/40 bg-emerald-300/10 text-emerald-200 px-6 h-12 rounded-xl font-semibold
    transition-all duration-300 ease-in-out
    hover:bg-emerald-300/20
    hover:border-emerald-300/70
    active:scale-95"
        >
          <span>📄</span>
          <span>View Resume</span>
        </a>

        <button
          onClick={() => window.open("https://www.linkedin.com/in/arslan-sarwar64/", "_blank")}
          className="inline-flex font-semibold cursor-pointer items-center justify-center w-full max-w-xs md:w-auto gap-2 border border-white bg-white text-gray-900 px-6 h-12 rounded-xl
    transition-all duration-300 ease-in-out
    hover:bg-white/90
    hover:shadow-lg
    active:scale-95"
        >
          <span>👋</span>
          <span>Let's Connect</span>
        </button>
      </motion.div>
      <motion.dl {...fadeUp(1.3)} className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-12 md:mt-16">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur px-4 py-5 text-center transition-colors duration-300 hover:border-emerald-300/30"
          >
            <dt className="sr-only">{stat.label}</dt>
            <dd className="font-serif text-3xl md:text-4xl bg-gradient-to-r from-emerald-300 to-sky-400 text-transparent bg-clip-text">
              {stat.value}
            </dd>
            <dd className="mt-1 text-xs md:text-sm text-white/50">{stat.label}</dd>
          </div>
        ))}
      </motion.dl>
    </div>
  </div>;
};
