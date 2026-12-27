import { describe, expect, it } from "vitest";
import {
  createInitialPendulumState,
  simulateProjectile,
  smallAnglePeriodSec,
  stepPendulumRK4,
} from "../mechanics";
import { computeTitrationPhAtVolume, generateTitrationCurve } from "../titration";
import { buildViSweep, solveCircuit } from "../circuits";

describe("Physics & Chemistry Virtual Lab Engines", () => {
  it("conserves pendulum mechanical energy when damping is zero", () => {
    const params = {
      lengthM: 1.5,
      gravityMps2: 9.81,
      initialAngleDeg: 18,
      damping: 0,
      massKg: 2,
    };
    let state = createInitialPendulumState(params);
    const e0 = state.totalEnergyJ;

    for (let i = 0; i < 200; i++) {
      state = stepPendulumRK4(params, state, 0.01);
    }

    expect(Math.abs(state.totalEnergyJ - e0) / e0).toBeLessThan(0.01);
    const tSmall = smallAnglePeriodSec(params.lengthM, params.gravityMps2);
    expect(tSmall).toBeGreaterThan(2.4);
    expect(tSmall).toBeLessThan(2.5);
  });

  it("matches analytical projectile range on flat ground without drag", () => {
    const res = simulateProjectile({
      speedMps: 20,
      angleDeg: 45,
      launchHeightM: 0,
      gravityMps2: 9.81,
      dragCoeff: 0,
    });
    const expectedRange = (400 * Math.sin((90 * Math.PI) / 180)) / 9.81;
    expect(res.rangeM).toBeCloseTo(expectedRange, 1);
    expect(res.maxHeightM).toBeGreaterThan(10);
  });

  it("computes titration equivalence volume and pH 7 for strong acid/base", () => {
    const params = {
      acidType: "strong-acid" as const,
      acidMolarity: 0.1,
      acidVolumeMl: 25,
      baseMolarity: 0.1,
      pKa: 4.76,
      indicator: "phenolphthalein" as const,
    };
    const curve = generateTitrationCurve(params, 60, 120);
    expect(curve.equivalenceVolumeMl).toBeCloseTo(25, 4);
    expect(computeTitrationPhAtVolume(params, 25)).toBeCloseTo(7, 2);
  });

  it("solves Ohm's law series and parallel networks accurately", () => {
    const series = solveCircuit({ voltageV: 12, topology: "series", r1Ohm: 4, r2Ohm: 6 });
    expect(series.equivalentResistanceOhm).toBe(10);
    expect(series.totalCurrentA).toBeCloseTo(1.2, 4);

    const parallel = solveCircuit({ voltageV: 12, topology: "parallel", r1Ohm: 6, r2Ohm: 6 });
    expect(parallel.equivalentResistanceOhm).toBeCloseTo(3, 4);
    expect(parallel.totalCurrentA).toBeCloseTo(4, 4);

    const sweep = buildViSweep("single", 4, 4, 12, 4);
    expect(sweep).toHaveLength(5);
    expect(sweep[4]?.currentA).toBeCloseTo(3, 3);
  });
});
