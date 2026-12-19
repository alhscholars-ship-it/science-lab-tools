const UNIT_FACTORS: Record<string, number> = {
  // Volume (base: L)
  L: 1,
  mL: 1e-3,
  uL: 1e-6,
  "μL": 1e-6,
  nL: 1e-9,
  // Concentration (base: mol/L)
  M: 1,
  mM: 1e-3,
  uM: 1e-6,
  "μM": 1e-6,
  nM: 1e-9,
  // Mass (base: g)
  g: 1,
  mg: 1e-3,
  ug: 1e-6,
  "μg": 1e-6,
  ng: 1e-9,
  pg: 1e-12,
  // Length (base: m)
  m: 1,
  cm: 1e-2,
  mm: 1e-3,
  um: 1e-6,
  "μm": 1e-6,
  nm: 1e-9,
  // Temperature conversion handled explicitly
};

export function convertLinearUnit(value: number, fromUnit: string, toUnit: string): number {
  if (fromUnit === toUnit) return value;
  const from = UNIT_FACTORS[fromUnit];
  const to = UNIT_FACTORS[toUnit];
  if (!from || !to) {
    throw new Error(`Unsupported unit conversion: ${fromUnit} -> ${toUnit}`);
  }
  return (value * from) / to;
}

export function celsiusToKelvin(celsius: number): number {
  return celsius + 273.15;
}

export function formatSci(value: number, sigFigs = 4): string {
  if (!Number.isFinite(value)) return "N/A";
  if (value === 0) return "0";
  const abs = Math.abs(value);
  if (abs >= 1e4 || abs < 1e-3) {
    return value.toExponential(Math.max(1, sigFigs - 1));
  }
  return Number(value.toPrecision(sigFigs)).toString();
}
