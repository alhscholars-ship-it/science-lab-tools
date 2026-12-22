import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BIOLOGY_ARTICLES, getBiologyArticleBySlug } from "@/content/articles/biology/registry";
import {
  getBiologyResearchCitations,
  getRelatedBiologyArticles,
} from "@/content/biology/cross-links";
import { getBiologyCalculatorBySlug } from "@/content/biology/calculators";

export function generateStaticParams() {
  return BIOLOGY_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBiologyArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: `${article.title} | ScienceCalcHub`,
    description: article.summary,
    alternates: { canonical: `/articles/biology/${article.slug}` },
  };
}

export default async function BiologyArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBiologyArticleBySlug(slug);
  if (!article) notFound();

  const calc = getBiologyCalculatorBySlug(article.calculatorSlug);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    author: { "@type": "Organization", name: "ScienceCalcHub" },
  };

  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />

      <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-400 dark:text-slate-300">
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href="/articles" className="hover:underline">Articles</Link>
        <span>/</span>
        <Link href="/articles/biology" className="hover:underline">Biology</Link>
        <span>/</span>
        <span className="text-slate-800 dark:text-slate-200">{article.categoryLabel}</span>
      </nav>

      <header className="space-y-3 border-b border-slate-200/80 pb-6 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          <span>{article.categoryLabel}</span>
          <span>•</span>
          <span>{article.level}</span>
          <span>•</span>
          <span>{article.readingMinutes} min read</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {article.title}
        </h1>
        <p className="text-xs text-slate-400 dark:text-slate-300">{article.authorNote}</p>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {article.summary}
        </p>
      </header>

      <section className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-6 dark:border-emerald-900 dark:bg-emerald-950/30">
        <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-200">
          Quick Takeaways &amp; Formula Reference
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-200">
          {article.keyTakeaways.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </section>

      <div className="space-y-6">
        {article.sections.map((sec, i) => (
          <section
            key={sec.heading}
            className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 dark:border-slate-800 dark:bg-slate-900/70"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {i + 1}. {sec.heading}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {sec.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
          </section>
        ))}
      </div>

      <section className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Worked Example Protocol</h2>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{article.workedExample.scenario}</p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
          {article.workedExample.steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-sm font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
            Common Mistakes to Avoid
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
            {article.commonMistakes.map((m) => <li key={m}>{m}</li>)}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
            Exam &amp; Lab Checklist
          </h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
            {article.examTips.map((tip) => <li key={tip}>{tip}</li>)}
          </ul>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Related Biology Articles</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {getRelatedBiologyArticles(article, 4).map((rel) => (
            <Link
              key={rel.slug}
              href={`/articles/biology/${rel.slug}`}
              className="rounded-xl border border-slate-200/80 p-3.5 text-sm font-semibold text-emerald-800 transition hover:border-emerald-500/60 dark:border-slate-700 dark:text-emerald-200"
            >
              {rel.title}
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200/80 bg-white/80 p-6 dark:border-slate-800 dark:bg-slate-900/70">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
          Research Citations &amp; Verification Standards
        </h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
          {getBiologyResearchCitations(article).standards.map((std) => (
            <li key={std}>{std}</li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href={`/biology-calculators/${article.calculatorSlug}`}
          className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
        >
          Open {calc?.shortName ?? "Biology"} Calculator
        </Link>
        <Link
          href="/biology-calculators"
          className="rounded-xl border border-emerald-500/50 px-5 py-2.5 text-sm font-semibold text-emerald-800 dark:text-emerald-200"
        >
          All 108 Bio Calculators
        </Link>
        <Link
          href="/biology"
          className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-100"
        >
          Biology Hub
        </Link>
      </div>
    </article>
  );
}
