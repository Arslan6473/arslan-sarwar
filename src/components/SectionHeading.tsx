"use client";

import { Reveal } from "@/components/Reveal";
import { ScrambleText } from "@/components/ScrambleText";

export const SectionHeading = ({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) => (
  <Reveal>
    <div className="flex justify-center items-center">
      <ScrambleText text={eyebrow} className="eyebrow font-mono" />
    </div>
    <h2 className="font-serif text-3xl text-center mt-6 md:text-5xl">{title}</h2>
    <p className="text-center text-white/60 mt-4 md:text-lg lg:text-xl max-w-md mx-auto">{subtitle}</p>
  </Reveal>
);
