"use client";

import Card from "@/components/Card";
import Starticon from "@/assets/icons/star.svg";
import { Reveal } from "@/components/Reveal";
import { useI18n } from "@/components/Providers";
import { SectionHeading } from "@/components/SectionHeading";
import { CritterMarquee, MarqueeItem } from "@/components/CritterMarquee";
import { IconType } from "react-icons";
import { FaAws, FaDocker, FaNodeJs, FaPython, FaReact, FaStripe, FaVuejs } from "react-icons/fa";
import { RiFirebaseFill, RiSupabaseFill, RiTailwindCssFill } from "react-icons/ri";
import {
  SiExpress, SiFastapi, SiFlask, SiFramer, SiGooglecloud, SiGooglegemini, SiLangchain, SiMongodb, SiMysql, SiNestjs,
  SiNextdotjs, SiOpenai, SiPerplexity, SiPostgresql, SiPrisma, SiReactquery, SiRedux, SiShadcnui, SiTypescript, SiVercel,
  SiClaude, SiShopify, SiGithubactions,
} from "react-icons/si";
import { TbBrandReactNative, TbVectorTriangle, TbTool, TbDatabaseSearch, TbPrompt, TbStack2, TbPuzzle } from "react-icons/tb";

type Skill = { name: string; icon: IconType };
const slug = { ai: "ai/llm", frontend: "web/ui", backend: "api/server", cloud: "cloud/data" } as const;

const groups: Record<"ai" | "frontend" | "backend" | "cloud", Skill[]> = {
  ai: [
    { name: "LangChain", icon: SiLangchain },
    { name: "RAG Pipelines", icon: TbDatabaseSearch },
    { name: "Tool Calling", icon: TbTool },
    { name: "OpenAI API", icon: SiOpenai },
    { name: "Gemini", icon: SiGooglegemini },
    { name: "Claude", icon: SiClaude },
    { name: "Perplexity", icon: SiPerplexity },
    { name: "Vector DBs", icon: TbVectorTriangle },
    { name: "Prompt Engineering", icon: TbPrompt },
    { name: "Agno Agents", icon: TbStack2 },
  ],
  frontend: [
    { name: "React.js", icon: FaReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "TypeScript", icon: SiTypescript },
    { name: "React Native", icon: TbBrandReactNative },
    { name: "Vue.js", icon: FaVuejs },
    { name: "Redux Toolkit", icon: SiRedux },
    { name: "TanStack Query", icon: SiReactquery },
    { name: "Tailwind CSS", icon: RiTailwindCssFill },
    { name: "shadcn/ui", icon: SiShadcnui },
    { name: "Framer Motion", icon: SiFramer },
  ],
  backend: [
    { name: "Node.js", icon: FaNodeJs },
    { name: "NestJS", icon: SiNestjs },
    { name: "Express.js", icon: SiExpress },
    { name: "FastAPI", icon: SiFastapi },
    { name: "Python", icon: FaPython },
    { name: "Flask", icon: SiFlask },
    { name: "BullMQ", icon: TbStack2 },
    { name: "Stripe", icon: FaStripe },
    { name: "Shopify Webhooks", icon: SiShopify },
    { name: "Browser Extensions", icon: TbPuzzle },
  ],
  cloud: [
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "MongoDB", icon: SiMongodb },
    { name: "MySQL", icon: SiMysql },
    { name: "Prisma", icon: SiPrisma },
    { name: "Docker", icon: FaDocker },
    { name: "AWS", icon: FaAws },
    { name: "Google Cloud", icon: SiGooglecloud },
    { name: "Firebase", icon: RiFirebaseFill },
    { name: "Supabase", icon: RiSupabaseFill },
    { name: "Vercel", icon: SiVercel },
    { name: "GitHub Actions", icon: SiGithubactions },
  ],
};

export const SkillsSection = () => {
  const { t } = useI18n();

  const tabs = (Object.keys(groups) as (keyof typeof groups)[]).map((key) => ({
    key,
    label: t.skills.tabs[key],
    items: groups[key].map(
      (s, i): MarqueeItem => ({
        key: s.name,
        icon: <s.icon />,
        name: s.name,
        badge: `#${String(i + 1).padStart(2, "0")}`,
        meta: slug[key],
        metaRight: "▿ prod",
      })
    ),
  }));

  return (
    <section id="skills" className="py-20 lg:py-28">
      <div className="container">
        <SectionHeading eyebrow={t.skills.eyebrow} title={t.skills.title} subtitle={t.skills.subtitle} />
      </div>

      <Reveal className="mt-10 md:mt-16">
        <CritterMarquee tabs={tabs} />
      </Reveal>

      <div className="container">
        <Reveal className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8">
          <Card className="md:col-span-3 p-6 md:p-8 transition-all duration-300 hover:-translate-y-1">
            <div className="inline-flex items-center gap-2">
              <Starticon className="size-8 text-emerald-300" />
              <h3 className="font-serif text-2xl">{t.skills.education.title}</h3>
            </div>
            <p className="mt-4 font-semibold">{t.skills.education.degree}</p>
            <p className="text-white/60 text-sm md:text-base mt-1">{t.skills.education.school}</p>
            <div className="flex flex-wrap gap-3 mt-4 text-sm font-semibold">
              <span className="eyebrow font-mono">{t.skills.education.period}</span>
              <span className="text-white/40">&bull;</span>
              <span className="text-white/70 font-mono">GPA 3.12</span>
            </div>
          </Card>
          <Card className="md:col-span-2 p-6 md:p-8 transition-all duration-300 hover:-translate-y-1">
            <div className="inline-flex items-center gap-2">
              <Starticon className="size-8 text-emerald-300" />
              <h3 className="font-serif text-2xl">{t.skills.languages.title}</h3>
            </div>
            <ul className="mt-4 flex flex-col gap-3">
              {t.skills.languages.items.map((l) => (
                <li key={l.name} className="flex items-center justify-between gap-4">
                  <span className="font-semibold">{l.name}</span>
                  <span className="text-sm text-white/60">{l.level}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </div>
    </section>
  );
};
