import type { CsvColumnAnalysisResult } from "./csv-analyzer";

export interface LabReportInput {
  title: string;
  discipline: string;
  objective: string;
  assumptions: string[];
  limitations?: string[];
  analysis: CsvColumnAnalysisResult;
}

export interface LabReportSummary {
  ok: boolean;
  title: string;
  discipline: string;
  markdown: string;
  sections: {
    objective: string;
    assumptions: string[];
    limitations: string[];
    metrics: Record<string, number | string | null>;
  };
  errors: string[];
}

export function buildLabReportSummary(input: LabReportInput): LabReportSummary {
  const errors: string[] = [];
  const cleanAssumptions =
    input.assumptions.length > 0
      ? input.assumptions
      : ["Standard laboratory conditions assumed."];
  const cleanLimitations =
    input.limitations && input.limitations.length > 0
      ? input.limitations
      : ["Results reflect deterministic sample statistics on non-empty numeric rows only."];

  if (!input.title || input.title.trim().length === 0) {
    errors.push("Report title is required.");
  }
  if (!input.objective || input.objective.trim().length === 0) {
    errors.push("Experiment objective is required.");
  }
  if (!input.analysis || !input.analysis.ok || !input.analysis.stats) {
    errors.push("Valid dataset analysis is required to build the lab report.");
  }

  if (errors.length > 0 || !input.analysis.stats) {
    return {
      ok: false,
      title: input.title || "Untitled Lab Report",
      discipline: input.discipline || "General Science",
      markdown: "",
      sections: {
        objective: input.objective?.trim() || "",
        assumptions: cleanAssumptions,
        limitations: cleanLimitations,
        metrics: {},
      },
      errors,
    };
  }

  const s = input.analysis.stats;
  const assumptionsList = cleanAssumptions.map((a) => `- ${a}`).join("\n");
  const limitationsList = cleanLimitations.map((l) => `- ${l}`).join("\n");

  const metrics: Record<string, number | string | null> = {
    columnName: input.analysis.columnName,
    validSampleCount: s.count,
    invalidRowCount: input.analysis.invalidRowCount,
    mean: s.mean,
    sampleStdDev: s.sampleStdDev,
    standardErrorOfMean: s.standardErrorOfMean,
    relativeUncertaintyPercent: s.relativeUncertaintyPercent ?? null,
  };

  const markdown = [
    `# ${input.title.trim()}`,
    `**Discipline:** ${input.discipline.trim() || "General Science"}`,
    "",
    "## Objective",
    input.objective.trim(),
    "",
    "## Assumptions & Reference",
    assumptionsList,
    `- Statistical Reference: ${s.reference}`,
    "",
    "## Quantitative Results",
    `- Analyzed Column: ${input.analysis.columnName}`,
    `- Valid Sample Count: ${s.count}`,
    `- Invalid/Skipped Rows: ${input.analysis.invalidRowCount}`,
    `- Mean: ${s.mean}`,
    `- Sample Standard Deviation (s): ${s.sampleStdDev}`,
    `- Standard Error of Mean (SEM): ${s.standardErrorOfMean}`,
    `- Relative Uncertainty (%): ${s.relativeUncertaintyPercent ?? "N/A"}`,
    "",
    "## Limitations",
    limitationsList,
  ].join("\n");

  return {
    ok: true,
    title: input.title.trim(),
    discipline: input.discipline.trim() || "General Science",
    markdown,
    sections: {
      objective: input.objective.trim(),
      assumptions: cleanAssumptions,
      limitations: cleanLimitations,
      metrics,
    },
    errors: [],
  };
}
