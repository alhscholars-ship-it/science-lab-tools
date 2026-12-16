export type LengthUnit = "m" | "cm" | "mm" | "km" | "ft";
export type SpeedUnit = "m/s" | "km/h" | "mph" | "ft/s";
export type AngleUnit = "deg" | "rad";

const LENGTH_TO_METERS: Record<LengthUnit, number> = {
  m: 1,
  cm: 0.01,
  mm: 0.001,
  km: 1000,
  ft: 0.3048,
};

const SPEED_TO_MPS: Record<SpeedUnit, number> = {
  "m/s": 1,
  "km/h": 1000 / 3600,
  mph: 0.44704,
  "ft/s": 0.3048,
};

export function convertLengthToMeters(
  value: number,
  unit: LengthUnit
): { ok: boolean; valueMeters: number | null; error?: string } {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return { ok: false, valueMeters: null, error: "Length must be a finite number." };
  }
  const factor = LENGTH_TO_METERS[unit];
  if (!factor) {
    return { ok: false, valueMeters: null, error: `Unsupported length unit: ${String(unit)}.` };
  }
  return { ok: true, valueMeters: value * factor };
}

export function convertSpeedToMps(
  value: number,
  unit: SpeedUnit
): { ok: boolean; valueMps: number | null; error?: string } {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return { ok: false, valueMps: null, error: "Speed must be a finite number." };
  }
  const factor = SPEED_TO_MPS[unit];
  if (!factor) {
    return { ok: false, valueMps: null, error: `Unsupported speed unit: ${String(unit)}.` };
  }
  return { ok: true, valueMps: value * factor };
}

export function convertAngleToRadians(
  value: number,
  unit: AngleUnit
): { ok: boolean; valueRad: number | null; error?: string } {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return { ok: false, valueRad: null, error: "Angle must be a finite number." };
  }
  if (unit === "rad") {
    return { ok: true, valueRad: value };
  }
  if (unit === "deg") {
    return { ok: true, valueRad: (value * Math.PI) / 180 };
  }
  return { ok: false, valueRad: null, error: `Unsupported angle unit: ${String(unit)}.` };
}
