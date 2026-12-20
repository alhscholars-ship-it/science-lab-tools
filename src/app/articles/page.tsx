import type { Metadata } from "next";
import Link from "next/link";
import { BIOLOGY_ARTICLE_COUNT } from "@/content/articles/biology/registry";

export const metadata: Metadata = {
  title: "Science Articles & Study Guides | ScienceCalc",
  description:
    "Editorial science articles, worked examples, common exam mistakes, and lab guides separated from interactive calculators.",
  alternates: { canonical: "/articles" },
};

export default function ArticlesHubPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"Science Articles & Study Guides | ScienceCalcHub","url":"https://sciencecalchub.com/articles"}) }} />
      <section className="rounded-3xl border border-slate-200/80 bg-white/80 p-8 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
          Editorial & Study Section
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
          ScienceCalcHub Articles & Concept Guides
        </h1>
        <p className="mt-3 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
          Dedicated reading hub separated from calculator tools. Each guide pairs real-world examples, board/university exam tips,
          and common mistakes with direct calculator links.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <Link
          href="/articles/biology"
          className="rounded-2xl border border-emerald-300/80 bg-emerald-50/60 p-6 transition hover:border-emerald-500 dark:border-emerald-900 dark:bg-emerald-950/30"
        >
          <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            {BIOLOGY_ARTICLE_COUNT} Guides Live
          </div>
          <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">Biology Articles</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Genetics, molecular biology, microscopy, physiology reference, ecology, and enzyme kinetics guides.
          </p>
        </Link>

        <Link
          href="/formulas"
          className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 transition hover:border-slate-400 dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div className="text-xs font-semibold text-slate-500">Reference Library</div>
          <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">Physics & Chemistry Formulas</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Existing formula sheets and guides across mechanics, thermodynamics, and stoichiometry.
          </p>
        </Link>

        <Link
          href="/lab-reports"
          className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 transition hover:border-slate-400 dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div className="text-xs font-semibold text-slate-500">Bench Notes</div>
          <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">Lab Reports & Methods</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Formatting, uncertainty analysis, and printable A4 templates in /studio.
          </p>
        </Link>
      </section>
    </main>
  );
}
