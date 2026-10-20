"use client";

import Card from "@/components/Card";
import Starticon from "@/assets/icons/star.svg";
import { Reveal } from "@/components/Reveal";
import { motion, useReducedMotion } from "framer-motion";

const skillGroups = [
  {
    title: "AI & LLMs",
    emoji: "🧠",
    skills: ["LangChain", "Agno", "RAG", "Tool Calling", "OpenAI API", "Gemini", "Perplexity", "Flux", "Vector Databases", "Prompt Engineering"],
  },
  {
    title: "Frontend",
    emoji: "🎨",
    skills: ["React.js", "Next.js", "React Native", "Vue.js", "Redux Toolkit", "TanStack Query", "Tailwind CSS", "Material UI", "shadcn/ui", "Framer Motion"],
  },
  {
    title: "Backend",
    emoji: "⚙️",
    skills: ["Node.js", "NestJS", "Express.js", "FastAPI", "Flask", "REST APIs", "BullMQ", "Trigger.dev", "Browser Extensions"],
  },
  {
    title: "Databases",
    emoji: "🗄️",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Prisma", "TypeORM", "Mongoose"],
  },
  {
    title: "Cloud & DevOps",
    emoji: "☁️",
    skills: ["AWS", "Google Cloud", "Firebase", "Supabase", "DigitalOcean Spaces", "Docker", "Vercel", "GitHub Actions"],
  },
  {
    title: "Integrations & Security",
    emoji: "🔌",
    skills: ["Shopify Webhooks", "Stripe", "Twilio", "SendGrid", "ShipStation", "Tavily", "Wolfram Alpha", "JWT", "RBAC", "Casbin", "OAuth"],
  },
];

export const SkillsSection = () => {
  const shouldReduceMotion = useReducedMotion();
  return (
    <section id="skills" className="py-20 lg:py-28">
      <div className="container">
        <Reveal>
          <div className="flex justify-center items-center">
            <p className="uppercase font-bold tracking-widest bg-gradient-to-r from-emerald-300 to-sky-400 text-transparent bg-clip-text">
              Technical Skills
            </p>
          </div>
          <h2 className="font-serif text-3xl text-center mt-6 md:text-5xl">
            What I Work With
          </h2>
          <p className="text-center text-white/60 mt-4 md:text-lg lg:text-xl max-w-md mx-auto">
            JavaScript, TypeScript, and Python across the full stack — with AI
            at the core.
          </p>
        </Reveal>
        <div className="mt-10 md:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -80px 0px" }}
              transition={{ duration: 0.6, delay: (groupIndex % 3) * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              <Card className="h-full p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:after:outline-emerald-300/40">
                <div className="flex items-center gap-3">
                  <span className="text-2xl" aria-hidden>{group.emoji}</span>
                  <h3 className="font-serif text-2xl">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2 mt-5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-sm font-medium text-white/70 px-3 py-1 rounded-full bg-white/5 outline outline-1 outline-white/10 transition-colors duration-300 hover:text-emerald-200 hover:outline-emerald-300/40"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
        <Reveal className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8">
          <Card className="md:col-span-3 p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:after:outline-emerald-300/40">
            <div className="inline-flex items-center gap-2">
              <Starticon className="size-8 text-emerald-300" />
              <h3 className="font-serif text-2xl">Education</h3>
            </div>
            <p className="mt-4 font-semibold">Bachelor of Information Technology (BS IT)</p>
            <p className="text-white/60 text-sm md:text-base mt-1">
              Islamia University of Bahawalpur, Punjab, Pakistan
            </p>
            <div className="flex flex-wrap gap-3 mt-4 text-sm font-semibold">
              <span className="bg-gradient-to-r from-emerald-300 to-sky-400 text-transparent bg-clip-text uppercase tracking-widest">
                Nov 2020 — Jun 2024
              </span>
              <span className="text-white/40">&bull;</span>
              <span className="text-white/70">GPA 3.12</span>
            </div>
          </Card>
          <Card className="md:col-span-2 p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:after:outline-emerald-300/40">
            <div className="inline-flex items-center gap-2">
              <Starticon className="size-8 text-emerald-300" />
              <h3 className="font-serif text-2xl">Languages</h3>
            </div>
            <ul className="mt-4 flex flex-col gap-3">
              <li className="flex items-center justify-between gap-4">
                <span className="font-semibold">Urdu</span>
                <span className="text-sm text-white/60">Native</span>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span className="font-semibold">English</span>
                <span className="text-sm text-white/60">Professional</span>
              </li>
            </ul>
          </Card>
        </Reveal>
      </div>
    </section>
  );
};
