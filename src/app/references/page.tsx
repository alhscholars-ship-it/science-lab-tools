import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "References & Constants | ALH Science Hub",
  description: "Authoritative textbooks, NIST CODATA constants, IUPAC standards, and references used by ALH Science Hub.",
  alternates: { canonical: "https://sciencecalchub.com/references" },
};

export default function ReferencesPage() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\",\"name\":\"References & Constants | ALH Science Hub\",\"url\":\"https://sciencecalchub.com/references\"}" }} />
      <main className="mx-auto max-w-4xl px-4 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Scientific References & Constants</h1>
      <p className="text-base leading-relaxed opacity-90">
        Physical constants, unit conversions, and standard formulas used across ALH Science Hub are aligned with internationally recognized standards:
      </p>
      <ul className="list-disc pl-6 space-y-2 opacity-90">
        <li><strong>NIST Reference on Constants, Units, and Uncertainty</strong> (CODATA recommended values).</li>
        <li><strong>IUPAC</strong> Gold Book for chemical terminology, molarity, and stoichiometry conventions.</li>
        <li><strong>OpenStax</strong> University Physics, Chemistry 2e, and Biology 2e textbooks.</li>
      </ul>
      <nav className="flex gap-4 text-sm underline"><Link href="/calculators">Calculators</Link><Link href="/experiment-lab">Experiment Lab</Link></nav>
    </main>
      </>
  );
}
