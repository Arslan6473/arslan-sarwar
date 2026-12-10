"use client";

import Card from "@/components/Card";
import CheckCircleIcon from "@/assets/icons/check-circle.svg";
import ArrowUpRightIcon from "@/assets/icons/arrow-up-right.svg";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Critter } from "@/components/Critter";
import { useI18n } from "@/components/Providers";
import { SectionHeading } from "@/components/SectionHeading";

const jobsMeta = [
  {
    company: "OptimaGeeks",
    clients: [{ name: "Cuddle Clones" }, { name: "YapIt Marketing Hub", link: "https://alvo.marketing" }] as { name: string; link?: string }[],
    stack: ["Next.js", "NestJS", "FastAPI", "TypeScript", "PostgreSQL", "BullMQ", "Trigger.dev", "Docker", "AWS"],
  },
  { company: "Zysoftec", clients: [] as { name: string; link?: string }[], stack: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "LangChain", "OpenAI"] },
  { company: "Integer Array", clients: [] as { name: string; link?: string }[], stack: ["React.js", "Tailwind CSS", "Redux Toolkit", "Express.js", "MongoDB"] },
];

export const ExperienceSection = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { t } = useI18n();
  const workExperience = jobsMeta.map((meta, i) => ({ ...meta, ...t.experience.jobs[i], clients: meta.clients, clientsCopy: t.experience.jobs[i].clients }));
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  // a panda slides down the timeline with the glowing progress line
  const riderTop = useTransform(scaleY, (v) => `${Math.min(Math.max(v, 0), 1) * 100}%`);
  const [riderDone, setRiderDone] = useState(false);
  useMotionValueEvent(scaleY, "change", (v) => setRiderDone(v > 0.97));
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="experience" className="py-20 lg:py-28">
      <div className="container">
        <SectionHeading eyebrow={t.experience.eyebrow} title={t.experience.title} subtitle={t.experience.subtitle} />
        <div ref={timelineRef} className="relative mt-10 md:mt-20 max-w-4xl mx-auto">
          <div className="absolute start-[11px] md:start-[15px] top-2 bottom-2 w-0.5 bg-white/10" />
          <motion.div
            aria-hidden
            style={{ scaleY: shouldReduceMotion ? 1 : scaleY }}
            className="absolute start-[11px] md:start-[15px] top-2 bottom-2 w-0.5 origin-top bg-gradient-to-b from-emerald-300 to-sky-400 shadow-[0_0_12px] shadow-emerald-300/50"
          />
          <div aria-hidden className="absolute start-[11px] md:start-[15px] top-2 bottom-2 w-0.5 z-20 pointer-events-none">
            <motion.div
              style={{ top: shouldReduceMotion ? "0%" : riderTop }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <Critter variant={2} size={34} mood={riderDone ? "cheer" : "curious"} look={{ x: 0, y: 0.8 }} />
            </motion.div>
          </div>
          <div className="flex flex-col gap-16 md:gap-20">
            {workExperience.map((job, jobIndex) => (
              <div
                key={job.company}
                className="relative ps-10 md:ps-16"
                onMouseEnter={() => setHovered(jobIndex)}
                onMouseLeave={() => setHovered(null)}
              >
                <motion.div
                  initial={shouldReduceMotion ? { scale: 1 } : { scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.15 }}
                  className="absolute start-0 top-8 size-6 md:size-8 rounded-full bg-gradient-to-r from-emerald-300 to-sky-400 flex items-center justify-center"
                >
                  <div className="size-2.5 md:size-3 rounded-full bg-gray-900" />
                  {jobIndex === 0 && (
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-300 to-sky-400 animate-ping [animation-duration:2.5s] -z-10" />
                  )}
                </motion.div>
                <motion.div
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: 48, filter: "blur(6px)" }
                  }
                  whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="relative group/exp"
                >
                  {/* a panda peeking over the top edge of every card; waves on hover */}
                  <div className="absolute -top-[42px] end-8 md:end-12 z-0 transition-transform duration-500 ease-out group-hover/exp:-translate-y-2 pointer-events-none">
                    <Critter
                      variant={[6, 1, 5][jobIndex % 3]}
                      size={48}
                      mood={hovered === jobIndex ? "cheer" : "curious"}
                      active={hovered === jobIndex}
                      look={hovered === jobIndex ? undefined : { x: -0.6, y: 0.6 }}
                    />
                  </div>
                  <Card className="relative z-10 px-8 py-8 md:px-10 md:py-10 transition-all duration-500 group-hover/exp:-translate-y-1 group-hover/exp:shadow-[0_30px_60px_-30px_rgb(var(--em300)/0.35)]">
                    {/* gradient accent along the top and a big faint index number */}
                    <div aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-300 via-sky-400 to-emerald-300 bg-[length:200%_100%] animate-gradient-shift opacity-70" />
                    <span aria-hidden className="absolute end-6 bottom-2 font-serif text-[7rem] leading-none text-white/[0.035] select-none pointer-events-none">
                      {String(jobIndex + 1).padStart(2, "0")}
                    </span>
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-2xl md:text-3xl">{job.role}</h3>
                        <p className="mt-1 text-white/60 text-sm md:text-base font-medium">
                          {job.company} &bull; {job.location}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-2 self-start rounded-full bg-white/5 px-3 py-1.5 outline outline-1 outline-white/10 md:mt-1">
                        {jobIndex === 0 && (
                          <span className="relative flex size-2">
                            <span className="absolute inset-0 rounded-full bg-emerald-300 animate-ping" />
                            <span className="relative size-2 rounded-full bg-emerald-300" />
                          </span>
                        )}
                        <span className="bg-gradient-to-r from-emerald-300 to-sky-400 text-transparent bg-clip-text uppercase text-xs md:text-sm font-mono font-bold tracking-widest whitespace-nowrap">
                          {job.period}
                        </span>
                      </div>
                    </div>
                    <hr className="border-t-2 border-white/5 mt-4 md:mt-5" />
                    <ul className="flex flex-col gap-4 mt-4 md:mt-5">
                      {job.achievements.map((achievement, ai) => (
                        <motion.li
                          key={achievement}
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-60px" }}
                          transition={{ duration: 0.45, delay: 0.3 + ai * 0.08 }}
                          className="flex gap-2 text-sm md:text-base text-white/60"
                        >
                          <CheckCircleIcon className="size-5 md:size-6 flex-shrink-0 text-emerald-300" />
                          <span>{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                    {job.clients.length > 0 && (
                      <div className="grid gap-4 mt-6 md:grid-cols-2">
                        {job.clients.map((project, ci) => ({ ...project, ...job.clientsCopy[ci] })).map((project) => (
                          <div
                            key={project.name}
                            className="rounded-2xl bg-white/[0.03] p-5 outline outline-2 -outline-offset-2 outline-white/10 transition-colors duration-300 hover:outline-emerald-300/30"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h4 className="font-semibold text-white">{project.name}</h4>
                                <p className="text-xs uppercase tracking-wider font-bold mt-1 bg-gradient-to-r from-emerald-300 to-sky-400 text-transparent bg-clip-text">
                                  {project.tagline}
                                </p>
                              </div>
                              {project.link && (
                                <a
                                  href={project.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Visit ${project.name}`}
                                  className="flex-shrink-0 inline-flex items-center justify-center size-8 rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-white hover:text-gray-900"
                                >
                                  <ArrowUpRightIcon className="size-4" />
                                </a>
                              )}
                            </div>
                            <ul className="flex flex-col gap-2 mt-3">
                              {project.points.map((point) => (
                                <li key={point} className="text-sm text-white/50 leading-relaxed">
                                  {point}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="flex flex-wrap gap-3 mt-6">
                      {job.stack.map((tech) => (
                        <span
                          key={tech}
                          className="chip transition-transform duration-300 hover:-translate-y-0.5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
