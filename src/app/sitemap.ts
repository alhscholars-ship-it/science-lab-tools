import type { MetadataRoute } from "next";

import { calculators } from "@/content/calculators/registry";
import { scienceFormulas } from "@/content/formulas/registry";
import { scienceGuides } from "@/content/guides/registry";
import { sitemapRoutes } from "@/content/site-routes";
import { scienceAITools } from "@/content/ai-tools/registry";

const productionOrigin = "https://sciencecalchub.com";
const lastModifiedDate = new Date("2026-12-24T00:00:00.000Z");

const flagshipPaths = new Set<string>([
  "/calculators/measurement-uncertainty-calculator",
  "/calculators/percent-error-calculator",
  "/calculators/significant-figures-calculator",
  "/templates/experiment-planning-template",
  "/templates/data-table-template",
]);

function productionUrl(path: string): string {
  return new URL(
    path.startsWith("/") ? path : `/${path}`,
    `${productionOrigin}/`,
  ).toString();
}

import { BIOLOGY_CALCULATORS } from "@/content/biology/calculators";
import { BIOLOGY_ARTICLES } from "@/content/articles/biology/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = sitemapRoutes.map(
    ({ path, changeFrequency, priority }) => ({
      url: productionUrl(path),
      lastModified: lastModifiedDate,
      changeFrequency,
      priority,
    }),
  );

  const calculatorEntries: MetadataRoute.Sitemap = calculators.map(
    ({ href, slug }) => {
      const targetPath = href ?? `/calculators/${slug}`;
      return {
        url: productionUrl(targetPath),
        lastModified: lastModifiedDate,
        changeFrequency: "weekly",
        priority: flagshipPaths.has(targetPath) ? 0.9 : 0.8,
      };
    },
  );

  const formulaEntries: MetadataRoute.Sitemap = scienceFormulas.map(
    ({ slug }) => ({
      url: productionUrl(`/formulas/${slug}`),
      lastModified: lastModifiedDate,
      changeFrequency: "monthly",
      priority: 0.75,
    }),
  );

  const guideEntries: MetadataRoute.Sitemap = scienceGuides.map(({ slug }) => ({
    url: productionUrl(`/guides/${slug}`),
    lastModified: lastModifiedDate,
    changeFrequency: "monthly",
    priority: 0.75,
  }));
  const biologyEntries: MetadataRoute.Sitemap = [
    { url: productionUrl("/biology"), lastModified: lastModifiedDate, changeFrequency: "weekly", priority: 0.9 },
    { url: productionUrl("/biology-calculators"), lastModified: lastModifiedDate, changeFrequency: "weekly", priority: 0.85 },
    { url: productionUrl("/articles"), lastModified: lastModifiedDate, changeFrequency: "weekly", priority: 0.85 },
    { url: productionUrl("/articles/biology"), lastModified: lastModifiedDate, changeFrequency: "weekly", priority: 0.85 },
    ...BIOLOGY_CALCULATORS.map(({ slug }) => ({
      url: productionUrl(`/biology-calculators/${slug}`),
      lastModified: lastModifiedDate,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...BIOLOGY_ARTICLES.map(({ slug }) => ({
      url: productionUrl(`/articles/biology/${slug}`),
      lastModified: lastModifiedDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];


  const aiToolEntries: MetadataRoute.Sitemap = scienceAITools.map(
    ({ href }) => ({
      url: productionUrl(href),
      lastModified: lastModifiedDate,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  const merged = [
    ...staticEntries,
    ...calculatorEntries,
    ...formulaEntries,
    ...guideEntries,
    ...aiToolEntries,
    ...biologyEntries,
  ];
  const seenUrls = new Set<string>();
  return merged.filter((entry) => {
    if (seenUrls.has(entry.url)) return false;
    seenUrls.add(entry.url);
    return true;
  });
}
