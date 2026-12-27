import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Methodology & Formula Verification | ALH Science Hub",
  description: "How ScienceCalcHub validates scientific equations, SI units, and numerical solvers.",
};

export default function MethodologyPage() {
  return (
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
    </main>
  );
}
