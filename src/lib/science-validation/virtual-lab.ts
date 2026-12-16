export type SimulationValidityTier =
  | "educational_approximation"
  | "experimentally_validated";

export interface VirtualLabDescriptor {
  id: string;
  title: string;
  discipline: "Physics" | "Chemistry" | "Biology" | "Engineering";
  validityTier: SimulationValidityTier;
  disclosure: string;
  assumptions: string[];
}

export function createVirtualLabDescriptor(params: {
  id: string;
  title: string;
  discipline: "Physics" | "Chemistry" | "Biology" | "Engineering";
  validityTier: SimulationValidityTier;
  assumptions: string[];
  customDisclosure?: string;
}): { ok: boolean; descriptor: VirtualLabDescriptor | null; errors: string[] } {
  const errors: string[] = [];

  if (!params.id || params.id.trim().length === 0) {
    errors.push("Simulation id is required.");
  }
  if (!params.title || params.title.trim().length === 0) {
    errors.push("Simulation title is required.");
  }
  const cleanAssumptions = Array.isArray(params.assumptions)
    ? params.assumptions.map((a) => a.trim()).filter((a) => a.length > 0)
    : [];
  if (cleanAssumptions.length === 0) {
    errors.push("At least one explicit model assumption is required.");
  }

  if (errors.length > 0) {
    return { ok: false, descriptor: null, errors };
  }

  const defaultDisclosure =
    params.validityTier === "experimentally_validated"
      ? "Validated against reference experimental benchmarks within stated parameter bounds."
      : "Educational approximation model; not a substitute for calibrated laboratory measurements or clinical/experimental verification.";

  const disclosure =
    params.customDisclosure && params.customDisclosure.trim().length > 0
      ? params.customDisclosure.trim()
      : defaultDisclosure;

  return {
    ok: true,
    descriptor: {
      id: params.id.trim(),
      title: params.title.trim(),
      discipline: params.discipline,
      validityTier: params.validityTier,
      disclosure,
      assumptions: cleanAssumptions,
    },
    errors: [],
  };
}
