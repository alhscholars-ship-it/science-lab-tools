import type { Metadata } from "next";
import Link from "next/link";
import { BIOLOGY_ARTICLES, BIOLOGY_ARTICLE_COUNT } from "@/content/articles/biology/registry";
import { BIOLOGY_CATEGORIES } from "@/content/biology/categories";

export const metadata: Metadata = {
  title: "Biology Articles",
  description:
    "Human-touch biology guides covering genetics, PCR/DNA prep, microscopy, physiology reference, ecology, and enzyme kinetics.",
  alternates: { canonical: "/articles/biology" },
};

export default async function BiologyArticlesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const activeCat = BIOLOGY_CATEGORIES.find((c) => c.slug === category);
  const list = activeCat
    ? BIOLOGY_ARTICLES.filter((a) => a.category === activeCat.slug)
    : BIOLOGY_ARTICLES;

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":"Biology Articles (<BIOLOGY_ARTICLE_COUNT> Study Guides) | ScienceCalcHub","url":"https://sciencecalchub.com/articles/biology"}) }} />
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
          /articles/biology • {list.length} of {BIOLOGY_ARTICLE_COUNT} Guides
        </p>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          {activeCat ? `${activeCat.title} Articles` : "Biology Study Articles & Lab Guides"}
        </h1>
      </header>

      <div className="flex flex-wrap gap-2">
        <Link
          href="/articles/biology"
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
            !activeCat ? "bg-emerald-700 text-white" : "bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
          }`}
        >
          All ({BIOLOGY_ARTICLE_COUNT})
        </Link>
        {BIOLOGY_CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/articles/biology?category=${cat.slug}`}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
              activeCat?.slug === cat.slug
                ? "bg-emerald-700 text-white"
                : "bg-slate-200/80 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
          >
            {cat.shortTitle}
          </Link>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {list.map((article) => (
          <Link
            key={article.slug}
            href={`/articles/biology/${article.slug}`}
            className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 transition hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900/70"
          >
            <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-300">
              <span>{article.level}</span>
              <span>{article.readingMinutes} min read</span>
            </div>
            <h2 className="mt-2 text-base font-bold text-slate-900 dark:text-white">{article.title}</h2>
            <p className="mt-1.5 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">{article.summary}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
