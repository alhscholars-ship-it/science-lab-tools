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
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(studioSchema),
        }}
      />
      <section className="tool-page-hero">
        <div className="container">
          <p className="eyebrow">ScienceCalcHub Verification Studio</p>
          <h1>{pageTitle}</h1>
          <p>{pageDescription}</p>
          <nav aria-label="Related science tools">
            <Link href="/calculators">Calculators</Link>
            {" · "}
            <Link href="/formulas">Formulas</Link>
            {" · "}
            <Link href="/templates">Lab Templates</Link>
            {" · "}
            <Link href="/lab-reports">Lab Reports</Link>
          </nav>
        </div>
      </section>
      <ScienceSolverStudio solvers={solvers} />
    </main>
  );
}
