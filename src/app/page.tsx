import { calculators } from "@/content/calculators/registry";
import type { Metadata } from "next";
import Link from "next/link";
import FlagshipHomeClient from "@/components/FlagshipHomeClient";

export const metadata: Metadata = {
  title: "ALH Science Hub — Interactive Calculators, Formulas & Lab Workspace",
  description:
    "Solve chemistry, physics, and lab calculations with step-by-step reasoning, formula guides, experiment planning, and printable lab report templates.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "ALH Science Hub",
  applicationCategory: "EducationalApplication",
  url: "https://sciencecalchub.com"
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FlagshipHomeClient totalCalculators={calculators.length} />
      <section className="sr-only" aria-label="Primary science navigation and heading">
        <h1>Build the reasoning behind your science work.</h1>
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
