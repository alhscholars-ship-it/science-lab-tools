import { calculators } from "@/content/calculators/registry";
import type { Metadata } from "next";
import Link from "next/link";
import FlagshipHomeClient from "@/components/FlagshipHomeClient";

import { BIOLOGY_CALCULATOR_COUNT } from "@/content/biology/calculators";
import { BIOLOGY_ARTICLE_COUNT } from "@/content/articles/biology/registry";

export const metadata: Metadata = {
  title: "ALH Science Hub — Interactive Calculators, Formulas & Lab Workspace",
  description:
    "Solve chemistry, physics, and lab calculations with step-by-step reasoning, formula guides, experiment planning, and printable lab report templates.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "ALH Science Hub",
  applicationCategory: "EducationalApplication",
  url: "https://sciencecalchub.com"
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FlagshipHomeClient totalCalculators={calculators.length + BIOLOGY_CALCULATOR_COUNT} />
      <section
        aria-label="Biology Operating System"
        className="mx-auto my-10 max-w-6xl px-4 sm:px-6"
      >
        <div className="rounded-3xl border border-emerald-400/30 bg-slate-900/60 p-6 shadow-lg backdrop-blur-md sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
                New Branch • Biology Operating System
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {BIOLOGY_CALCULATOR_COUNT} Biology Calculators &amp; {BIOLOGY_ARTICLE_COUNT} Study Guides
              </h2>
              <p className="text-sm text-slate-300">
                Genetics, Molecular Biology &amp; PCR Lab Prep, Cell Microscopy, Human Physiology Reference,
                Ecology &amp; Population Dynamics, and Enzyme Kinetics — all integrated into the{" "}
                <span className="font-semibold text-white">
                  {calculators.length + BIOLOGY_CALCULATOR_COUNT} total tools
                </span>{" "}
                platform.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/biology"
                className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
              >
                Open Biology Hub
              </Link>
              <Link
                href="/biology-calculators"
                className="rounded-xl border border-emerald-400/40 bg-slate-950/50 px-5 py-2.5 text-sm font-semibold text-emerald-200 transition hover:bg-slate-800/70"
              >
                All {BIOLOGY_CALCULATOR_COUNT} Bio Tools
              </Link>
              <Link
                href="/articles/biology"
                className="rounded-xl border border-slate-600/70 bg-slate-950/50 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-slate-800/70"
              >
                {BIOLOGY_ARTICLE_COUNT} Bio Articles
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="sr-only" aria-label="Primary science navigation and heading">
        <h1>Build the reasoning behind your science work.</h1>
        <Link href="/calculators">Calculators</Link>
        <Link href="/formulas">Formulas</Link>
        <Link href="/lab-reports">Lab Reports</Link>
        <Link href="/experiment-lab">Experiment Lab</Link>
        <Link href="/studio">Solver Studio</Link>
        <Link href="/templates">Templates</Link>
        <Link href="/ai-tools">AI Tools</Link>
      </section>
    </>
  );
}
