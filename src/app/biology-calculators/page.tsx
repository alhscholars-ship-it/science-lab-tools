import type { Metadata } from "next";
import Link from "next/link";
import { BIOLOGY_CATEGORIES } from "@/content/biology/categories";
import { BIOLOGY_CALCULATORS, BIOLOGY_CALCULATOR_COUNT } from "@/content/biology/calculators";

export const metadata: Metadata = {
  title: "Biology Calculators",
  description:
    "Searchable directory of genetics, molecular biology, microscopy, physiology reference, ecology, and biochemistry calculators.",
  alternates: { canonical: "/biology-calculators" },
};

export default async function BiologyCalculatorsDirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const activeCategory = BIOLOGY_CATEGORIES.find((c) => c.slug === category);
  const items = activeCategory
    ? BIOLOGY_CALCULATORS.filter((c) => c.category === activeCategory.slug)
    : BIOLOGY_CALCULATORS;

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"All <BIOLOGY_CALCULATOR_COUNT> Biology Calculators | ScienceCalcHub","url":"https://sciencecalchub.com/biology-calculators"}) }} />
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
          Biology Directory ({items.length} shown of {BIOLOGY_CALCULATOR_COUNT})
        </p>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          {activeCategory ? activeCategory.title : "Biology Calculators Directory"}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {activeCategory ? activeCategory.description : "Every calculator includes formula validation, units, steps, FAQs, and study links."}
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        <Link
          href="/biology-calculators"
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
            !activeCategory ? "bg-emerald-700 text-white" : "bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
          }`}
        >
          All ({BIOLOGY_CALCULATOR_COUNT})
        </Link>
        {BIOLOGY_CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/biology-calculators?category=${cat.slug}`}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
              activeCategory?.slug === cat.slug
                ? "bg-emerald-700 text-white"
                : "bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            {cat.shortTitle}
          </Link>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((calc) => (
          <Link
            key={calc.slug}
            href={`/biology-calculators/${calc.slug}`}
            className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 transition hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900/70"
          >
            <div className="flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-400">
              <span>{calc.level}</span>
              <span className="font-mono">{calc.formulaDisplay.slice(0, 24)}</span>
            </div>
            <h2 className="mt-2 text-base font-bold text-slate-900 dark:text-white">{calc.name}</h2>
            <p className="mt-1.5 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">{calc.summary}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
