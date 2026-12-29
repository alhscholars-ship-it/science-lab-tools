import Link from "next/link";
import { calculators } from "@/content/calculators/registry";
import { BIOLOGY_CALCULATOR_COUNT } from "@/content/biology/calculators";
import type { Metadata } from "next";
import FlagshipHomeClient from "@/components/FlagshipHomeClient";

export const metadata: Metadata = {
  title: "Free Science Calculators, Biology OS & Lab Solver | ALH Science Hub",
  description:
    "200+ free chemistry, physics, biology, and lab calculators with step-by-step worked examples, formulas, experiment planners, and printable PDF lab report templates.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Free Science Calculators, Biology OS & Lab Solver | ALH Science Hub",
    description:
      "Solve chemistry, physics, biology, and lab calculations instantly with step-by-step workings, worked examples, and printable lab templates.",
    url: "https://sciencecalchub.com/",
    siteName: "ALH Science Hub",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Science Calculators, Biology OS & Lab Solver",
    description:
      "200+ interactive science calculators with step-by-step workings, formula guides, and printable lab templates.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "ALH Science Hub",
  applicationCategory: "EducationalApplication",
  url: "https://sciencecalchub.com"
};

export default function HomePage() {
  const totalTools = calculators.length + BIOLOGY_CALCULATOR_COUNT;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FlagshipHomeClient totalCalculators={totalTools} />



      <section className="sr-only" aria-label="Primary science navigation and heading">
        <h1>Build the reasoning behind your science work.</h1>
        <Link href="/biology">Biology Hub</Link>
        <Link href="/biology-calculators">Biology Calculators</Link>
        <Link href="/articles/biology">Biology Articles</Link>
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
