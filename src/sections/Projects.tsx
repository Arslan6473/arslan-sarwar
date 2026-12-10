"use client";

import clasy from "@/assets/images/clasy.png";
import freshbox from "@/assets/images/freshbox.png";
import noorboutique from "@/assets/images/noorboutique.png";
import carfig from "@/assets/images/carfig.png";
import alvo from "@/assets/images/alvo.png";
import undiscoveredworld from "@/assets/images/undiscoveredworld.png";
import CheckBoxIcon from "@/assets/icons/check-circle.svg";
import ArrowUp from "@/assets/icons/arrow-up-right.svg";
import Image, { StaticImageData } from "next/image";
import Card from "@/components/Card";
import { Reveal } from "@/components/Reveal";
import { useI18n } from "@/components/Providers";
import { SectionHeading } from "@/components/SectionHeading";
import { Critter } from "@/components/Critter";
import { Magnetic } from "@/components/Magnetic";
import { Fragment, useState } from "react";

type ProjectKey = "clasy" | "alvo" | "noor" | "freshbox" | "carfig" | "uw48";
type Category = "ai" | "commerce" | "platforms";

const projects: { key: ProjectKey; company: string; year: string; link: string; image: StaticImageData; stack?: string[]; category: Category }[] = [
  { key: "clasy", company: "Clasy", year: "2025", link: "https://clasy.io", image: clasy, category: "ai", stack: ["Next.js", "Node.js", "LangChain", "RAG", "OpenAI", "Gemini"] },
  { key: "alvo", company: "Alvo Marketing", year: "2026", link: "https://alvo.marketing", image: alvo, category: "ai", stack: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "Trigger.dev", "Gemini"] },
  { key: "noor", company: "Noor Boutique", year: "2026", link: "https://noorboutique.vip/shop", image: noorboutique, category: "commerce", stack: ["Next.js", "React.js", "Node.js", "Tailwind CSS", "i18n (RTL)"] },
  { key: "freshbox", company: "FreshBox Pro", year: "2025", link: "https://freshbox-frontend.netlify.app/", image: freshbox, category: "commerce", stack: ["Next.js", "Node.js", "Material UI", "Stripe", "WebSockets", "MongoDB"] },
  { key: "carfig", company: "Carfig", year: "2026", link: "https://carfig.com", image: carfig, category: "platforms" },
  { key: "uw48", company: "Undiscovered World 48", year: "2025", link: "https://www.undiscoveredworld48.com/players", image: undiscoveredworld, category: "platforms" },
];

const PANDA = 100;
/** Paw height (held overhead) inside the panda's 64×84 viewBox, as a fraction of its width. */
const PAW = 0.15;
const PANDA_H = (PANDA * 84) / 64;

const ProjectCard = ({ project, index }: { project: (typeof projects)[number]; index: number }) => {
  const { t } = useI18n();
  const copy = t.projects.items[project.key];
  const [hover, setHover] = useState(false);
  return (
    <div
      className="relative flex-none w-[86vw] sm:w-[620px] lg:w-[820px]"
      style={{ paddingBottom: PANDA_H - PANDA * PAW, ["--o" as string]: `-${((index * 0.29) % 0.8).toFixed(2)}s` }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* two big pandas facing each other: left one walks forwards (row moves right), right one backwards */}
      <div className="panda-shadow absolute bottom-0 left-[34px] w-20 h-3 rounded-full bg-black blur-[3px]" />
      <div className="panda-shadow absolute bottom-0 right-[34px] w-20 h-3 rounded-full bg-black blur-[3px]" />
      <div className="panda-walk absolute bottom-1 left-6 pointer-events-none">
        <Critter variant={index} size={PANDA} carry walking facing={1} active={hover} />
      </div>
      <div className="panda-walk absolute bottom-1 right-6 pointer-events-none">
        <Critter variant={index + 3} size={PANDA} carry walking facing={-1} backward active={hover} />
      </div>
      <div className="carry-bob relative z-10">
        {/* every card is exactly the same size */}
        <Card className="relative z-10 h-[390px] lg:h-[430px] p-6 lg:p-9">
          <div className="grid h-full gap-6 sm:grid-cols-[1fr_230px] lg:grid-cols-[1fr_310px]">
            <div className="flex flex-col min-h-0 [&>*]:flex-none">
              <div className="eyebrow inline-flex gap-2 text-xs lg:text-sm">
                <span>{project.company}</span>
                <span>&bull;</span>
                <span className="font-mono">{project.year}</span>
              </div>
              <h3 className="font-serif text-2xl lg:text-[2rem] mt-2 leading-tight line-clamp-2">{copy.title}</h3>
              {copy.problem && <p className="mt-3 text-sm lg:text-base text-white/60 italic line-clamp-2">{copy.problem}</p>}
              <ul className="flex flex-col gap-2 mt-3">
                {copy.results.slice(0, 2).map((result) => (
                  <li key={result} className="flex gap-2 text-sm text-white/60">
                    <CheckBoxIcon className="size-5 flex-shrink-0 text-emerald-300" />
                    <span className="line-clamp-2">{result}</span>
                  </li>
                ))}
              </ul>
              <Magnetic className="inline-block w-full sm:w-auto mt-auto pt-4" strength={0.2}>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white text-gray-900 h-11 w-full sm:w-auto sm:px-5 rounded-xl font-semibold inline-flex items-center justify-center gap-2 transition-all duration-300 hover:bg-white/90 hover:shadow-md active:scale-95"
                >
                  <span>{t.projects.visit}</span>
                  <ArrowUp className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
                </a>
              </Magnetic>
            </div>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Visit"
              className="hidden sm:block relative min-h-0 overflow-hidden rounded-xl outline outline-1 outline-white/10"
            >
              <Image
                src={project.image}
                alt={copy.title}
                fill
                sizes="260px"
                className="object-cover object-left-top transition-transform duration-700 ease-out group-hover/card:scale-[1.05]"
              />
            </a>
          </div>
        </Card>
      </div>
    </div>
  );
};

export const ProjectsSection = () => {
  const { t } = useI18n();
  return (
    <section id="projects" className="pt-8 pb-16 lg:py-24">
      <div className="container">
        <SectionHeading eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.subtitle} />
      </div>

      {/* auto-moving procession, left → right; hover to pause */}
      <div dir="ltr" className="walk-row relative mt-12 md:mt-16 overflow-x-clip [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 dot-grid opacity-40 [mask-image:linear-gradient(to_bottom,transparent,black)]" />
        <div className="flex flex-none w-max gap-12 lg:gap-20 pr-12 lg:pr-20 pt-4 animate-move-right hover:[animation-play-state:paused]" style={{ animationDuration: `${projects.length * 9}s` }}>
          {[0, 1].map((dup) => (
            <Fragment key={dup}>
              {projects.map((p, i) => (
                <ProjectCard key={`${dup}-${p.key}`} project={p} index={i} />
              ))}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};
