import type { Metadata } from "next";
import Link from "next/link";

import { LazyInteractiveLabSuite } from "@/components/templates/lazy-interactive-lab-suite";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { labReportCategories, labReportResources } from "@/content/lab-reports/registry";
import { absoluteUrl } from "@/lib/seo/url";

const pageTitle = "Lab Report Guides";
const pageDescription = "Learn how to write scientific lab reports with step-by-step guides covering report structure, methods, results, discussion, conclusions, tables, graphs, and templates.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/lab-reports" },
  openGraph: { title: `${pageTitle} | ${siteConfig.name}`, description: pageDescription, type: "website", url: absoluteUrl("/lab-reports") },
  twitter: { card: "summary_large_image", title: `${pageTitle} | ${siteConfig.name}`, description: pageDescription },
  robots: { index: true, follow: true },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: pageTitle,
  description: pageDescription,
  url: absoluteUrl("/lab-reports"),
  isPartOf: { "@type": "WebSite", name: siteConfig.name, url: absoluteUrl("/") },
  about: { "@type": "Thing", name: "Scientific laboratory report writing" },
  mainEntity: { "@type": "ItemList", numberOfItems: labReportResources.length, itemListElement: labReportResources.map((resource, index) => ({ "@type": "ListItem", position: index + 1, name: resource.title, url: absoluteUrl(resource.href) })) },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: "Lab Report Guides", item: absoluteUrl("/lab-reports") },
  ],
};

const CATEGORY_BADGES: Record<string, string> = {
  "Core Guide": "border-cyan-400/35 bg-cyan-400/10 text-cyan-200",
  "Report Section": "border-fuchsia-400/35 bg-fuchsia-500/10 text-fuchsia-200",
  "Writing Skill": "border-emerald-400/35 bg-emerald-500/10 text-emerald-200",
  "Template": "border-amber-400/35 bg-amber-500/10 text-amber-200",
};

export default function LabReportsPage() {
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
              <li aria-current="page" className="font-bold text-cyan-300">Lab Reports</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-cyan-200 uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Scientific Writing Resources • {labReportResources.length} Guides &amp; Templates
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
              Lab Report <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">Guides</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Build accurate and well-structured scientific reports using focused guides for every major report section, then draft directly in the live builder below.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {labReportCategories.map((category) => {
              const slugId = `category-${category.toLowerCase().replaceAll(" ", "-")}`;
              return (
                <a key={category} href={`#${slugId}`} className="rounded-xl border border-white/10 bg-[#0b1124]/90 px-3.5 py-2 font-mono text-xs font-bold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300">
                  {category}
                </a>
              );
            })}
            <a href="#live-report-builder" className="rounded-xl border border-fuchsia-400/40 bg-fuchsia-500/15 px-3.5 py-2 font-mono text-xs font-bold text-fuchsia-200 transition hover:bg-fuchsia-500/25">
              Live Builder ↓
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6">
        {labReportCategories.map((category, idx) => {
          const resources = labReportResources.filter((resource) => resource.category === category);
          const headingId = `category-${category.toLowerCase().replaceAll(" ", "-")}`;
          const badgeClass = CATEGORY_BADGES[category] || "border-cyan-400/35 bg-cyan-400/10 text-cyan-200";

          return (
            <section key={category} aria-labelledby={headingId} id={headingId} className="space-y-5">
              <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-xs font-bold tracking-widest text-fuchsia-300 uppercase">0{idx + 1} • Lab Report Resources</p>
                  <h2 id={headingId} className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl">{category}</h2>
                </div>
                <span className="w-fit rounded-lg border border-white/10 bg-[#0b1124] px-3 py-1.5 font-mono text-xs font-bold text-cyan-300">{resources.length} resources</span>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {resources.map((resource) => (
                  <article key={resource.slug} className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d1428] to-[#080d1b] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-950/40">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className={`rounded-lg border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${badgeClass}`}>{resource.category}</span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300 uppercase"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Available</span>
                      </div>
                      <h3 className="mt-3.5 text-lg font-extrabold tracking-tight text-white group-hover:text-cyan-300">{resource.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{resource.shortDescription}</p>
                    </div>
                    <Link href={resource.href} className="mt-5 inline-flex items-center justify-between rounded-xl border border-cyan-400/25 bg-[#060a14] px-4 py-2.5 text-xs font-extrabold tracking-wide text-cyan-200 transition group-hover:border-cyan-400/60 group-hover:bg-gradient-to-r group-hover:from-violet-600 group-hover:to-cyan-500 group-hover:text-white"><span>Read the guide</span><span aria-hidden="true">→</span></Link>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        <div id="live-report-builder" className="pt-2">
          <Container className="no-print">
            <LazyInteractiveLabSuite defaultMode="report" />
          </Container>
        </div>
      </section>
    </main>
  );
}
