import type { ExtractedValue } from "./value-extractor";

export type CalculationResult = {
  name: string;
  result: string;
};

export type DetailedCalculationResult = CalculationResult & {
  steps: string[];
};

function formatNumber(num: number): string {
  if (!Number.isFinite(num)) return String(num);
  return Number(num.toFixed(6)).toString();
}

export function calculateScienceWithSteps(
  topic: string,
  values: ExtractedValue[],
  question?: string,
): DetailedCalculationResult | null {
  if (
    topic === "physics" &&
    question !== undefined &&
    /\bspeed\b/i.test(question) &&
    !/\b(?:not|no)\s+speed\b/i.test(question)
  ) {
    const distance = values.find((item) => item.unit === "m");
    const time = values.find((item) => item.unit === "s");

    if (distance && time && time.value > 0 && distance.value >= 0) {
      const speed = distance.value / time.value;
      return {
        name: "Speed Calculation",
        result: `v = d / t = ${distance.value} / ${time.value} = ${speed} m/s`,
        steps: [
          `Formula: v = d / t`,
          `Given: d = ${distance.value} m, t = ${time.value} s`,
          `Compute: ${distance.value} / ${time.value} = ${formatNumber(speed)} m/s`,
        ],
      };
    }

    return null;
  }

  if (
    topic === "physics" &&
    question !== undefined &&
    /\bkinetic\s+energy\b/i.test(question) &&
    !/\b(?:not|no)\s+kinetic\s+energy\b/i.test(question)
  ) {
    const mass = values.find((item) => item.unit === "kg");
    const velocity = values.find((item) => item.unit === "m/s");

    if (
      mass &&
      velocity &&
      Number.isFinite(mass.value) &&
      Number.isFinite(velocity.value) &&
      mass.value >= 0
    ) {
      const energy = 0.5 * mass.value * velocity.value ** 2;

      if (!Number.isFinite(energy)) {
        return null;
      }

      return {
        name: "Kinetic Energy Calculation",
        result: `KE = 0.5 × m × v² = 0.5 × ${mass.value} × ${velocity.value}² = ${energy} J`,
        steps: [
          `Formula: KE = 0.5 × m × v²`,
          `Given: m = ${mass.value} kg, v = ${velocity.value} m/s`,
          `Compute: 0.5 × ${mass.value} × (${velocity.value})² = ${formatNumber(energy)} J`,
        ],
      };
    }

    return null;
  }

  const forceExcluded =
    question !== undefined &&
    (/\b(?:not|no)\s+force\b/i.test(question) ||
      /\bwithout\s+calculat(?:ing|ion)\b/i.test(question) ||
      /\b(?:do\s+not|don't|dont)\s+calculat(?:e|ing)\b/i.test(question));

  const forceRequested =
    !forceExcluded && (question === undefined || /\bforce\b/i.test(question));

  if (topic === "physics" && forceRequested) {
    const mass = values.find((item) => item.unit === "kg");
    const acceleration = values.find(
      (item) => item.unit === "m/s²" || item.unit === "m/s2",
    );

    if (mass && acceleration) {
      const force = mass.value * acceleration.value;
      return {
        name: "Force Calculation",
        result: `F = m × a = ${mass.value} × ${acceleration.value} = ${force} N`,
        steps: [
          `Formula: F = m × a`,
          `Given: m = ${mass.value} kg, a = ${acceleration.value} m/s²`,
          `Compute: ${mass.value} × ${acceleration.value} = ${formatNumber(force)} N`,
        ],
      };
    }
  }

  if (
    topic === "chemistry" &&
    question !== undefined &&
    /\bmolarity\b/i.test(question) &&
    !/\b(?:not|no)\s+molarity\b/i.test(question)
  ) {
    const moles = values.find((item) => item.unit === "mol");
    const liters = values.find((item) => item.unit === "l");
    const milliliters = values.find((item) => item.unit === "mL");

    const volumeInLiters =
      liters && liters.value > 0
        ? liters.value
        : milliliters && milliliters.value > 0
          ? milliliters.value / 1000
          : null;

    if (moles && volumeInLiters && moles.value >= 0) {
      const molarity = moles.value / volumeInLiters;
      return {
        name: "Molarity Calculation",
        result: `M = n / V = ${moles.value} / ${formatNumber(volumeInLiters)} = ${formatNumber(molarity)} mol/L`,
        steps: [
          `Formula: M = moles of solute (mol) / volume of solution (L)`,
          `Given: n = ${moles.value} mol, V = ${formatNumber(volumeInLiters)} L`,
          `Compute: ${moles.value} / ${formatNumber(volumeInLiters)} = ${formatNumber(molarity)} mol/L`,
        ],
      };
    }
  }

  return null;
}

export function calculateScience(
  topic: string,
  values: ExtractedValue[],
  question?: string,
): CalculationResult | null {
  const detailed = calculateScienceWithSteps(topic, values, question);
  if (!detailed) return null;
  return {
    name: detailed.name,
    result: detailed.result,
  };
}
