import type { Metadata } from "next";
import Link from "next/link";
import { BIOLOGY_CATEGORIES } from "@/content/biology/categories";
import { BIOLOGY_CALCULATORS, BIOLOGY_CALCULATOR_COUNT } from "@/content/biology/calculators";

export const metadata: Metadata = {
  title: "Biology Hub & Science OS | ScienceCalcHub",
  description:
    "Explore 108+ interactive Biology calculators, lab prep tools, physiology references, and human-touch study articles on ScienceCalcHub.",
  alternates: { canonical: "/biology" },
};

export default function BiologyHubPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"Biology Hub & Science OS | ScienceCalcHub","url":"https://sciencecalchub.com/biology"}) }} />
      <section className="rounded-3xl border border-emerald-200/70 bg-white/75 p-8 shadow-sm backdrop-blur dark:border-emerald-900/50 dark:bg-slate-900/70">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
          ScienceCalcHub Operating System • Biology Branch
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Biology Calculators, Lab Prep & Study Guides
        </h1>
        <p className="mt-3 max-w-3xl text-base text-slate-600 dark:text-slate-300">
          Built alongside Physics, Chemistry, and Laboratory tools without altering existing AI or header workflows.
          Includes {BIOLOGY_CALCULATOR_COUNT} validated calculators across 6 core tracks plus editorial notes in /articles/biology.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/biology-calculators"
            className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Browse All {BIOLOGY_CALCULATOR_COUNT} Biology Calculators
          </Link>
          <Link
            href="/articles/biology"
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            Biology Articles Hub
          </Link>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {BIOLOGY_CATEGORIES.map((cat) => {
          const count = BIOLOGY_CALCULATORS.filter((c) => c.category === cat.slug).length;
          return (
            <div
              key={cat.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/80 p-6 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
            >
              <div>
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {count} Calculators
                </div>
                <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">{cat.title}</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{cat.description}</p>
                {cat.disclaimer ? (
                  <p className="mt-3 rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs text-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
                    {cat.disclaimer}
                  </p>
                ) : null}
              </div>
              <Link
                href={`/biology-calculators?category=${cat.slug}`}
                className="mt-5 inline-flex items-center text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
              >
                Open {cat.shortTitle} tools →
              </Link>
            </div>
          );
        })}
      </section>
    </main>
  );
}
