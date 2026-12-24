export * from "./contracts";
export {
  buildLabReportSummary,
  type LabReportInput,
  type LabReportSummary,
} from "@/lib/science-validation/lab-report-builder";
export {
  createVirtualLabDescriptor,
  type SimulationValidityTier,
  type VirtualLabDescriptor,
} from "@/lib/science-validation/virtual-lab";

export function buildLabReportDocument(payload: import("./contracts").LabReportPayload) {
  return {
    format: "lab-summary" as const,
    title: payload.title.trim(),
    discipline: payload.discipline.trim(),
    generatedAt: payload.generatedAt,
    sections: payload.sections,
  };
}
