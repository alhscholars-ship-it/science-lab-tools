export interface NumericInputSpec {
  name: string;
  value: number;
  unit: string;
  min?: number;
  max?: number;
  allowZero?: boolean;
  allowNegative?: boolean;
}

export interface ScientificValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export function validateNumericInputs(
  inputs: NumericInputSpec[]
): ScientificValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  for (const input of inputs) {
    if (typeof input.value !== "number" || !Number.isFinite(input.value)) {
      errors.push(`${input.name} must be a finite number.`);
      continue;
    }

    if (!input.unit || input.unit.trim().length === 0) {
      warnings.push(`${input.name} has no unit specified.`);
    }

    if (input.allowNegative === false && input.value < 0) {
      errors.push(`${input.name} cannot be negative.`);
    }

    if (input.allowZero === false && input.value === 0) {
      errors.push(`${input.name} cannot be zero.`);
    }

    if (typeof input.min === "number" && input.value < input.min) {
      errors.push(`${input.name} must be at least ${input.min} ${input.unit}.`);
    }

    if (typeof input.max === "number" && input.value > input.max) {
      errors.push(`${input.name} must be at most ${input.max} ${input.unit}.`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}
