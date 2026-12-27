import type { Metadata } from "next";
import Link from "next/link";

import ExperimentLabSuite from "@/components/lab-suite/ExperimentLabSuite";
import { VirtualLabSimulators } from "@/components/simulations/VirtualLabSimulators";
import { WorksheetGenerator } from "@/components/worksheets/WorksheetGenerator";
import { DataImportExportAndSharePanel } from "@/components/lab-tools/DataImportExportAndSharePanel";
import { EmbedCodeGenerator } from "@/components/embeds/EmbedCodeGenerator";

export const metadata: Metadata = {
  title: "Experiment Lab & Virtual Simulators",
  description:
    "Run interactive physics and chemistry virtual lab simulators (pendulum, projectile motion, acid-base titration, Ohm's law circuits), record data tables, and export printable PDF lab sheets.",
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
          Explore interactive HTML5 simulations, design controlled experiments,
          organize measurement tables, and export clean laboratory sheets.
        </p>
        <nav aria-label="Related science tools">
          <Link href="/calculators">Science Calculators</Link>
          {" · "}
          <Link href="/lab-reports">Lab Report Guides</Link>
        </nav>
      </header>
      <div className="mb-8">
        <VirtualLabSimulators />
      </div>
      <div className="mb-8">
        <WorksheetGenerator />
      </div>
      <div className="mb-8">
        <DataImportExportAndSharePanel />
      </div>
      <div className="mb-8">
        <EmbedCodeGenerator />
      </div>
      <ExperimentLabSuite />
    </>
  );
}
