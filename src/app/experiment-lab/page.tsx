import type { Metadata } from "next";
import Link from "next/link";

import ExperimentLabSuite from "@/components/lab-suite/ExperimentLabSuite";

export const metadata: Metadata = {
  title: "Experiment Lab & PDF Builder",
  description:
    "Plan science experiments, record structured laboratory data tables, and generate printable PDF lab sheets with Science Lab Tools.",
  alternates: {
    canonical: "https://sciencecalchub.com/experiment-lab",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Experiment Lab & PDF Sheet Builder",
  url: "https://sciencecalchub.com/experiment-lab",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
};

export default function ExperimentLabPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="page-header">
        <h1>Experiment Lab &amp; Printable PDF Sheet Builder</h1>
        <p>
          Design controlled experiments, organize measurement tables, and export
          clean laboratory sheets.
        </p>
        <nav aria-label="Related science tools">
          <Link href="/calculators">Science Calculators</Link>
          {" · "}
          <Link href="/lab-reports">Lab Report Guides</Link>
        </nav>
      </header>
      <ExperimentLabSuite />
    </>
  );
}
