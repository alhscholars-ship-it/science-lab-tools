import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BiologyCalculatorClient } from "@/components/biology/BiologyCalculatorClient";
import { BIOLOGY_CALCULATORS, getBiologyCalculatorBySlug } from "@/engines/bio";
import { getBiologyResearchCitations } from "@/content/biology/cross-links";

export function generateStaticParams() {
  return BIOLOGY_CALCULATORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const spec = getBiologyCalculatorBySlug(slug);
  if (!spec) return { title: "Biology Calculator Not Found" };
  const canonicalPath = `/biology-calculators/${spec.slug}`;
  const fullTitle = `${spec.name} | ScienceCalcHub`;
  return {
    title: fullTitle,
    description: spec.summary,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: fullTitle,
      description: spec.summary,
      url: `https://sciencecalchub.com${canonicalPath}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: spec.summary,
    },
  };
}

export default async function BiologyCalculatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spec = getBiologyCalculatorBySlug(slug);
  if (!spec) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: spec.name,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    description: spec.summary,
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: spec.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-400 dark:text-slate-300">
        <Link href="/biology" className="hover:underline">Biology Hub</Link>
        <span>/</span>
        <Link href="/biology-calculators" className="hover:underline">Calculators</Link>
        <span>/</span>
        <span className="text-slate-800 dark:text-slate-200">{spec.shortName}</span>
      </nav>

      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{spec.name}</h1>

      <BiologyCalculatorClient spec={spec} />

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white/75 p-5 dark:border-slate-800 dark:bg-slate-900/60">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
            Assumptions & Edge Cases
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
            {spec.assumptions.map((a) => <li key={a}>{a}</li>)}
            {spec.edgeCases.map((e) => <li key={e}>{e}</li>)}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white/75 p-5 dark:border-slate-800 dark:bg-slate-900/60">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
            Frequently Asked Questions
          </h2>
          <div className="mt-3 space-y-3">
            {spec.faqs.map((f) => (
              <div key={f.question}>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{f.question}</h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {spec.relatedCalculatorSlugs.length > 0 ? (
        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Related Biology Calculators</h2>
          <div className="flex flex-wrap gap-2">
            {spec.relatedCalculatorSlugs.map((rel) => (
              <Link
                key={rel}
                href={`/biology-calculators/${rel}`}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-emerald-700 hover:bg-emerald-50 dark:border-slate-700 dark:text-emerald-300"
              >
                {rel.replace(/-/g, " ")}
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      <section className="rounded-2xl border border-slate-200/80 bg-white/75 p-5 dark:border-slate-800 dark:bg-slate-900/60">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
          Reference &amp; Unit Standards
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
          {getBiologyResearchCitations({
            slug: spec.slug,
            calculatorSlug: spec.slug,
            category: spec.category,
            categoryLabel: spec.category.replace(/-/g, " "),
          }).standards.map((std) => (
            <li key={std}>{std}</li>
          ))}
        </ul>
      </section>

    </main>
  );
}
