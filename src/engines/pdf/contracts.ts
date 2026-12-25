export type ReportFormat = "a4-print" | "lab-summary";

export interface LabReportPayload {
  title: string;
  discipline: string;
  generatedAt: string;
  runId?: string;
  checksum?: string;
  metadata?: {
    studentName?: string;
    classOrLevel?: string;
    institution?: string;
    leastCountNote?: string;
    referenceStandard?: string;
  };
  sections: Array<{
    heading: string;
    rows: Array<{ label: string; value: string }>;
  }>;
  qcFlags?: string[];
}
