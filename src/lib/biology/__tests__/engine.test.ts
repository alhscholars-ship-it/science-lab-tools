import { describe, expect, it } from "vitest";
import { evaluateBiologyCalculator } from "@/lib/biology/engine";
import { BIOLOGY_CALCULATORS, BIOLOGY_CALCULATOR_COUNT } from "@/content/biology/calculators";
import { BIOLOGY_ARTICLES, BIOLOGY_ARTICLE_COUNT } from "@/content/articles/biology/registry";

describe("Biology Operating System registry & engine", () => {
  it("has at least 100 calculators and matching articles", () => {
    expect(BIOLOGY_CALCULATOR_COUNT).toBeGreaterThanOrEqual(100);
    expect(BIOLOGY_ARTICLE_COUNT).toBe(BIOLOGY_CALCULATOR_COUNT);
    const slugs = new Set(BIOLOGY_CALCULATORS.map((c) => c.slug));
    expect(slugs.size).toBe(BIOLOGY_CALCULATOR_COUNT);
    for (const article of BIOLOGY_ARTICLES) {
      expect(slugs.has(article.calculatorSlug)).toBe(true);
    }
  });

  it("evaluates Hardy-Weinberg equilibrium accurately", () => {
    const spec = BIOLOGY_CALCULATORS.find((c) => c.slug === "hardy-weinberg-equilibrium");
    expect(spec).toBeDefined();
    const out = evaluateBiologyCalculator(spec!, { p: 0.7 });
    expect(out.ok).toBe(true);
    expect(out.primaryValue).toBe("0.3");
  });

  it("rejects invalid PCR division by zero / out-of-range inputs", () => {
    const spec = BIOLOGY_CALCULATORS.find((c) => c.slug === "c1v1-dilution-lab");
    expect(spec).toBeDefined();
    const out = evaluateBiologyCalculator(spec!, { c1: 100, v1: 50, c2: 0 });
    expect(out.ok).toBe(false);
  });
});
