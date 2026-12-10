"use client";

import StartIcon from "@/assets/icons/star.svg";
import { Fragment } from "react";
import { useI18n } from "@/components/Providers";

export const TapeSection = () => {
  const { t } = useI18n();
  return (
    <div dir="ltr" className="py-16 lg:py-24 overflow-x-clip relative">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 rotate-3 bg-gray-800 outline outline-1 outline-white/10 -mx-1 py-3 opacity-70">
        <div className="flex">
          <div className="flex flex-none gap-4 pr-4 animate-move-right [animation-duration:45s]">
            {[0, 1].map((idx) => (
              <Fragment key={idx}>
                {t.tape.map((word) => (
                  <div key={word} className="inline-flex gap-4 items-center">
                    <span className="text-white/50 uppercase font-mono font-bold text-xs">{word}</span>
                    <span className="text-white/30">✦</span>
                  </div>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
      <div className="relative bg-gradient-to-r from-emerald-300 to-sky-400 -rotate-3 -mx-1 shadow-xl shadow-emerald-300/20">
        <div className="flex">
          <div className="flex flex-none gap-4 py-3 pr-4 animate-move-left [animation-duration:35s]">
            {[0, 1].map((idx) => (
              <Fragment key={idx}>
                {t.tape.map((word) => (
                  <div key={word} className="inline-flex gap-4 items-center">
                    <span className="text-onaccent uppercase font-extrabold text-sm">{word}</span>
                    <StartIcon className="size-6 text-onaccent -rotate-12" />
                  </div>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
