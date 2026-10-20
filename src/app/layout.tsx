import type { Metadata } from "next";
import "./globals.css";
import { Inter, Calistoga } from "next/font/google";
import { twMerge } from "tailwind-merge";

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={twMerge(inter.variable, calistoga.variable, "bg-gray-900 font-sans text-white antialiased")}>{children}</body>
    </html>
  );
}
