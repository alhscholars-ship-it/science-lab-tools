import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Methodology & Verification | ALH Science Hub",
  description: "How ALH Science Hub validates scientific equations, SI units, uncertainty rules, and numerical solvers.",
  alternates: { canonical: "https://sciencecalchub.com/methodology" },
};

export default function MethodologyPage() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\",\"name\":\"Methodology & Verification | ALH Science Hub\",\"url\":\"https://sciencecalchub.com/methodology\"}" }} />
      <main className="mx-auto max-w-4xl px-4 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Methodology & Formula Verification</h1>
      <p className="text-base leading-relaxed opacity-90">
        Our calculators use deterministic mathematical models rather than black-box approximations. Each tool follows a four-step verification process before publication.
      </p>
      <ol className="list-decimal pl-6 space-y-2 opacity-90">
        <li><strong>Primary Equation Sourcing:</strong> Equations are drawn from peer-reviewed references and standard SI conventions.</li>
        <li><strong>Dimensional Analysis:</strong> Input and output units are validated to prevent unit-mismatch errors.</li>
        <li><strong>Boundary & Edge-Case Testing:</strong> Automated unit tests verify extreme, zero, and negative inputs.</li>
        <li><strong>Worked Examples:</strong> Every calculator includes step-by-step derivations so students can verify results manually.</li>
      </ol>
      <nav className="flex gap-4 text-sm underline"><Link href="/calculators">Calculators</Link><Link href="/experiment-lab">Experiment Lab</Link></nav>
    </main>
      </>
  );
}
