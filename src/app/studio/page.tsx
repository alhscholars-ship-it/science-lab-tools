import type { Metadata } from "next";
import ScienceSolverStudio from "@/components/studio/ScienceSolverStudio";
import { SCIENCE_SOLVER_CATALOG } from "@/lib/science-validation/registry";

export const metadata: Metadata = {
  title: "ScienceCalcHub Computation Studio — 63 Verified Scientific Solvers",
  description:
    "Run deterministic physics, chemistry, thermodynamics, optics, engineering, and biology solvers with SI-unit validation.",
};

export default function StudioPage() {
  const solvers = SCIENCE_SOLVER_CATALOG.map(({ slug, title, discipline }) => ({
    slug,
    title,
    discipline,
  }));

  return <ScienceSolverStudio solvers={solvers} />;
}
