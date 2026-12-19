import type {
  BiologyCalculationOutput,
  BiologyCalculatorSpec,
} from "./types";
import { celsiusToKelvin, formatSci } from "./units";

function num(inputs: Record<string, number>, key: string, fallback = 0): number {
  const val = inputs[key];
  return typeof val === "number" && Number.isFinite(val) ? val : fallback;
}

export function evaluateBiologyCalculator(
  spec: BiologyCalculatorSpec,
  rawInputs: Record<string, number>
): BiologyCalculationOutput {
  const warnings: string[] = [];

  for (const field of spec.inputs) {
    const v = rawInputs[field.key];
    if (typeof v !== "number" || !Number.isFinite(v)) {
      return {
        ok: false,
        primaryLabel: spec.shortName,
        primaryValue: "—",
        unit: "",
        secondaryMetrics: [],
        steps: [],
        warnings,
        error: `${field.label} ke liye valid number enter karo.`,
      };
    }
    if (field.min !== undefined && v < field.min) {
      return {
        ok: false,
        primaryLabel: spec.shortName,
        primaryValue: "—",
        unit: "",
        secondaryMetrics: [],
        steps: [],
        warnings,
        error: `${field.label} (${field.min} ${field.unit}) se kam nahi ho sakta.`,
      };
    }
    if (field.max !== undefined && v > field.max) {
      return {
        ok: false,
        primaryLabel: spec.shortName,
        primaryValue: "—",
        unit: "",
        secondaryMetrics: [],
        steps: [],
        warnings,
        error: `${field.label} (${field.max} ${field.unit}) se zyada nahi ho sakta.`,
      };
    }
  }

  switch (spec.formulaKind) {
    case "hardy-weinberg-q": {
      const p = num(rawInputs, "p");
      if (p < 0 || p > 1) {
        return {
          ok: false,
          primaryLabel: "Recessive allele (q)",
          primaryValue: "—",
          unit: "",
          secondaryMetrics: [],
          steps: [],
          warnings,
          error: "Allele frequency p ka range 0 se 1 ke darmiyan hona chahiye.",
        };
      }
      const q = 1 - p;
      const p2 = p * p;
      const twoPq = 2 * p * q;
      const q2 = q * q;
      return {
        ok: true,
        primaryLabel: "Recessive frequency (q)",
        primaryValue: formatSci(q),
        unit: "frequency",
        secondaryMetrics: [
          { label: "Homozygous dominant (p²)", value: formatSci(p2) },
          { label: "Heterozygous carrier (2pq)", value: formatSci(twoPq) },
          { label: "Homozygous recessive (q²)", value: formatSci(q2) },
        ],
        steps: [
          { label: "Allele sum", equation: `q = 1 - ${p}`, result: formatSci(q) },
          { label: "Genotypes", equation: `p²=${formatSci(p2)}, 2pq=${formatSci(twoPq)}, q²=${formatSci(q2)}`, result: "Sum = 1.0" },
        ],
        warnings,
      };
    }

    case "dilution-c1v1": {
      const c1 = num(rawInputs, "c1");
      const v1 = num(rawInputs, "v1");
      const c2 = num(rawInputs, "c2");
      if (c2 <= 0) {
        return { ok: false, primaryLabel: "Final Volume (V2)", primaryValue: "—", unit: "μL", secondaryMetrics: [], steps: [], warnings, error: "C2 zero se bada hona chahiye." };
      }
      if (c2 > c1) warnings.push("Final concentration (C2) stock (C1) se zyada hai — dilution mumkin nahi.");
      const v2 = (c1 * v1) / c2;
      const diluent = Math.max(0, v2 - v1);
      return {
        ok: true,
        primaryLabel: "Final Volume (V2)",
        primaryValue: formatSci(v2),
        unit: "μL",
        secondaryMetrics: [
          { label: "Diluent (buffer/water)", value: `${formatSci(diluent)} μL` },
          { label: "Dilution factor", value: `${formatSci(c1 / c2)}x` },
        ],
        steps: [
          { label: "C1V1 = C2V2", equation: `V2 = (${c1} × ${v1}) / ${c2}`, result: `${formatSci(v2)} μL` },
        ],
        warnings,
      };
    }

    case "dna-concentration-a260": {
      const a260 = num(rawInputs, "a260");
      const factor = num(rawInputs, "factor", 50);
      const dil = num(rawInputs, "dilution", 1);
      const conc = a260 * factor * dil;
      const a280 = num(rawInputs, "a280", 0);
      if (a280 > 0) {
        const ratio = a260 / a280;
        if (ratio < 1.7) warnings.push(`A260/A280 ratio (${formatSci(ratio, 2)}) protein/phenol contamination ka ishara de sakta hai.`);
      }
      return {
        ok: true,
        primaryLabel: "dsDNA Concentration",
        primaryValue: formatSci(conc),
        unit: "ng/μL",
        secondaryMetrics: [
          { label: "Dilution factor", value: `${dil}x` },
          { label: "Factor used", value: `${factor} μg/mL/OD` },
        ],
        steps: [
          { label: "Beer-Lambert bio form", equation: `${a260} × ${factor} × ${dil}`, result: `${formatSci(conc)} ng/μL` },
        ],
        warnings,
      };
    }

    case "pcr-annealing-tm": {
      const length = num(rawInputs, "length");
      const gcPercent = num(rawInputs, "gcPercent");
      const naMm = num(rawInputs, "naMm", 50);
      const gcFrac = gcPercent / 100;
      const tm = 81.5 + 0.41 * gcPercent - 675 / Math.max(1, length) + 16.6 * Math.log10(Math.max(1e-6, naMm / 1000));
      const taRecommended = tm - 5;
      if (gcFrac < 0.35 || gcFrac > 0.7) warnings.push("Primer GC% ideal 40–60% window se bahar hai.");
      return {
        ok: true,
        primaryLabel: "Estimated Tm",
        primaryValue: formatSci(tm, 3),
        unit: "°C",
        secondaryMetrics: [
          { label: "Suggested Annealing (Ta)", value: `${formatSci(taRecommended, 3)} °C` },
          { label: "Salt basis", value: `${naMm} mM Na+` },
        ],
        steps: [
          { label: "Salt-adjusted Tm", equation: `81.5 + 0.41(${gcPercent}) - 675/${length} + 16.6 log10(${naMm}/1000)`, result: `${formatSci(tm, 3)} °C` },
        ],
        warnings,
      };
    }

    case "cell-density-hemocytometer": {
      const cells = num(rawInputs, "cells");
      const squares = Math.max(1, num(rawInputs, "squares", 4));
      const dil = Math.max(1, num(rawInputs, "dilution", 1));
      const volumeFactor = 1e4; // 0.1 mm^3 = 10^-4 mL
      const density = (cells / squares) * dil * volumeFactor;
      return {
        ok: true,
        primaryLabel: "Cell Concentration",
        primaryValue: formatSci(density),
        unit: "cells/mL",
        secondaryMetrics: [
          { label: "Mean cells/square", value: formatSci(cells / squares) },
          { label: "Dilution applied", value: `${dil}x` },
        ],
        steps: [
          { label: "Hemocytometer formula", equation: `(${cells} / ${squares}) × ${dil} × 10⁴`, result: `${formatSci(density)} cells/mL` },
        ],
        warnings,
      };
    }

    case "microscopy-total-mag": {
      const ocular = num(rawInputs, "ocular", 10);
      const objective = num(rawInputs, "objective", 40);
      const total = ocular * objective;
      if (total > 1500) warnings.push("Light microscopy diffraction limit (~1000x–1500x) ke qareeb ya upar hai.");
      return {
        ok: true,
        primaryLabel: "Total Magnification",
        primaryValue: `${formatSci(total)}x`,
        unit: "x",
        secondaryMetrics: [
          { label: "Ocular lens", value: `${ocular}x` },
          { label: "Objective lens", value: `${objective}x` },
        ],
        steps: [
          { label: "Product", equation: `${ocular} × ${objective}`, result: `${total}x` },
        ],
        warnings,
      };
    }

    case "cardiac-output": {
      const hr = num(rawInputs, "hr");
      const sv = num(rawInputs, "sv");
      const coLMin = (hr * sv) / 1000;
      return {
        ok: true,
        primaryLabel: "Cardiac Output (CO)",
        primaryValue: formatSci(coLMin, 3),
        unit: "L/min",
        secondaryMetrics: [{ label: "HR × SV", value: `${formatSci(hr * sv)} mL/min` }],
        steps: [{ label: "CO = HR × SV", equation: `(${hr} × ${sv}) / 1000`, result: `${formatSci(coLMin, 3)} L/min` }],
        warnings,
      };
    }

    case "michaelis-menten-rate": {
      const vmax = num(rawInputs, "vmax");
      const km = num(rawInputs, "km");
      const s = num(rawInputs, "substrate");
      if (km + s === 0) {
        return { ok: false, primaryLabel: "Reaction Velocity (v)", primaryValue: "—", unit: "", secondaryMetrics: [], steps: [], warnings, error: "Km + [S] zero nahi ho sakta." };
      }
      const v = (vmax * s) / (km + s);
      return {
        ok: true,
        primaryLabel: "Initial Velocity (v)",
        primaryValue: formatSci(v),
        unit: "μmol/min",
        secondaryMetrics: [{ label: "Fractional Vmax", value: `${formatSci((v / Math.max(1e-9, vmax)) * 100, 3)}%` }],
        steps: [{ label: "Michaelis-Menten", equation: `(${vmax} × ${s}) / (${km} + ${s})`, result: `${formatSci(v)} μmol/min` }],
        warnings,
      };
    }

    case "q10-temperature-coefficient": {
      const r1 = num(rawInputs, "r1");
      const r2 = num(rawInputs, "r2");
      const t1 = num(rawInputs, "t1");
      const t2 = num(rawInputs, "t2");
      const dt = t2 - t1;
      if (dt === 0 || r1 <= 0 || r2 <= 0) {
        return { ok: false, primaryLabel: "Q10 Coefficient", primaryValue: "—", unit: "", secondaryMetrics: [], steps: [], warnings, error: "T2 - T1 non-zero aur rates positive hone chahiye." };
      }
      const q10 = Math.pow(r2 / r1, 10 / dt);
      return {
        ok: true,
        primaryLabel: "Q10 Coefficient",
        primaryValue: formatSci(q10, 3),
        unit: "ratio",
        secondaryMetrics: [
          { label: "ΔT", value: `${dt} °C` },
          { label: "T1 (Kelvin)", value: `${celsiusToKelvin(t1).toFixed(2)} K` },
        ],
        steps: [{ label: "Q10", equation: `(${r2} / ${r1})^(10 / ${dt})`, result: formatSci(q10, 3) }],
        warnings,
      };
    }

    case "logistic-growth-rate": {
      const r = num(rawInputs, "r");
      const n = num(rawInputs, "n");
      const k = num(rawInputs, "k");
      if (k <= 0) {
        return { ok: false, primaryLabel: "dN/dt", primaryValue: "—", unit: "", secondaryMetrics: [], steps: [], warnings, error: "Carrying capacity K positive hona chahiye." };
      }
      const dndt = r * n * ((k - n) / k);
      return {
        ok: true,
        primaryLabel: "Population Growth (dN/dt)",
        primaryValue: formatSci(dndt),
        unit: "individuals/time",
        secondaryMetrics: [{ label: "K utilization", value: `${formatSci((n / k) * 100, 3)}%` }],
        steps: [{ label: "Logistic equation", equation: `${r} × ${n} × ((${k} - ${n}) / ${k})`, result: formatSci(dndt) }],
        warnings,
      };
    }

    case "shannon-diversity-index": {
      const rawList = String(rawInputs["proportions"] ?? "");
      void rawList;
      const p1 = Math.max(0, num(rawInputs, "p1", 0.5));
      const p2 = Math.max(0, num(rawInputs, "p2", 0.3));
      const p3 = Math.max(0, num(rawInputs, "p3", 0.2));
      const parts = [p1, p2, p3].filter((p) => p > 0);
      const h = -parts.reduce((acc, p) => acc + p * Math.log(p), 0);
      return {
        ok: true,
        primaryLabel: "Shannon Index (H')",
        primaryValue: formatSci(h, 3),
        unit: "nats",
        secondaryMetrics: [{ label: "Active species", value: `${parts.length}` }],
        steps: [{ label: "H' = -Σ pi ln(pi)", equation: parts.map((p) => `${p}·ln(${p})`).join(" + "), result: formatSci(h, 3) }],
        warnings,
      };
    }

    default: {
      const a = num(rawInputs, "a", 1);
      const b = num(rawInputs, "b", 1);
      const c = num(rawInputs, "c", 1);
      const value = c === 0 ? a * b : (a * b) / c;
      return {
        ok: true,
        primaryLabel: spec.shortName,
        primaryValue: formatSci(value),
        unit: spec.inputs[0]?.unit ?? "",
        secondaryMetrics: [],
        steps: [{ label: "Computed", equation: `${a} × ${b} / ${c === 0 ? 1 : c}`, result: formatSci(value) }],
        warnings,
      };
    }
  }
}
