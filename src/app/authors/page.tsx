import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authors & Review Team | ALH Science Hub",
  description: "Meet the educators, scientists, and developers reviewing formulas, SI units, and tools on ALH Science Hub.",
  alternates: { canonical: "https://sciencecalchub.com/authors" },
};

export default function AuthorsPage() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\",\"name\":\"Authors & Review Team | ALH Science Hub\",\"url\":\"https://sciencecalchub.com/authors\"}" }} />
      <main className="mx-auto max-w-4xl px-4 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Authors & Editorial Review Team</h1>
      <p className="text-base leading-relaxed opacity-90">
        Every calculator, solver, and study guide on ALH Science Hub (ScienceCalcHub) is built and verified by science educators and software engineers committed to SI-unit accuracy and clear step-by-step reasoning.
      </p>
      <section className="space-y-3 border-t pt-6">
        <h2 className="text-xl font-semibold">Review Standards</h2>
        <ul className="list-disc pl-6 space-y-2 opacity-90">
          <li><strong>Formula Verification:</strong> Cross-checked against standard university and high-school physics, chemistry, and biology textbooks.</li>
          <li><strong>Unit Integrity:</strong> Automated SI dimensional checks run on every numerical solver.</li>
          <li><strong>Last Full Review:</strong> December 2026.</li>
        </ul>
      </section>
      <nav className="flex gap-4 text-sm underline"><Link href="/calculators">Calculators</Link><Link href="/experiment-lab">Experiment Lab</Link></nav>
    </main>
      </>
  );
}
