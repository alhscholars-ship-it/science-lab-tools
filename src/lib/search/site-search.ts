import { calculators } from "@/content/calculators/registry";
import { scienceFormulas } from "@/content/formulas/registry";
import { labReportResources } from "@/content/lab-reports/registry";
import { scientificMethodResources } from "@/content/scientific-method/registry";
import { templateResources } from "@/content/templates/registry";
import { SCIENCE_SOLVER_CATALOG } from "@/lib/science-validation/registry";

export type SearchResourceType =
  | "Calculator"
  | "Formula"
  | "Lab Report Guide"
  | "Scientific Method Guide"
  | "Template";

export type SearchResource = {
  title: string;
  description: string;
  href: string;
  type: SearchResourceType;
  category: string;
  keywords: readonly string[];
};

import { BIOLOGY_CALCULATORS } from "@/content/biology/calculators";
import { BIOLOGY_ARTICLES } from "@/content/articles/biology/registry";

const biologySearchEntries: SearchResource[] = [
  ...BIOLOGY_CALCULATORS.map((calc) => ({
    title: calc.name,
    description: calc.summary,
    href: `/biology-calculators/${calc.slug}`,
    type: "Calculator" as const,
    category: "Biology",
    keywords: ["biology", calc.category, calc.level.toLowerCase(), calc.slug],
  })),
  ...BIOLOGY_ARTICLES.map((article) => ({
    title: article.title,
    description: article.summary,
    href: `/articles/biology/${article.slug}`,
    type: "Lab Report Guide" as const,
    category: "Biology Articles",
    keywords: ["biology", "article", "guide", article.category, article.slug],
  })),
];

const existingHrefs = new Set<string>(calculators.map((item) => item.href));

const solverSearchEntries: SearchResource[] = SCIENCE_SOLVER_CATALOG
  .map((solver) => {
    const href = `/studio?solver=${encodeURIComponent(solver.slug)}`;
    const category =
      solver.discipline === "chemistry"
        ? "Chemistry"
        : solver.discipline === "biology"
          ? "Laboratory"
          : "Physics";

    return {
      title: solver.title,
      description: `Deterministic ${solver.discipline} solver (${solver.slug}) with SI validation and formula bounds.`,
      href,
      type: "Calculator" as const,
      category,
      keywords: [solver.discipline, solver.slug, "solver", "studio", "deterministic"],
    };
  })
  .filter((entry) => {
    if (existingHrefs.has(entry.href)) return false;
    existingHrefs.add(entry.href);
    return true;
  });

const formulaSearchEntries: SearchResource[] = scienceFormulas
  .map((formula) => ({
    title: formula.name,
    description: `${formula.equation} — ${formula.description}`,
    href: `/formulas/${formula.slug}`,
    type: "Formula" as const,
    category: formula.category,
    keywords: [
      formula.slug,
      formula.equation,
      ...(formula.keywords ?? []),
      ...(formula.variables ?? []),
    ],
  }))
  .filter((entry) => {
    if (existingHrefs.has(entry.href)) return false;
    existingHrefs.add(entry.href);
    return true;
  });

export const siteSearchIndex: readonly SearchResource[] = [
  ...calculators.map((item) => ({
    title: item.name,
    description: item.shortDescription,
    href: item.href,
    type: "Calculator" as const,
    category: item.category,
    keywords: item.keywords,
  })),
  ...solverSearchEntries,
  ...formulaSearchEntries,
  ...labReportResources.map((item) => ({
    title: item.title,
    description: item.shortDescription,
    href: item.href,
    type: "Lab Report Guide" as const,
    category: item.category,
    keywords: item.keywords,
  })),
  ...scientificMethodResources.map((item) => ({
    title: item.title,
    description: item.shortDescription,
    href: item.href,
    type: "Scientific Method Guide" as const,
    category: item.category,
    keywords: item.keywords,
  })),
  ...templateResources.map((item) => ({
    title: item.title,
    description: item.shortDescription,
    href: item.href,
    type: "Template" as const,
    category: item.category,
    keywords: item.keywords,
  })),
];

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function scoreResource(resource: SearchResource, terms: readonly string[]): number {
  const title = normalize(resource.title);
  const keywords = normalize(resource.keywords.join(" "));
  const description = normalize(resource.description);
  const category = normalize(`${resource.type} ${resource.category}`);

  let score = 0;
  for (const term of terms) {
    if (title === term) score += 20;
    else if (title.startsWith(term)) score += 12;
    else if (title.includes(term)) score += 8;

    if (keywords.includes(term)) score += 5;
    if (category.includes(term)) score += 3;
    if (description.includes(term)) score += 1;
  }
  return score;
}

export function searchSite(query: string, limit = 30): SearchResource[] {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery || limit < 1) return [];

  const terms = [...new Set(normalizedQuery.split(/\s+/).filter(Boolean))];

  return siteSearchIndex
    .map((resource) => ({ resource, score: scoreResource(resource, terms) }))
    .filter(({ score }) => score > 0)
    .sort((first, second) =>
      second.score - first.score || first.resource.title.localeCompare(second.resource.title),
    )
    .slice(0, limit)
    .map(({ resource }) => resource);
}

export const SITE_SEARCH_RESOURCES: SearchResource[] = [...biologySearchEntries];
