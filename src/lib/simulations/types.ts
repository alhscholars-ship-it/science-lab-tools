export type SimulationKind = "pendulum" | "projectile" | "titration" | "ohms-law";

export interface CanvasPoint {
  x: number;
  y: number;
}

export interface PendulumParams {
  lengthM: number;
  gravityMps2: number;
  initialAngleDeg: number;
  damping: number;
  massKg: number;
}

export interface PendulumState {
  timeS: number;
  angleRad: number;
  angularVelocityRadPs: number;
  potentialEnergyJ: number;
  kineticEnergyJ: number;
  totalEnergyJ: number;
}

export interface ProjectileParams {
  speedMps: number;
  angleDeg: number;
  launchHeightM: number;
  gravityMps2: number;
  dragCoeff: number;
}

export interface ProjectileSample {
  t: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export type AcidType = "strong-acid" | "weak-acid";
export type IndicatorType = "phenolphthalein" | "methyl-orange" | "bromothymol-blue";

export interface TitrationParams {
  acidType: AcidType;
  acidMolarity: number;
  acidVolumeMl: number;
  baseMolarity: number;
  pKa: number;
  indicator: IndicatorType;
}

export interface TitrationPoint {
  volumeBaseMl: number;
  pH: number;
  rgb: [number, number, number];
}

export interface CircuitParams {
  voltageV: number;
  topology: "single" | "series" | "parallel";
  r1Ohm: number;
  r2Ohm: number;
}

export interface CircuitMetrics {
  equivalentResistanceOhm: number;
  totalCurrentA: number;
  totalPowerW: number;
  v1: number;
  i1: number;
  v2: number;
  i2: number;
}
