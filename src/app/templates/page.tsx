import type { Metadata } from "next";
import Link from "next/link";

import { LazyInteractiveLabSuite } from "@/components/templates/lazy-interactive-lab-suite";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { templateCategories, templateResources } from "@/content/templates/registry";
import { absoluteUrl } from "@/lib/seo/url";

const pageTitle = "Science Templates and Worksheets";
const pageDescription = "Download and use structured science templates and worksheets for experiments, data tables, graphing, and lab reports.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/templates" },
  openGraph: { title: `${pageTitle} | ${siteConfig.name}`, description: pageDescription, type: "website", url: absoluteUrl("/templates") },
  twitter: { card: "summary_large_image", title: `${pageTitle} | ${siteConfig.name}`, description: pageDescription },
  robots: { index: true, follow: true },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: pageTitle,
  description: pageDescription,
  url: absoluteUrl("/templates"),
  isPartOf: { "@type": "WebSite", name: siteConfig.name, url: absoluteUrl("/") },
  about: { "@type": "Thing", name: "Science templates and worksheets" },
  mainEntity: { "@type": "ItemList", numberOfItems: templateResources.length, itemListElement: templateResources.map((resource, index) => ({ "@type": "ListItem", position: index + 1, name: resource.title, url: absoluteUrl(resource.href) })) },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Templates", item: absoluteUrl("/templates") },
  ],
};

const CATEGORY_BADGES: Record<string, string> = {
  "Scientific Method": "border-cyan-400/35 bg-cyan-400/10 text-cyan-200",
  "Data Recording": "border-fuchsia-400/35 bg-fuchsia-500/10 text-fuchsia-200",
  "Classroom Worksheet": "border-emerald-400/35 bg-emerald-500/10 text-emerald-200",
  "Lab Report": "border-amber-400/35 bg-amber-500/10 text-amber-200",
};

export default function TemplatesPage() {
  return (
    <main className="min-h-screen bg-[#040711] text-[#f8fafc] selection:bg-fuchsia-500/30">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />

      <section className="relative overflow-hidden border-b border-cyan-400/15 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.22),transparent_50%),radial-gradient(circle_at_15%_25%,rgba(124,58,237,0.25),transparent_52%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.15),transparent_55%)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <li><Link href="/" className="transition hover:text-cyan-300">Home</Link></li>
              <li className="text-slate-600">/</li>
              <li aria-current="page" className="font-bold text-cyan-300">Templates</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-cyan-200 uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Printable Resources • {templateResources.length} Templates &amp; Worksheets
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
              Science Templates &amp; <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">Worksheets</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {pageDescription}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6">
        {templateCategories.map((category, idx) => {
          const resources = templateResources.filter((resource) => resource.category === category);
          const headingId = `template-cat-${category.toLowerCase().replaceAll(" ", "-")}`;
          const badgeClass = CATEGORY_BADGES[category] || "border-cyan-400/35 bg-cyan-400/10 text-cyan-200";

          return (
            <section key={category} aria-labelledby={headingId} id={headingId} className="space-y-5">
              <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-xs font-bold tracking-widest text-fuchsia-300 uppercase">0{idx + 1} • Printable Resources</p>
                  <h2 id={headingId} className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl">{category}</h2>
                </div>
                <span className="w-fit rounded-lg border border-white/10 bg-[#0b1124] px-3 py-1.5 font-mono text-xs font-bold text-cyan-300">{resources.length} {resources.length === 1 ? "resource" : "resources"}</span>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {resources.map((resource) => (
                  <article key={resource.slug} className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d1428] to-[#080d1b] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-950/40">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className={`rounded-lg border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${badgeClass}`}>{resource.category}</span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300 uppercase"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Published</span>
                      </div>
                      <h3 className="mt-3.5 text-lg font-extrabold tracking-tight text-white group-hover:text-cyan-300"><Link href={resource.href}>{resource.title}</Link></h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{resource.shortDescription}</p>
                    </div>
                    <Link href={resource.href} className="mt-5 inline-flex items-center justify-between rounded-xl border border-cyan-400/25 bg-[#060a14] px-4 py-2.5 text-xs font-extrabold tracking-wide text-cyan-200 transition group-hover:border-cyan-400/60 group-hover:bg-gradient-to-r group-hover:from-violet-600 group-hover:to-cyan-500 group-hover:text-white"><span>Open resource</span><span aria-hidden="true">→</span></Link>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        <section className="space-y-5 pt-2">
          <div>
            <p className="font-mono text-xs font-bold tracking-widest text-fuchsia-300 uppercase">Related guides</p>
            <h2 className="mt-1 text-2xl font-black tracking-tight text-white">Pair worksheets with step-by-step guides</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-[#0b1124] p-5 transition hover:border-cyan-400/50">
              <p className="font-mono text-[11px] font-bold tracking-wider text-cyan-300 uppercase">Scientific method</p>
              <h3 className="mt-2 text-lg font-extrabold text-white">Plan fair tests and variables</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">Learn how to write hypotheses, identify variables, design experiments, collect data, and evaluate evidence.</p>
              <Link href="/scientific-method" className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-300 hover:text-cyan-200">Explore Scientific Method Guides →</Link>
            </article>
            <article className="rounded-2xl border border-white/10 bg-[#0b1124] p-5 transition hover:border-fuchsia-400/50">
              <p className="font-mono text-[11px] font-bold tracking-wider text-fuchsia-300 uppercase">Laboratory reporting</p>
              <h3 className="mt-2 text-lg font-extrabold text-white">Write complete science reports</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">Review report structure, methods, results, discussion, conclusions, tables, graphs, and significant figures.</p>
              <Link href="/lab-reports" className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-fuchsia-300 hover:text-fuchsia-200">Explore Lab Report Guides →</Link>
            </article>
          </div>
        </section>

        <Container className="no-print">
          <LazyInteractiveLabSuite defaultMode="experiment" />
        </Container>
      </section>
    </main>
  );
}
