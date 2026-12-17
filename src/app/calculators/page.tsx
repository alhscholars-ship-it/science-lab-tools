import { SCIENCE_SOLVER_CATALOG } from "@/lib/science-validation/registry";
import type { Metadata } from "next";
import Link from "next/link";

import { CalculatorDirectory } from "@/components/calculator-directory";
import { ScienceCalculatorGuide } from "@/components/content/science-calculator-guide";
import { siteConfig } from "@/config/site";
import { calculators } from "@/content/calculators/registry";
import { absoluteUrl } from "@/lib/seo/url";

const pageTitle = "Free Science Calculators";

const pageDescription =
  "Use free physics, chemistry, statistics, and laboratory calculators with tested formulas, unit guidance, worked examples, and step-by-step solutions.";

const pagePath = "/calculators";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
  },
  openGraph: {
    title: `${pageTitle} | ${siteConfig.name}`,
    description: pageDescription,
    type: "website",
    url: absoluteUrl(pagePath),
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | ${siteConfig.name}`,
    description: pageDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: pageTitle,
  description: pageDescription,
  url: absoluteUrl(pagePath),
  isPartOf: {
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
  },
  about: [
    { "@type": "Thing", name: "Physics calculators" },
    { "@type": "Thing", name: "Chemistry calculators" },
    { "@type": "Thing", name: "Laboratory calculators" },
  ],
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: calculators.length,
    itemListElement: calculators.map((calculator, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: calculator.name,
      url: absoluteUrl(calculator.href ?? `/calculators/${calculator.slug}`),
    })),
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    {
      "@type": "ListItem",
      position: 2,
      name: "Science Calculators",
      item: absoluteUrl(pagePath),
    },
  ],
};

const SUBJECT_HUBS = [
  {
    code: "01 • PHYSICS",
    title: "Physics Calculators",
    href: "/physics-calculators",
    desc: "Motion, force, energy, electricity, waves, and mechanics tools with verified SI formulas.",
    accent: "hover:border-cyan-400/50",
    tagColor: "text-cyan-300",
  },
  {
    code: "02 • CHEMISTRY",
    title: "Chemistry Calculators",
    href: "/chemistry-calculators",
    desc: "Molarity, dilution, molecular weight, stoichiometry, pH, and solution prep solvers.",
    accent: "hover:border-fuchsia-400/50",
    tagColor: "text-fuchsia-300",
  },
  {
    code: "03 • LABORATORY",
    title: "Laboratory Calculators",
    href: "/laboratory-calculators",
    desc: "Experimental uncertainty, error propagation, statistics, and lab data analysis tools.",
    accent: "hover:border-emerald-400/50",
    tagColor: "text-emerald-300",
  },
];

export default function CalculatorsPage() {
  return (
    <main className="min-h-screen bg-[#040711] text-[#f8fafc] selection:bg-fuchsia-500/30">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c"),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      <section className="relative overflow-hidden border-b border-cyan-400/15 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.22),transparent_50%),radial-gradient(circle_at_15%_25%,rgba(124,58,237,0.25),transparent_52%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.15),transparent_55%)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <li>
                <Link href="/" className="transition hover:text-cyan-300">
                  Home
                </Link>
              </li>
              <li className="text-slate-600">/</li>
              <li aria-current="page" className="font-bold text-cyan-300">
                Calculators
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-cyan-200 uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Command Lab Index • {calculators.length + SCIENCE_SOLVER_CATALOG.length} Calculators & Solvers
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
              Science calculators with{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                clear working steps
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Use reviewed laboratory, chemistry, and physics calculators that explain the formula, variables, units, and step-by-step calculation process.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/search"
                className="rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 px-4 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-fuchsia-600/25 transition hover:brightness-110"
              >
                Search All Calculators →
              </Link>
              <Link
                href="/studio"
                className="rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-4 py-2.5 text-xs font-bold text-cyan-200 transition hover:bg-cyan-400/20"
              >
                Open Solver Studio
              </Link>
              <Link
                href="/formulas"
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-violet-400/40 hover:bg-white/10"
              >
                Formula Reference
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="mx-auto max-w-7xl px-4 pt-12 sm:px-6"
        aria-labelledby="category-heading"
      >
        <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold tracking-widest text-fuchsia-300 uppercase">
              Explore by subject
            </p>
            <h2
              id="category-heading"
              className="mt-1.5 text-2xl font-black tracking-tight text-white sm:text-3xl"
            >
              Science Calculator Categories
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Browse specialized calculator collections for physics, chemistry, and laboratory science topics.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {SUBJECT_HUBS.map((hub) => (
            <Link
              key={hub.href}
              href={hub.href}
              className={`group rounded-2xl border border-white/10 bg-[#0b1124] p-5 transition duration-200 hover:-translate-y-1 ${hub.accent}`}
            >
              <div className="flex items-center justify-between">
                <span className={`font-mono text-[11px] font-bold uppercase ${hub.tagColor}`}>
                  {hub.code}
                </span>
                <span className="text-slate-500 transition group-hover:translate-x-1 group-hover:text-cyan-300">
                  →
                </span>
              </div>
              <h3 className="mt-3 text-lg font-extrabold text-white group-hover:text-cyan-300">
                {hub.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                {hub.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6"
        aria-labelledby="available-heading"
      >
        <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold tracking-widest text-cyan-300 uppercase">
              Available now
            </p>
            <h2
              id="available-heading"
              className="mt-1.5 text-2xl font-black tracking-tight text-white sm:text-3xl"
            >
              Published calculators
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Each published calculator includes validation, tested calculation logic, worked examples, and supporting educational guidance.
          </p>
        </div>

        {(() => {
          const studioCalculators = SCIENCE_SOLVER_CATALOG.map((solver) => ({
            slug: solver.slug,
            name: solver.title,
            category: (solver.discipline === "chemistry"
    ? "Chemistry"
    : solver.discipline === "biology"
      ? "Laboratory"
      : "Physics") as "Chemistry" | "Laboratory" | "Physics",
            shortDescription: `Deterministic ${solver.discipline} solver (${solver.slug}) with SI validation and formula bounds.`,
            keywords: [solver.discipline, solver.slug, "solver", "studio", "deterministic"],
            href: `/studio?solver=${encodeURIComponent(solver.slug)}`,
          }));
          return <CalculatorDirectory calculators={[...calculators, ...studioCalculators]} />;
        })()}

        <ScienceCalculatorGuide />
      </section>
    </main>
  );
}
