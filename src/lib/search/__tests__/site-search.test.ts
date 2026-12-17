import { describe, expect, it } from "vitest";

import { calculators } from "@/content/calculators/registry";
import { labReportResources } from "@/content/lab-reports/registry";
import { scientificMethodResources } from "@/content/scientific-method/registry";
import { scienceFormulas } from "@/content/formulas/registry";
import { templateResources } from "@/content/templates/registry";
import { SCIENCE_SOLVER_CATALOG } from "@/lib/science-validation/registry";

import { searchSite, siteSearchIndex } from "../site-search";

describe("site search", () => {
  it("indexes every published searchable resource without duplicate hrefs", () => {
    const minimumExpectedCount = calculators.length + labReportResources.length
      + scientificMethodResources.length + templateResources.length;
    expect(siteSearchIndex.length).toBeGreaterThanOrEqual(minimumExpectedCount);
    expect(new Set(siteSearchIndex.map(({ href }) => href)).size).toBe(siteSearchIndex.length);
    expect(SCIENCE_SOLVER_CATALOG.length + scienceFormulas.length).toBeGreaterThan(0);
  });

  it("ranks exact and title matches ahead of description-only matches", () => {
    const results = searchSite("molarity");
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((item) => item.href === "/calculators/molarity-calculator")).toBe(true);
    expect(results[0].title.toLowerCase()).toContain("molarity");
  });

  it("searches across each resource family", () => {
    expect(searchSite("lab report introduction").some(({ type }) => type === "Lab Report Guide")).toBe(true);
    expect(searchSite("controlled variables").some(({ type }) => type === "Scientific Method Guide")).toBe(true);
    expect(searchSite("printable worksheet").some(({ type }) => type === "Template")).toBe(true);
    expect(searchSite("kinetic energy").some(({ type }) => type === "Calculator")).toBe(true);
  });

  it("normalizes punctuation and enforces limits", () => {
    expect(searchSite("mean, median & mode", 1)).toHaveLength(1);
    expect(searchSite("science", 4)).toHaveLength(4);
    expect(searchSite("   ")).toEqual([]);
  });
});
