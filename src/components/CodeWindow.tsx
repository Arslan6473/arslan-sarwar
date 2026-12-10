"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Each line is a list of [text, colorClass] tokens.
type Tok = [string, string];
const K = "text-fuchsia-400", S = "text-amber-300", P = "text-sky-400", C = "text-white/35", F = "text-emerald-300", D = "text-white/80";

const lines: Tok[][] = [
  [["const ", K], ["arslan", P], [" = {", D]],
  [["  role", D], [": ", D], ['"AI Full-Stack Developer"', S], [",", D]],
  [["  stack", D], [": [", D], ['"Next.js"', S], [", ", D], ['"NestJS"', S], [", ", D], ['"FastAPI"', S], ["],", D]],
  [["  ai", D], [": [", D], ['"LangChain"', S], [", ", D], ['"RAG"', S], [", ", D], ['"Agents"', S], ["],", D]],
  [["  status", D], [": ", D], ['"open_to_work"', S], [",", D]],
  [["};", D]],
  [["", D]],
  [["await ", K], ["arslan", P], [".", D], ["ship", F], ["(yourIdea);", D], [" // 🚀", C]],
];

const totalChars = lines.reduce((n, l) => n + l.reduce((m, [t]) => m + t.length, 0) + 1, 0);

/** Editor window that types out a snippet, pauses, then loops. */
export const CodeWindow = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-40px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? totalChars : 0);

  useEffect(() => {
    if (reduce) return setN(totalChars);
    if (!inView) return;
    const id = setInterval(() => setN((v) => (v >= totalChars + 60 ? 0 : v + 1)), 38);
    return () => clearInterval(id);
  }, [inView, reduce]);

  let budget = n;
  return (
    <div ref={ref} dir="ltr" className="rounded-2xl bg-gray-950/80 backdrop-blur outline outline-1 outline-white/10 shadow-2xl shadow-emerald-300/10 overflow-hidden text-left">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
        <span className="size-3 rounded-full bg-rose-400" />
        <span className="size-3 rounded-full bg-amber-300" />
        <span className="size-3 rounded-full bg-emerald-400" />
        <span className="ml-3 font-mono text-xs text-white/40">arslan.ts</span>
      </div>
      <pre className="font-mono text-[12px] md:text-sm leading-6 p-4 md:p-5 min-h-[230px] md:min-h-[245px] overflow-x-auto">
        {lines.map((line, li) => {
          const lineLen = line.reduce((m, [t]) => m + t.length, 0) + 1;
          const visible = budget > 0;
          const showCaret = budget > 0 && budget <= lineLen;
          const nodes = line.map(([text, cls], ti) => {
            const take = Math.max(0, Math.min(text.length, budget));
            budget -= take;
            return take ? <span key={ti} className={cls}>{text.slice(0, take)}</span> : null;
          });
          budget -= 1;
          return (
            <div key={li} className={visible ? "" : "opacity-0"}>
              <span className="inline-block w-6 text-white/20 select-none">{li + 1}</span>
              {nodes}
              {(showCaret || (n >= totalChars && li === lines.length - 1)) && (
                <span className="inline-block w-2 h-4 align-middle bg-emerald-300 ml-0.5 animate-blink" />
              )}
            </div>
          );
        })}
      </pre>
    </div>
  );
};
