import type { Metadata } from "next";
import Link from "next/link";

import { FormulaLibraryClient } from "@/components/formulas/formula-library-client";
import { siteConfig } from "@/config/site";
import { formulaCategories, scienceFormulas } from "@/content/formulas/registry";
import { createBreadcrumbSchema, createCollectionPageSchema, createFaqSchema, serializeJsonLd } from "@/lib/seo/schema";
import { absoluteUrl } from "@/lib/seo/url";

const pageTitle = "Science Formula Library";
const pagePath = "/formulas";
const pageDescription = "Reference essential physics, chemistry, and laboratory formulas, understand every variable, and open a calculator to check your work.";

const categoryDescriptions: Record<string, string> = {
  Physics: "Explore physics formulas for motion, forces, energy, electricity, and mechanics with equations, variables, and calculator tools.",
  Chemistry: "Explore chemistry formulas for reactions, solutions, moles, concentrations, and laboratory calculations with practical tools.",
  Laboratory: "Explore laboratory formulas for measurements, uncertainty, statistics, and experimental data analysis.",
};

const featuredFormulaSlugs = ["newtons-second-law", "ideal-gas-law", "molarity", "percent-error"] as const;

const faqs = [
  { question: "How should I use a science formula?", answer: "Identify the known values, convert them to compatible units, substitute them into the equation, and keep extra digits until the final rounding step." },
  { question: "Can I rearrange these formulas to solve for another variable?", answer: "Yes. Apply the same inverse operation to both sides of the equation until the unknown variable is isolated, then check that the resulting units make sense." },
  { question: "Why can a calculator result differ from my manual answer?", answer: "Differences usually come from unit conversion, rounding too early, sign conventions, or using a formula outside its assumptions." },
  { question: "Do these formulas replace experimental judgment?", answer: "No. A formula is a model. Always consider measurement uncertainty, significant figures, experimental conditions, and the assumptions behind the equation." },
] as const;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pagePath },
  openGraph: { title: `${pageTitle} | ${siteConfig.name}`, description: pageDescription, type: "website", url: absoluteUrl(pagePath) },
  twitter: { card: "summary_large_image", title: `${pageTitle} | ${siteConfig.name}`, description: pageDescription },
  robots: { index: true, follow: true },
};

const schemas = [
  createCollectionPageSchema({ name: pageTitle, description: pageDescription, path: pagePath, items: scienceFormulas.map((f) => ({ name: f.name, href: `${pagePath}#${f.slug}` })) }),
  createFaqSchema(faqs),
  createBreadcrumbSchema({ pageName: pageTitle, pagePath, parentName: "Calculators", parentPath: "/calculators" }),
];

export default function FormulasPage() {
  return (
    <main className="min-h-screen bg-[#040711] text-[#f8fafc] selection:bg-fuchsia-500/30">
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      ))}
      <section className="relative overflow-hidden border-b border-cyan-400/15 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.22),transparent_50%),radial-gradient(circle_at_15%_25%,rgba(124,58,237,0.25),transparent_52%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.15),transparent_55%)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <li><Link href="/" className="transition hover:text-cyan-300">Home</Link></li>
              <li className="text-slate-600">/</li>
              <li><Link href="/calculators" className="transition hover:text-cyan-300">Calculators</Link></li>
              <li className="text-slate-600">/</li>
              <li aria-current="page" className="font-bold text-cyan-300">Formula Library</li>
            </ol>
          </nav>
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-fuchsia-400/35 bg-fuchsia-500/10 px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-cyan-200 uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Quick-Reference Equations • {scienceFormulas.length}+ Verified Formulas
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
              Science <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">Formula Library</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {pageDescription} Explore {scienceFormulas.length}+ science formulas across Physics, Chemistry, and Laboratory topics.
            </p>
          </div>
          <nav className="mt-8 grid gap-3 sm:grid-cols-3" aria-label="Formula categories">
            {formulaCategories.map((category, idx) => (
              <div key={category} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0b1124]/90 px-4 py-3 transition hover:border-cyan-400/50">
                <a href={`#${category.toLowerCase()}`} className="text-sm font-extrabold text-white hover:text-cyan-300">
                  <span className="mr-2 font-mono text-xs text-cyan-300">0{idx + 1}</span>
                  {category} formulas
                </a>
                <Link href={`/formulas/category/${category.toLowerCase()}`} className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-xs font-bold text-cyan-200 transition hover:bg-cyan-400/20">
                  Explore →
                </Link>
              </div>
            ))}
          </nav>
        </div>
      </section>
      <section className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-[#0d1428] via-[#0b1124] to-[#081322] p-6 sm:p-7">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-bold tracking-widest text-cyan-300 uppercase">Use formulas accurately</p>
              <h2 className="mt-1.5 text-2xl font-black tracking-tight text-white">Equation, units, substitution, check</h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-sm leading-relaxed text-slate-300">Choose the equation that matches the situation, use one consistent unit system, substitute known quantities, and verify that the answer has the expected dimensions. Each entry links to a working calculator for a faster independent check.</p>
              <p className="mt-3 text-xs font-semibold text-slate-400">Browse all <Link href="/physics-calculators" className="text-cyan-300 underline decoration-cyan-400/40 hover:text-cyan-200">physics calculators</Link>, <Link href="/chemistry-calculators" className="text-fuchsia-300 underline decoration-fuchsia-400/40 hover:text-fuchsia-200">chemistry calculators</Link>, or <Link href="/laboratory-calculators" className="text-emerald-300 underline decoration-emerald-400/40 hover:text-emerald-200">laboratory calculators</Link>.</p>
            </div>
          </div>
        </div>
        <section className="space-y-5">
          <div>
            <p className="font-mono text-xs font-bold tracking-widest text-fuchsia-300 uppercase">Popular formula tools</p>
            <h2 className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl">Start with commonly used science formulas</h2>
            <p className="mt-1 text-sm text-slate-400">Quickly open important formulas with explanations and calculator tools for solving real science problems.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {featuredFormulaSlugs.map((slug) => {
              const formula = scienceFormulas.find((item) => item.slug === slug);
              if (!formula) return null;
              return (
                <article key={formula.slug} className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b1124] p-5 transition hover:border-cyan-400/50">
                  <div>
                    <span className="font-mono text-[11px] font-bold tracking-wider text-cyan-300 uppercase">{formula.category}</span>
                    <h3 className="mt-2 text-lg font-extrabold text-white">{formula.name}</h3>
                    <div className="mt-3 rounded-xl border border-cyan-400/25 bg-[#050914] px-4 py-3 font-mono text-sm font-extrabold text-cyan-300">{formula.equation}</div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{formula.description}</p>
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
                    <Link href={`/formulas/${formula.slug}`} className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-slate-100 transition hover:border-fuchsia-400/50 hover:bg-fuchsia-500/15">Learn formula →</Link>
                    <Link href={formula.calculatorHref} className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-3 py-2 text-xs font-extrabold text-white shadow-md shadow-cyan-500/20 transition hover:brightness-110">Calculator →</Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <FormulaLibraryClient formulas={scienceFormulas} categories={formulaCategories} categoryDescriptions={categoryDescriptions} />
        <section className="rounded-2xl border border-white/10 bg-[#090f20] p-6 sm:p-8">
          <div className="mb-6">
            <p className="font-mono text-xs font-bold tracking-widest text-cyan-300 uppercase">Formula help</p>
            <h2 className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-xl border border-white/10 bg-[#060a15] p-4 transition open:border-cyan-400/40">
                <summary className="cursor-pointer list-none text-sm font-extrabold text-white group-open:text-cyan-300">{faq.question}</summary>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
