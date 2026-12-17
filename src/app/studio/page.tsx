import type { Metadata } from "next";
import Link from "next/link";

import ScienceSolverStudio from "@/components/studio/ScienceSolverStudio";
import { SCIENCE_SOLVER_CATALOG } from "@/lib/science-validation/registry";
import { createWebApplicationSchema, serializeJsonLd } from "@/lib/seo/schema";
import { absoluteUrl } from "@/lib/seo/url";

const pageTitle = "Science Computation Studio (63 Solvers)";
const pageDescription =
  "Run deterministic physics, chemistry, thermodynamics, optics, engineering, and biology solvers with SI-unit validation.";
const pagePath = "/studio";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: "website",
    url: absoluteUrl(pagePath),
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

const studioSchema = createWebApplicationSchema({
  name: pageTitle,
  description: pageDescription,
  path: pagePath,
});

export default function StudioPage() {
  const solvers = SCIENCE_SOLVER_CATALOG.map(({ slug, title, discipline }) => ({
    slug,
    title,
    discipline,
  }));

  return (
    <main className="relative z-10 min-h-screen text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(studioSchema),
        }}
      />
      <section className="tool-page-hero border-b border-cyan-400/15 bg-transparent">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-12">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-cyan-200 uppercase">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            ScienceCalcHub Verification Studio • {solvers.length} Solvers
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
            Science Computation{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
              Studio
            </span>
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {pageDescription}
          </p>
          <nav aria-label="Related science tools" className="mt-5 flex flex-wrap gap-2.5">
            <Link
              href="/calculators"
              className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
            >
              Calculators
            </Link>
            <Link
              href="/formulas"
              className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
            >
              Formulas
            </Link>
            <Link
              href="/templates"
              className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
            >
              Lab Templates
            </Link>
            <Link
              href="/lab-reports"
              className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
            >
              Lab Reports
            </Link>
          </nav>
        </div>
      </section>
      <ScienceSolverStudio solvers={solvers} />
    </main>
  );
}
