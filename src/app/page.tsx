import { calculators } from "@/content/calculators/registry";
import type { Metadata } from "next";
import Link from "next/link";
import FlagshipHomeClient from "@/components/FlagshipHomeClient";
import AdvanceToolsSection from "@/components/home/AdvanceToolsSection";
import { BIOLOGY_CATEGORIES } from "@/content/biology/categories";
import { BIOLOGY_CALCULATOR_COUNT } from "@/content/biology/calculators";
import { BIOLOGY_ARTICLE_COUNT } from "@/content/articles/biology/registry";

export const metadata: Metadata = {
  title: "Free Science Calculators, Biology OS & Lab Solver | ALH Science Hub",
  description:
    "200+ free chemistry, physics, biology, and lab calculators with step-by-step worked examples, formulas, experiment planners, and printable PDF lab report templates.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Free Science Calculators, Biology OS & Lab Solver | ALH Science Hub",
    description:
      "Solve chemistry, physics, biology, and lab calculations instantly with step-by-step workings, worked examples, and printable lab templates.",
    url: "https://sciencecalchub.com/",
    siteName: "ALH Science Hub",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Science Calculators, Biology OS & Lab Solver",
    description:
      "200+ interactive science calculators with step-by-step workings, formula guides, and printable lab templates.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "ALH Science Hub",
  applicationCategory: "EducationalApplication",
  url: "https://sciencecalchub.com"
};

export default function HomePage() {
  const totalTools = calculators.length + BIOLOGY_CALCULATOR_COUNT;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FlagshipHomeClient totalCalculators={totalTools} />

      <AdvanceToolsSection coreCalculatorCount={calculators.length} biologyCalculatorCount={BIOLOGY_CALCULATOR_COUNT} />

      <section
        id="biology-os"
        aria-label="Biology Operating System — 1st Priority Branch"
        className="mx-auto mt-6 mb-10 max-w-6xl px-4 sm:px-6"
      >
        <div className="rounded-3xl border border-emerald-400/40 bg-slate-900/75 p-6 shadow-xl backdrop-blur-md sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-emerald-500/20 pb-5">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
                01 • Primary Track • Biology Operating System
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {BIOLOGY_CALCULATOR_COUNT} Biology Calculators &amp; {BIOLOGY_ARTICLE_COUNT} Full Articles
              </h2>
              <p className="text-sm text-slate-300">
                Dedicated separate system alongside {calculators.length} Physics, Chemistry &amp; Lab tools (
                <span className="font-semibold text-white">{totalTools} total tools</span>). Har tool ke
                saath interactive solver, worked derivations, and full study articles included.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/biology"
                className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600"
              >
                Biology Hub
              </Link>
              <Link
                href="/biology-calculators"
                className="rounded-xl border border-emerald-400/40 bg-slate-950/60 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition hover:bg-slate-800/80"
              >
                {BIOLOGY_CALCULATOR_COUNT} Bio Calculators
              </Link>
              <Link
                href="/articles/biology"
                className="rounded-xl border border-slate-600/70 bg-slate-950/60 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:bg-slate-800/80"
              >
                {BIOLOGY_ARTICLE_COUNT} Bio Articles
              </Link>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BIOLOGY_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/biology-calculators?category=${cat.slug}`}
                className="group rounded-2xl border border-slate-700/70 bg-slate-950/55 p-4 transition hover:border-emerald-400/60"
              >
                <div className="flex items-center justify-between text-xs font-semibold text-emerald-300">
                  <span>{cat.shortTitle}</span>
                  <span className="transition group-hover:translate-x-0.5">→</span>
                </div>
                <div className="mt-1 text-sm font-bold text-white">{cat.title}</div>
                <p className="mt-1 line-clamp-2 text-xs text-slate-400">{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sr-only" aria-label="Primary science navigation and heading">
        <h1>Build the reasoning behind your science work.</h1>
        <Link href="/biology">Biology Hub</Link>
        <Link href="/biology-calculators">Biology Calculators</Link>
        <Link href="/articles/biology">Biology Articles</Link>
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
