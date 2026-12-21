import {
  BIOLOGY_ARTICLES,
  type BiologyArticle,
} from "@/content/articles/biology/registry";
import { BIOLOGY_CALCULATORS } from "@/content/biology/calculators";

export type BiologyCalculatorEntry = (typeof BIOLOGY_CALCULATORS)[number];

export type BiologyResearchCitations = {
  articleSlug: string;
  calculatorSlug: string;
  category: string;
  categoryLabel: string;
  standards: readonly string[];
};

export function getPairedBiologyCalculator(
  article: Pick<BiologyArticle, "calculatorSlug" | "category">,
): BiologyCalculatorEntry | undefined {
  return (
    BIOLOGY_CALCULATORS.find((item) => item.slug === article.calculatorSlug) ??
    BIOLOGY_CALCULATORS.find((item) => item.category === article.category)
  );
}

export function getRelatedBiologyArticles(
  article: Pick<BiologyArticle, "slug" | "category">,
  limit = 4,
): BiologyArticle[] {
  const sameCategory = BIOLOGY_ARTICLES.filter(
    (item) => item.slug !== article.slug && item.category === article.category,
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const fallback = BIOLOGY_ARTICLES.filter(
    (item) => item.slug !== article.slug && item.category !== article.category,
  );
  return [...sameCategory, ...fallback].slice(0, limit);
}

export function getBiologyResearchCitations(
  article: Pick<BiologyArticle, "slug" | "calculatorSlug" | "category" | "categoryLabel">,
): BiologyResearchCitations {
  return {
    articleSlug: article.slug,
    calculatorSlug: article.calculatorSlug,
    category: article.category,
    categoryLabel: article.categoryLabel,
    standards: [
      "SI Base & Derived Units (BIPM)",
      "Campbell Biology & Peer-Checked Bench Conventions",
      "ScienceCalcHub Formula Verification Registry",
    ],
  };
}
