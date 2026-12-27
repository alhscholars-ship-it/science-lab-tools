import type { IndicatorType, TitrationParams, TitrationPoint } from "./types";

const KW = 1e-14;

function clampByte(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function lerpRgb(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] {
  const k = Math.max(0, Math.min(1, t));
  return [
    clampByte(a[0] + (b[0] - a[0]) * k),
    clampByte(a[1] + (b[1] - a[1]) * k),
    clampByte(a[2] + (b[2] - a[2]) * k),
  ];
}

function sigmoid(x: number): number {
  return 1 / (1 + Math.exp(-x));
}

export function getIndicatorRgb(pH: number, indicator: IndicatorType): [number, number, number] {
  switch (indicator) {
    case "phenolphthalein": {
      const t = sigmoid((pH - 9.1) * 2.2);
      return lerpRgb([245, 248, 252], [236, 72, 153], t);
    }
    case "methyl-orange": {
      const t = sigmoid((pH - 3.8) * 2.5);
      return lerpRgb([239, 68, 68], [245, 158, 11], t);
    }
    case "bromothymol-blue": {
      const tAcid = sigmoid((pH - 6.0) * 2.6);
      const tBase = sigmoid((pH - 7.6) * 2.6);
      const mid = lerpRgb([234, 179, 8], [34, 197, 94], tAcid);
      return lerpRgb(mid, [37, 99, 235], tBase);
    }
  }
}

export function computeTitrationPhAtVolume(
  params: TitrationParams,
  volumeBaseMl: number,
): number {
  const va = Math.max(1e-6, params.acidVolumeMl) / 1000;
  const vb = Math.max(0, volumeBaseMl) / 1000;
  const totalV = va + vb;

  const molesAcid = params.acidMolarity * va;
  const molesBase = params.baseMolarity * vb;
  const diffMoles = molesAcid - molesBase;

  if (Math.abs(diffMoles) < 1e-12) {
    if (params.acidType === "strong-acid") {
      return 7.0;
    }
    const ka = Math.pow(10, -params.pKa);
    const kb = KW / ka;
    const saltConc = molesAcid / totalV;
    const oh = Math.sqrt(kb * saltConc);
    return 14 + Math.log10(Math.max(1e-15, oh));
  }

  if (diffMoles < 0) {
    const excessOh = Math.abs(diffMoles) / totalV;
    return 14 + Math.log10(Math.max(1e-15, excessOh));
  }

  if (params.acidType === "strong-acid") {
    const h = diffMoles / totalV;
    return -Math.log10(Math.max(1e-15, h));
  }

  const ka = Math.pow(10, -params.pKa);
  const conjBase = molesBase;
  const remAcid = diffMoles;
  if (conjBase > 0 && remAcid > 0) {
    return params.pKa + Math.log10(conjBase / remAcid);
  }
  const cAcid = remAcid / totalV;
  const h = Math.sqrt(ka * cAcid);
  return -Math.log10(Math.max(1e-15, h));
}

export function generateTitrationCurve(
  params: TitrationParams,
  maxVolumeMl = 60,
  steps = 120,
): {
  points: TitrationPoint[];
  equivalenceVolumeMl: number;
} {
  const equivalenceVolumeMl =
    (params.acidMolarity * params.acidVolumeMl) / Math.max(1e-9, params.baseMolarity);

  const points: TitrationPoint[] = [];
  for (let i = 0; i <= steps; i++) {
    const volumeBaseMl = (maxVolumeMl * i) / steps;
    const pH = Number(computeTitrationPhAtVolume(params, volumeBaseMl).toFixed(2));
    points.push({
      volumeBaseMl: Number(volumeBaseMl.toFixed(2)),
      pH,
      rgb: getIndicatorRgb(pH, params.indicator),
    });
  }

  return { points, equivalenceVolumeMl };
}
