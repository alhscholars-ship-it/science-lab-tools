import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { calculators } from "@/content/calculators/registry";

interface EmbedPageProps {
  params: Promise<{ slug: string }>;
}

function findCalculator(slug: string) {
  return calculators.find((item) => item.slug === slug);
}

export async function generateMetadata({ params }: EmbedPageProps): Promise<Metadata> {
  const { slug } = await params;
  const calc = findCalculator(slug);
  if (!calc) {
    return { title: "Embed Not Found" };
  }
  return {
    title: `${calc.name} — Embed Widget`,
    description: calc.shortDescription,
    robots: { index: false, follow: true },
  };
}

export default async function EmbedCalculatorPage({ params }: EmbedPageProps) {
  const { slug } = await params;
  const calc = findCalculator(slug);
  if (!calc) {
    notFound();
  }

  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "Embed Calculator" }) }} />
      <main className="mx-auto max-w-2xl p-4">
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h1 className="text-lg font-semibold text-slate-900">{calc.name}</h1>
            <p className="text-xs text-slate-600">{calc.shortDescription}</p>
          </div>
          <Link
            href={calc.href}
            target="_blank"
            rel="noopener"
            className="shrink-0 rounded border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Open Full Tool
          </Link>
        </div>

        <p className="mt-4 text-sm text-slate-700">
          Category: <span className="font-medium text-slate-900">{calc.category}</span>
        </p>

        <footer className="mt-5 border-t border-slate-100 pt-3 text-xs text-slate-500">
          Powered by{" "}
          <Link
            href={calc.href}
            target="_blank"
            rel="noopener"
            className="font-medium text-sky-700 underline"
          >
            ALH Science Hub
          </Link>
        </footer>
      </div>
    </main>
      </>
  );
}
