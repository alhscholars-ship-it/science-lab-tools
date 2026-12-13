import type { Metadata } from "next";
import Link from "next/link";

import { createBreadcrumbSchema, serializeJsonLd } from "@/lib/seo/schema";
import { searchSite, siteSearchIndex } from "@/lib/search/site-search";

const pageTitle = "Search Science Lab Tools";
const pageDescription = "Search science calculators, laboratory report guides, scientific-method resources, and printable classroom templates.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

const breadcrumbSchema = createBreadcrumbSchema({ pageName: pageTitle, pagePath: "/search", parentName: "Science Resources", parentPath: "/" });

const QUICK_QUERIES = ["molarity", "hypothesis", "graphing", "percent error", "density", "ohm"] as const;

const BROWSE_HUBS = [
  { code: "01 • CALCULATORS", title: "Calculators", href: "/calculators", desc: "Physics, chemistry, and laboratory calculation tools.", accent: "hover:border-cyan-400/50", tag: "text-cyan-300" },
  { code: "02 • LAB REPORTS", title: "Lab Reports", href: "/lab-reports", desc: "Guidance for every part of a laboratory report.", accent: "hover:border-fuchsia-400/50", tag: "text-fuchsia-300" },
  { code: "03 • SCIENTIFIC METHOD", title: "Scientific Method", href: "/scientific-method", desc: "Plan fair, measurable, and repeatable investigations.", accent: "hover:border-emerald-400/50", tag: "text-emerald-300" },
  { code: "04 • TEMPLATES", title: "Templates", href: "/templates", desc: "Printable worksheets and data-recording resources.", accent: "hover:border-amber-400/50", tag: "text-amber-300" },
] as const;

type SearchPageProps = { searchParams: Promise<{ q?: string | string[] }> };

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const results = query ? searchSite(query) : [];

  return (
    <main className="min-h-screen bg-[#040711] text-[#f8fafc] selection:bg-fuchsia-500/30">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }} />

      <section className="relative overflow-hidden border-b border-cyan-400/15 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.22),transparent_50%),radial-gradient(circle_at_15%_25%,rgba(124,58,237,0.25),transparent_52%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.15),transparent_55%)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <li><Link href="/" className="transition hover:text-cyan-300">Home</Link></li>
              <li className="text-slate-600">/</li>
              <li aria-current="page" className="font-bold text-cyan-300">Search</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-cyan-200 uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Find a Science Resource • {siteSearchIndex.length} Indexed Tools &amp; Guides
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
              Search <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">Science Lab Tools</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Search {siteSearchIndex.length} calculators, guides, worksheets, and laboratory resources from one place.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6">
        <form className="rounded-2xl border border-cyan-400/25 bg-[#0b1124]/95 p-5 shadow-xl shadow-black/50 sm:p-6" action="/search" method="get" role="search">
          <label htmlFor="site-search-query" className="block font-mono text-xs font-bold tracking-wider text-cyan-300 uppercase">
            What do you need help with?
          </label>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <input id="site-search-query" name="q" type="search" defaultValue={query} placeholder="Try molarity, hypothesis, graphing, or percent error" maxLength={100} autoFocus className="flex-1 rounded-xl border border-white/15 bg-[#060a15] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20" />
            <button type="submit" className="rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-fuchsia-600/25 transition hover:brightness-110">Search</button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
            <span className="font-mono text-[11px] text-slate-400">Quick queries:</span>
            {QUICK_QUERIES.map((term) => (
              <Link key={term} href={`/search?q=${encodeURIComponent(term)}`} className="rounded-lg border border-white/10 bg-[#060a15] px-3 py-1 font-mono text-xs font-semibold text-cyan-200 transition hover:border-cyan-400/50 hover:bg-cyan-400/10">{term}</Link>
            ))}
          </div>
        </form>

        {query ? (
          <section aria-labelledby="search-results-heading" className="space-y-5">
            <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-bold tracking-widest text-fuchsia-300 uppercase">Search results</p>
                <h2 id="search-results-heading" className="mt-1 text-2xl font-black tracking-tight text-white">Results for “{query}”</h2>
              </div>
              <span className="w-fit rounded-lg border border-white/10 bg-[#0b1124] px-3 py-1.5 font-mono text-xs font-bold text-emerald-300">{results.length} {results.length === 1 ? "result" : "results"}</span>
            </div>

            {results.length ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {results.map((result) => (
                  <article key={result.href} className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d1428] to-[#080d1b] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-950/40">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-cyan-200 uppercase">{result.type}</span>
                        <span className="rounded-lg border border-fuchsia-400/30 bg-fuchsia-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-fuchsia-200 uppercase">{result.category}</span>
                      </div>
                      <h3 className="mt-3.5 text-lg font-extrabold tracking-tight text-white group-hover:text-cyan-300"><Link href={result.href}>{result.title}</Link></h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{result.description}</p>
                    </div>
                    <Link href={result.href} className="mt-5 inline-flex items-center justify-between rounded-xl border border-cyan-400/25 bg-[#060a14] px-4 py-2 text-xs font-extrabold text-cyan-200 transition group-hover:border-cyan-400/60 group-hover:bg-gradient-to-r group-hover:from-violet-600 group-hover:to-cyan-500 group-hover:text-white"><span>Open resource</span><span aria-hidden="true">→</span></Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-[#0b1124] p-10 text-center">
                <h3 className="text-lg font-extrabold text-white">No matching resources found</h3>
                <p className="mt-2 text-sm text-slate-400">Try a shorter subject name, a formula, or a task such as “write a hypothesis.”</p>
              </div>
            )}
          </section>
        ) : (
          <section aria-labelledby="search-start-heading" className="space-y-5">
            <div>
              <p className="font-mono text-xs font-bold tracking-widest text-fuchsia-300 uppercase">Browse instead</p>
              <h2 id="search-start-heading" className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl">Explore by resource type</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {BROWSE_HUBS.map((hub) => (
                <Link key={hub.href} href={hub.href} className={`group rounded-2xl border border-white/10 bg-[#0b1124] p-5 transition duration-200 hover:-translate-y-1 ${hub.accent}`}>
                  <span className={`font-mono text-[10px] font-bold uppercase ${hub.tag}`}>{hub.code}</span>
                  <h3 className="mt-2 text-lg font-extrabold text-white group-hover:text-cyan-300">{hub.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{hub.desc}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  );
}
