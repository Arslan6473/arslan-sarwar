import type { Metadata } from "next";
import "./globals.css";
import { Inter, Calistoga, JetBrains_Mono, Noto_Nastaliq_Urdu } from "next/font/google";
import { twMerge } from "tailwind-merge";
import { Providers } from "@/components/Providers";
import { CustomCursor } from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Muhammad Arslan Sarwar | AI Full-Stack Developer",
  description: "Portfolio of Muhammad Arslan Sarwar — a full-stack developer building AI-powered products with React.js, Next.js, Node.js, NestJS, FastAPI, LangChain, and RAG.",
  keywords: ["Muhammad Arslan Sarwar", "Full Stack Developer", "AI Developer", "Next.js", "NestJS", "FastAPI", "LangChain", "RAG", "React", "Node.js", "Lahore"],
  authors: [{ name: "Muhammad Arslan Sarwar", url: "https://github.com/Arslan6473" }],
  openGraph: {
    title: "Muhammad Arslan Sarwar | AI Full-Stack Developer",
    description: "Building AI-powered products end to end — LLM integrations, RAG pipelines, scalable APIs, and polished frontends.",
    url: "https://arslan-sarwar-dev.vercel.app",
    siteName: "Muhammad Arslan Sarwar",
    type: "website",
  },
};

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const calistoga = Calistoga({ subsets: ["latin"], variable: "--font-serif", weight: "400" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const urdu = Noto_Nastaliq_Urdu({ subsets: ["arabic"], variable: "--font-urdu", weight: ["400", "700"] });

// Runs before paint so there is no flash of the wrong theme / direction.
const bootScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.classList.add(t);var l=localStorage.getItem('locale');if(l==='ur'){document.documentElement.lang='ur';document.documentElement.dir='rtl'}}catch(e){document.documentElement.classList.add('dark')}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className={twMerge(inter.variable, calistoga.variable, mono.variable, urdu.variable, "font-sans antialiased")}>
        <Providers>
          <CustomCursor />
          {children}
        </Providers>
      </body>
    </html>
  );
}
