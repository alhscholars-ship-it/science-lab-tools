import type { Metadata } from "next";
import Link from "next/link";

import { ExperimentLabTabs } from "@/components/lab-tools/ExperimentLabTabs";

export const metadata: Metadata = {
  title: "Experiment Lab & Virtual Simulators",
  description:
    "Run interactive physics and chemistry virtual lab simulators (pendulum, projectile motion, acid-base titration, Ohm's law circuits), generate A4 classroom worksheets, export APA 7/LaTeX/CSV data, and embed widgets.",
  alternates: {
    canonical: "https://sciencecalchub.com/experiment-lab",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Experiment Lab & Virtual Lab Simulators",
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
        <h1>Experiment Lab &amp; Virtual Simulators</h1>
        <p>
          Explore interactive HTML5 simulations, generate branded A4 worksheets,
          analyze &amp; export lab data, or embed widgets into your course.
        </p>
        <nav aria-label="Related science tools">
          <Link href="/calculators">Science Calculators</Link>
          {" · "}
          <Link href="/lab-reports">Lab Report Guides</Link>
        </nav>
      </header>
      <ExperimentLabTabs />
    </>
  );
}
