import type { CircuitMetrics, CircuitParams } from "./types";

export function solveCircuit(params: CircuitParams): CircuitMetrics {
  const r1 = Math.max(0.01, params.r1Ohm);
  const r2 = Math.max(0.01, params.r2Ohm);
  const v = params.voltageV;

  if (params.topology === "single") {
    const i = v / r1;
    return {
      equivalentResistanceOhm: r1,
      totalCurrentA: i,
      totalPowerW: v * i,
      v1: v,
      i1: i,
      v2: 0,
      i2: 0,
    };
  }

  if (params.topology === "series") {
    const req = r1 + r2;
    const i = v / req;
    return {
      equivalentResistanceOhm: req,
      totalCurrentA: i,
      totalPowerW: v * i,
      v1: i * r1,
      i1: i,
      v2: i * r2,
      i2: i,
    };
  }

  const req = (r1 * r2) / (r1 + r2);
  const iTotal = v / req;
  const i1 = v / r1;
  const i2 = v / r2;
  return {
    equivalentResistanceOhm: req,
    totalCurrentA: iTotal,
    totalPowerW: v * iTotal,
    v1: v,
    i1,
    v2: v,
    i2,
  };
}

export function buildViSweep(
  topology: CircuitParams["topology"],
  r1Ohm: number,
  r2Ohm: number,
  maxVoltageV = 24,
  steps = 12,
): Array<{ voltageV: number; currentA: number; powerW: number }> {
  const rows: Array<{ voltageV: number; currentA: number; powerW: number }> = [];
  for (let i = 0; i <= steps; i++) {
    const voltageV = (maxVoltageV * i) / steps;
    const metrics = solveCircuit({ voltageV, topology, r1Ohm, r2Ohm });
    rows.push({
      voltageV: Number(voltageV.toFixed(2)),
      currentA: Number(metrics.totalCurrentA.toFixed(4)),
      powerW: Number(metrics.totalPowerW.toFixed(3)),
    });
  }
  return rows;
}
