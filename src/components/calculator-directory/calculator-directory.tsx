"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import type { CalculatorDefinition } from "@/content/calculators/registry";

type SortOption = "name-asc" | "name-desc" | "newest";

type CalculatorDirectoryProps = {
  calculators: readonly CalculatorDefinition[];
};

const categories = [
  "All",
  "Laboratory",
  "Chemistry",
  "Physics",
] as const;

const CATEGORY_STYLES: Record<string, string> = {
  Physics: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
  Chemistry: "border-fuchsia-400/30 bg-fuchsia-500/10 text-fuchsia-200",
  Laboratory: "border-emerald-400/30 bg-emerald-500/10 text-emerald-200",
};

export function CalculatorDirectory({
  calculators,
}: CalculatorDirectoryProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] =
    useState<(typeof categories)[number]>("All");
  const [sort, setSort] = useState<SortOption>("name-asc");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: calculators.length,
      Laboratory: 0,
      Chemistry: 0,
      Physics: 0,
    };
    for (const c of calculators) {
      if (typeof counts[c.category] === "number") {
        counts[c.category] += 1;
      }
    }
    return counts;
  }, [calculators]);

  const visibleCalculators = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const filtered = calculators.filter((calculator) => {
      const matchesCategory =
        category === "All" ||
        calculator.category === category;

      const searchableText = [
        calculator.name,
        calculator.shortDescription,
        calculator.category,
        ...calculator.keywords,
      ]
        .join(" ")
        .toLowerCase();

      return (
        matchesCategory &&
        (!normalizedQuery ||
          searchableText.includes(normalizedQuery))
      );
    });

    return [...filtered].sort((a, b) => {
      if (sort === "name-desc") {
        return b.name.localeCompare(a.name);
      }

      if (sort === "newest") {
        return calculators.indexOf(b) - calculators.indexOf(a);
      }

      return a.name.localeCompare(b.name);
    });
  }, [calculators, category, query, sort]);

  return (
    <div className="space-y-6">
      <div
        className="rounded-2xl border border-cyan-400/20 bg-[#0b1124]/95 p-4 shadow-xl shadow-black/50 sm:p-5"
        aria-label="Calculator directory controls"
      >
        <div className="grid gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <label
              htmlFor="calculator-search"
              className="mb-1.5 block font-mono text-[11px] font-bold tracking-wider text-cyan-300 uppercase"
            >
              Search Calculators
            </label>
            <div className="relative">
              <input
                id="calculator-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by calculator, formula, unit, or topic..."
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

          <div className="md:col-span-4">
            <label
              htmlFor="calculator-sort"
              className="mb-1.5 block font-mono text-[11px] font-bold tracking-wider text-fuchsia-300 uppercase"
            >
              Sort Order
            </label>
            <select
              id="calculator-sort"
              value={sort}
              onChange={(event) =>
                setSort(event.target.value as SortOption)
              }
              className="w-full rounded-xl border border-white/15 bg-[#060a15] px-3.5 py-2.5 text-sm font-medium text-white outline-none transition focus:border-cyan-400"
            >
              <option value="name-asc">Name: A–Z</option>
              <option value="name-desc">Name: Z–A</option>
              <option value="newest">Recently added</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div
            className="flex flex-wrap gap-2"
            aria-label="Filter calculators by subject"
          >
            {categories.map((item) => {
              const active = category === item;
              return (
                <button
                  type="button"
                  key={item}
                  aria-pressed={active}
                  onClick={() => setCategory(item)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? "border-cyan-400/70 bg-gradient-to-r from-violet-600/35 to-cyan-500/25 text-white shadow-md shadow-cyan-500/15"
                      : "border-white/10 bg-[#070c18] text-slate-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <span>{item}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      active
                        ? "bg-cyan-400/20 text-cyan-200"
                        : "bg-white/5 text-slate-400"
                    }`}
                  >
                    {categoryCounts[item] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          <p
            className="font-mono text-xs font-bold text-emerald-300"
            aria-live="polite"
          >
            {visibleCalculators.length}{" "}
            {visibleCalculators.length === 1
              ? "calculator"
              : "calculators"}{" "}
            found
          </p>
        </div>
      </div>

      {visibleCalculators.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCalculators.map((calculator) => {
            const badgeClass =
              CATEGORY_STYLES[calculator.category] ||
              "border-cyan-400/30 bg-cyan-400/10 text-cyan-200";

            return (
              <article
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d1428] to-[#080d1b] p-5 transition duration-200 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-950/40"
                key={calculator.slug}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-lg border px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase ${badgeClass}`}
                    >
                      {calculator.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300 uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Published
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold tracking-tight text-white transition group-hover:text-cyan-300">
                    <Link href={calculator.href ?? `/calculators/${calculator.slug}`} className="block">
                      {calculator.name}
                    </Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {calculator.shortDescription}
                  </p>
                </div>

                <Link
                  className="mt-5 inline-flex items-center justify-between rounded-xl border border-cyan-400/25 bg-[#060a14] px-4 py-2.5 text-xs font-extrabold tracking-wide text-cyan-200 transition group-hover:border-cyan-400/60 group-hover:bg-gradient-to-r group-hover:from-violet-600 group-hover:to-cyan-500 group-hover:text-white"
                  href={calculator.href ?? `/calculators/${calculator.slug}`}
                >
                  <span>Open calculator</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-[#0b1124] p-10 text-center">
          <h3 className="text-lg font-extrabold text-white">
            No calculators found
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            Try another search term or select a different subject filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
              setSort("name-asc");
            }}
            className="mt-4 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-bold text-white"
          >
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  );
}
