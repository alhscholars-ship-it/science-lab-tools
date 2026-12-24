export type CalcDiscipline =
  | "physics"
  | "chemistry"
  | "biology"
  | "thermodynamics"
  | "general";

export interface CalcRequest {
  slug: string;
  discipline?: CalcDiscipline;
  inputs: Record<string, number | string>;
}

export interface CalcError {
  code: "UNKNOWN_SLUG" | "INVALID_INPUT" | "ENGINE_ERROR";
  message: string;
}

export type CalcResult<T = Record<string, unknown>> =
  | { ok: true; data: T }
  | { ok: false; error: CalcError };
