import { calculators } from "@/content/calculators/registry";
import { scienceFormulas } from "@/content/formulas/registry";
import { scienceGuides } from "@/content/guides/registry";
import { scienceAITools } from "@/content/ai-tools/registry";
import { labReportResources } from "@/content/lab-reports/registry";
import { scientificMethodResources } from "@/content/scientific-method/registry";
import { templateResources } from "@/content/templates/registry";
import { SCIENCE_SOLVER_CATALOG } from "@/lib/science-validation/registry";
import { BIOLOGY_CALCULATORS } from "@/content/biology/calculators";
import { BIOLOGY_ARTICLES } from "@/content/articles/biology/registry";

export type SearchResourceType =
  | "Calculator"
  | "Biology Calculator"
  | "Formula"
  | "Article"
  | "Biology Article"
  | "Guide"
  | "AI Tool"
  | "Lab Report Guide"
  | "Scientific Method Guide"
  | "Template"
  | "System Hub"
  | "Studio Solver";

export type SearchResource = {
  title: string;
  description: string;
  href: string;
  type: SearchResourceType;
  category: string;
  keywords: readonly string[];
};

function pickText(obj: Record<string, unknown>, keys: readonly string[], fallback = ""): string {
  for (const key of keys) {
    const val = obj[key];
    if (typeof val === "string" && val.trim().length > 0) {
      return val.trim();
    }
  }
  return fallback;
}

const systemHubEntries: SearchResource[] = [
  {
    title: "Biology Operating System Hub",
    description: "Dedicated Biology OS overview, 6 core tracks, 108 calculators, and 108 study articles.",
    href: "/biology",
    type: "System Hub",
    category: "Biology OS",
    keywords: ["biology", "bio os", "system", "hub", "108"],
  },
  {
    title: "All 108 Biology Calculators",
    description: "Complete directory of genetics, molecular biology, microscopy, physiology, ecology, and enzyme calculators.",
    href: "/biology-calculators",
    type: "System Hub",
    category: "Biology OS",
    keywords: ["biology calculators", "genetics", "pcr", "ecology", "enzymes"],
  },
  {
    title: "All 108 Biology Articles",
    description: "In-depth derivations, worked examples, common mistakes, and exam checklists for every biology calculator.",
    href: "/articles/biology",
    type: "System Hub",
    category: "Biology OS",
    keywords: ["biology articles", "guides", "derivations", "notes"],
  },
  {
    title: "All Science Calculators Directory",
    description: "Physics, chemistry, and laboratory calculators with SI unit guards.",
    href: "/calculators",
    type: "System Hub",
    category: "Calculators",
    keywords: ["calculators", "physics", "chemistry", "laboratory"],
  },
  {
    title: "Solver Studio",
    description: "Deterministic multi-discipline solvers with live validation.",
    href: "/studio",
    type: "System Hub",
    category: "Studio",
    keywords: ["studio", "solver", "deterministic", "workspace"],
  },
  {
    title: "Articles & Guides Library",
    description: "Scientific articles, lab report guides, and study references.",
    href: "/articles",
    type: "System Hub",
    category: "Articles",
    keywords: ["articles", "library", "guides", "research"],
  },
];

const legacyCalculatorEntries: SearchResource[] = calculators.map((item) => {
  const rec = item as unknown as Record<string, unknown>;
  const slug = pickText(rec, ["slug"], item.href.split("/").pop() ?? "calculator");
  const level = pickText(rec, ["level"], "general").toLowerCase();
  return {
    title: pickText(rec, ["name", "title"], slug),
    description: pickText(rec, ["description", "summary", "shortDescription"], `${item.category} calculator`),
    href: item.href,
    type: "Calculator",
    category: item.category,
    keywords: [slug, item.category, level, "calculator"],
  };
});

const biologyCalculatorEntries: SearchResource[] = BIOLOGY_CALCULATORS.map((calc) => ({
  title: calc.name,
  description: calc.summary,
  href: `/biology-calculators/${calc.slug}`,
  type: "Biology Calculator",
  category: "Biology OS",
  keywords: ["biology", "bio", calc.category, calc.shortName, calc.level.toLowerCase(), calc.slug],
}));

const biologyArticleEntries: SearchResource[] = BIOLOGY_ARTICLES.map((article) => ({
  title: article.title,
  description: article.summary,
  href: `/articles/biology/${article.slug}`,
  type: "Biology Article",
  category: "Biology Articles",
  keywords: ["biology", "article", "guide", article.category, article.categoryLabel, article.slug],
}));

const formulaEntries: SearchResource[] = scienceFormulas.map((formula) => {
  const rec = formula as unknown as Record<string, unknown>;
  return {
    title: pickText(rec, ["name", "title"], formula.slug),
    description: pickText(rec, ["description", "summary", "formula"], "Formula reference"),
    href: `/formulas/${formula.slug}`,
    type: "Formula",
    category: formula.category,
    keywords: [formula.slug, formula.category, "formula", "equation"],
  };
});

const guideEntries: SearchResource[] = scienceGuides.map((guide) => {
  const rec = guide as unknown as Record<string, unknown>;
  return {
    title: pickText(rec, ["title", "name"], guide.slug),
    description: pickText(rec, ["description", "summary", "excerpt"], "Study guide"),
    href: `/guides/${guide.slug}`,
    type: "Guide",
    category: "Guides",
    keywords: [guide.slug, "guide", "article", "concept"],
  };
});

const aiToolEntries: SearchResource[] = scienceAITools.map((tool) => {
  const rec = tool as unknown as Record<string, unknown>;
  return {
    title: pickText(rec, ["name", "title"], tool.slug),
    description: pickText(rec, ["description", "summary", "shortDescription"], "AI science tool"),
    href: tool.href,
    type: "AI Tool",
    category: "AI Tools",
    keywords: [tool.slug, "ai", "tutor", "solver", "tool"],
  };
});

const labReportEntries: SearchResource[] = labReportResources.map((item) => {
  const rec = item as unknown as Record<string, unknown>;
  return {
    title: pickText(rec, ["title", "name"], item.slug),
    description: pickText(rec, ["description", "summary"], "Lab report introduction and guide"),
    href: item.href,
    type: "Lab Report Guide",
    category: "Lab Reports",
    keywords: [item.slug, "lab report", "article", "protocol"],
  };
});

const scientificMethodEntries: SearchResource[] = scientificMethodResources.map((item) => {
  const rec = item as unknown as Record<string, unknown>;
  return {
    title: pickText(rec, ["title", "name"], item.slug),
    description: pickText(rec, ["description", "summary"], "Scientific method and controlled variables guide"),
    href: item.href,
    type: "Scientific Method Guide",
    category: "Scientific Method",
    keywords: [item.slug, "scientific method", "hypothesis", "variables"],
  };
});

const templateEntries: SearchResource[] = templateResources.map((item) => {
  const rec = item as unknown as Record<string, unknown>;
  return {
    title: pickText(rec, ["title", "name"], item.slug),
    description: pickText(rec, ["description", "summary"], "Printable worksheet template"),
    href: item.href,
    type: "Template",
    category: "Templates",
    keywords: [item.slug, "template", "worksheet", "pdf"],
  };
});

const existingHrefs = new Set<string>([
  ...systemHubEntries.map((i) => i.href),
  ...legacyCalculatorEntries.map((i) => i.href),
  ...biologyCalculatorEntries.map((i) => i.href),
  ...biologyArticleEntries.map((i) => i.href),
  ...formulaEntries.map((i) => i.href),
  ...guideEntries.map((i) => i.href),
  ...aiToolEntries.map((i) => i.href),
  ...labReportEntries.map((i) => i.href),
  ...scientificMethodEntries.map((i) => i.href),
  ...templateEntries.map((i) => i.href),
]);

const solverSearchEntries: SearchResource[] = SCIENCE_SOLVER_CATALOG
  .map((solver) => {
    const href = `/studio?solver=${encodeURIComponent(solver.slug)}`;
    const category =
      solver.discipline === "chemistry"
        ? "Chemistry"
        : solver.discipline === "biology"
          ? "Biology OS"
          : "Physics";

    return {
      title: solver.title,
      description: `Deterministic ${solver.discipline} solver (${solver.slug}) with SI validation and formula bounds.`,
      href,
      type: "Studio Solver" as const,
      category,
      keywords: [solver.discipline, solver.slug, "solver", "studio", "deterministic"],
    };
  })
  .filter((entry) => !existingHrefs.has(entry.href));

const rawResources: SearchResource[] = [
  ...systemHubEntries,
  ...biologyCalculatorEntries,
  ...legacyCalculatorEntries,
  ...biologyArticleEntries,
  ...guideEntries,
  ...formulaEntries,
  ...aiToolEntries,
  ...labReportEntries,
  ...scientificMethodEntries,
  ...templateEntries,
  ...solverSearchEntries,
];

const seen = new Set<string>();
export const SITE_SEARCH_RESOURCES: SearchResource[] = rawResources.filter((item) => {
  if (seen.has(item.href)) return false;
  seen.add(item.href);
  return true;
});

// Backward-compatible export expected by /search and existing unit tests
export const siteSearchIndex: readonly SearchResource[] = SITE_SEARCH_RESOURCES;

export function searchSiteResources(
  query: string,
  options?: { type?: SearchResourceType | "All"; limit?: number },
): SearchResource[] {
  const normalized = query.trim().toLowerCase();
  const typeFilter = options?.type ?? "All";
  const limit = options?.limit ?? 40;

  const pool =
    typeFilter === "All"
      ? SITE_SEARCH_RESOURCES
      : SITE_SEARCH_RESOURCES.filter((item) => item.type === typeFilter);

  if (!normalized) {
    return [];
  }

  const terms = normalized.split(/\s+/).filter(Boolean);

  const scored = pool
    .map((item) => {
      const title = item.title.toLowerCase();
      const desc = item.description.toLowerCase();
      const cat = item.category.toLowerCase();
      const kw = item.keywords.join(" ").toLowerCase();
      const href = item.href.toLowerCase();

      let score = 0;
      for (const term of terms) {
        if (title === term) score += 100;
        else if (title.startsWith(term)) score += 50;
        else if (title.includes(term)) score += 30;
        if (kw.includes(term)) score += 20;
        if (cat.includes(term)) score += 15;
        if (href.includes(term)) score += 12;
        if (desc.includes(term)) score += 8;
      }

      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));

  return scored.slice(0, limit).map((entry) => entry.item);
}

// Backward-compatible search entrypoint
export function searchSite(query: string, limit = 40): SearchResource[] {
  return searchSiteResources(query, { limit });
}
