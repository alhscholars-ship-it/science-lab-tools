export interface GroundedClaimInput {
  engineOk: boolean;
  formula: string;
  reference: string;
  limitations: string[];
  summaryText: string;
}

export interface GroundedAiResponse {
  ok: boolean;
  verifiedCalculationsUsed: boolean;
  formula: string | null;
  reference: string | null;
  limitations: string[];
  summaryText: string;
  errors: string[];
}

export function buildGroundedScienceSummary(
  input: GroundedClaimInput
): GroundedAiResponse {
  const cleanSummary = (input.summaryText || "").trim();
  const cleanLimitations = Array.isArray(input.limitations)
    ? input.limitations.map((item) => item.trim()).filter((item) => item.length > 0)
    : [];

  if (cleanSummary.length === 0) {
    return {
      ok: false,
      verifiedCalculationsUsed: false,
      formula: null,
      reference: null,
      limitations: cleanLimitations,
      summaryText: "",
      errors: ["Summary text cannot be empty."],
    };
  }

  if (!input.engineOk) {
    return {
      ok: false,
      verifiedCalculationsUsed: false,
      formula: null,
      reference: null,
      limitations: [
        ...cleanLimitations,
        "Deterministic calculation engine did not verify numerical inputs or outputs.",
      ],
      summaryText: cleanSummary,
      errors: [
        "Cannot attach verified numerical claims when calculation engine status is not ok.",
      ],
    };
  }

  return {
    ok: true,
    verifiedCalculationsUsed: true,
    formula: input.formula.trim() || null,
    reference: input.reference.trim() || null,
    limitations: cleanLimitations,
    summaryText: cleanSummary,
    errors: [],
  };
}
