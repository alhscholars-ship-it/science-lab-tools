"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ScienceFormula } from "@/content/formulas/registry";

type FormulaLibraryClientProps = {
  formulas: readonly ScienceFormula[];
  categories: readonly string[];
  categoryDescriptions: Record<string, string>;
};

const CATEGORY_BADGES: Record<string, string> = {
  Physics: "border-cyan-400/35 bg-cyan-400/10 text-cyan-200",
  Chemistry: "border-fuchsia-400/35 bg-fuchsia-500/10 text-fuchsia-200",
  Laboratory: "border-emerald-400/35 bg-emerald-500/10 text-emerald-200",
};

export function FormulaLibraryClient({
  formulas,
  categories,
  categoryDescriptions,
}: FormulaLibraryClientProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: formulas.length };
    for (const cat of categories) {
      map[cat] = formulas.filter((f) => f.category === cat).length;
    }
    return map;
  }, [formulas, categories]);

  const filteredFormulas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return formulas.filter((formula) => {
      const catOk =
        selectedCategory === "All" || formula.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [
        formula.name,
        formula.equation,
        formula.description,
        formula.category,
        ...formula.variables,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [formulas, selectedCategory, query]);

  const activeCategories = useMemo(() => {
    if (selectedCategory !== "All") {
      return categories.filter((c) => c === selectedCategory);
    }
    return categories;
  }, [categories, selectedCategory]);

  const copyEquation = (slug: string, equation: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(equation).catch(() => {});
    }
    setCopiedSlug(slug);
    window.setTimeout(() => {
      setCopiedSlug((curr) => (curr === slug ? null : curr));
    }, 1800);
  };

  return (
    <div className="space-y-10">
      <div className="rounded-2xl border border-cyan-400/20 bg-[#0b1124]/95 p-4 shadow-xl shadow-black/50 sm:p-5">
        <div className="grid gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <label
              htmlFor="formula-search"
              className="mb-1.5 block font-mono text-[11px] font-bold tracking-wider text-cyan-300 uppercase"
            >
              Search Equations, Symbols &amp; Variables
            </label>
            <div className="relative">
              <input
                id="formula-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search e.g. F = ma, molarity, PV = nRT, velocity, pH..."
                className="w-full rounded-xl border border-white/15 bg-[#060a15] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-[11px] font-semibold text-slate-300 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#060a15] px-4 py-2.5 md:col-span-4">
            <span className="font-mono text-xs text-slate-400">Matching Equations</span>
            <span className="font-mono text-sm font-black text-emerald-300">
              {filteredFormulas.length} / {formulas.length}
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4">
          {["All", ...categories].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? "border-cyan-400/70 bg-gradient-to-r from-violet-600/35 to-cyan-500/25 text-white shadow-md shadow-cyan-500/15"
                    : "border-white/10 bg-[#070c18] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                    active ? "bg-cyan-400/20 text-cyan-200" : "bg-white/5 text-slate-400"
                  }`}
                >
                  {counts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredFormulas.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0b1124] p-10 text-center">
          <h3 className="text-lg font-extrabold text-white">No formulas matched</h3>
          <p className="mt-2 text-sm text-slate-400">
            Try another variable symbol, formula name, or reset the subject filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-4 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-bold text-white"
          >
            Reset search &amp; filters
          </button>
        </div>
      ) : (
        activeCategories.map((category) => {
          const catFormulas = filteredFormulas.filter(
            (f) => f.category === category,
          );
          if (catFormulas.length === 0) return null;

          const badgeClass =
            CATEGORY_BADGES[category] ||
            "border-cyan-400/35 bg-cyan-400/10 text-cyan-200";

          return (
            <section
              key={category}
              id={category.toLowerCase()}
              className="space-y-5 pt-2"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-4 md:flex-row md:items-end">
                <div>
                  <p className="font-mono text-xs font-bold tracking-widest text-fuchsia-300 uppercase">
                    {category} Reference
                  </p>
                  <h2 className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl">
                    {category} Formulas
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
                    {categoryDescriptions[category]}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-lg border border-white/10 bg-[#0b1124] px-3 py-1.5 font-mono text-xs font-bold text-cyan-300">
                    {catFormulas.length} equations
                  </span>
                  <Link
                    href={`/formulas/category/${category.toLowerCase()}`}
                    className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-bold text-cyan-200 transition hover:bg-cyan-400/20"
                  >
                    Category Hub →
                  </Link>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {catFormulas.map((formula) => (
                  <article
                    key={formula.slug}
                    id={formula.slug}
                    className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d1428] to-[#080d1b] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-950/40"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-lg border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${badgeClass}`}
                        >
                          {formula.category}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyEquation(formula.slug, formula.equation)}
                          className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
                        >
                          {copiedSlug === formula.slug ? "✓ Copied" : "Copy Eq"}
                        </button>
                      </div>

                      <h3 className="mt-3 text-lg font-extrabold tracking-tight text-white group-hover:text-cyan-300">
                        <Link href={`/formulas/${formula.slug}`}>
                          {formula.name}
                        </Link>
                      </h3>

                      <div className="mt-3 rounded-xl border border-cyan-400/25 bg-[#050914] px-4 py-3 font-mono text-sm font-extrabold tracking-wide text-cyan-300 shadow-inner">
                        {formula.equation}
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {formula.description}
                      </p>

                      {formula.variables?.length > 0 && (
                        <div className="mt-3 rounded-xl border border-white/5 bg-[#060a15] p-3">
                          <div className="font-mono text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                            Variables &amp; Units
                          </div>
                          <div className="mt-1 font-mono text-xs leading-relaxed text-slate-300">
                            {formula.variables.join(" • ")}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
                      <Link
                        href={`/formulas/${formula.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-slate-100 transition hover:border-fuchsia-400/50 hover:bg-fuchsia-500/15 hover:text-white"
                      >
                        <span>Learn formula</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                      <Link
                        href={formula.calculatorHref}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-3 py-2 text-xs font-extrabold text-white shadow-md shadow-cyan-500/20 transition hover:brightness-110"
                      >
                        <span>Open calculator</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}
