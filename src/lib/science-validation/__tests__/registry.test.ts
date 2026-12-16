import { describe, expect, it } from "vitest";
import {
  SCIENCE_SOLVER_CATALOG,
  getSolverBySlug,
  listSolversByDiscipline,
} from "../registry";

describe("SCIENCE_SOLVER_CATALOG registry", () => {
  it("contains unique slugs across all scientific disciplines", () => {
    const slugs = SCIENCE_SOLVER_CATALOG.map((item) => item.slug);
    expect(slugs.length).toBeGreaterThanOrEqual(50);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("looks up solvers by slug and filters by discipline", () => {
    const carnot = getSolverBySlug("carnot-thermodynamics");
    expect(carnot).toBeDefined();
    expect(carnot?.discipline).toBe("thermodynamics");

    const biology = listSolversByDiscipline("biology");
    expect(biology.some((s) => s.slug === "hardy-weinberg")).toBe(true);
  });
});
