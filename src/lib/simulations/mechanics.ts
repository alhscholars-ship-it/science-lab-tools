import type {
  PendulumParams,
  PendulumState,
  ProjectileParams,
  ProjectileSample,
} from "./types";

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

export function validatePendulumParams(params: PendulumParams): string | null {
  if (!Number.isFinite(params.lengthM) || params.lengthM <= 0) return "Length must be positive.";
  if (!Number.isFinite(params.gravityMps2) || params.gravityMps2 <= 0) return "Gravity must be positive.";
  if (!Number.isFinite(params.massKg) || params.massKg <= 0) return "Mass must be positive.";
  if (!Number.isFinite(params.damping) || params.damping < 0) return "Damping cannot be negative.";
  if (!Number.isFinite(params.initialAngleDeg)) return "Angle must be finite.";
  return null;
}

export function computePendulumEnergies(
  params: PendulumParams,
  angleRad: number,
  angularVelocityRadPs: number,
): Pick<PendulumState, "potentialEnergyJ" | "kineticEnergyJ" | "totalEnergyJ"> {
  const potentialEnergyJ =
    params.massKg * params.gravityMps2 * params.lengthM * (1 - Math.cos(angleRad));
  const v = params.lengthM * angularVelocityRadPs;
  const kineticEnergyJ = 0.5 * params.massKg * v * v;
  return {
    potentialEnergyJ,
    kineticEnergyJ,
    totalEnergyJ: potentialEnergyJ + kineticEnergyJ,
  };
}

export function stepPendulumRK4(
  params: PendulumParams,
  state: PendulumState,
  dtSec: number,
): PendulumState {
  const error = validatePendulumParams(params);
  if (error) {
    throw new Error(error);
  }
  const h = Math.max(0, Math.min(dtSec, 0.05));
  const gOverL = params.gravityMps2 / params.lengthM;
  const b = params.damping;

  const accel = (theta: number, omega: number) => -gOverL * Math.sin(theta) - b * omega;

  const th0 = state.angleRad;
  const w0 = state.angularVelocityRadPs;

  const k1Th = w0;
  const k1W = accel(th0, w0);

  const k2Th = w0 + 0.5 * h * k1W;
  const k2W = accel(th0 + 0.5 * h * k1Th, w0 + 0.5 * h * k1W);

  const k3Th = w0 + 0.5 * h * k2W;
  const k3W = accel(th0 + 0.5 * h * k2Th, w0 + 0.5 * h * k2W);

  const k4Th = w0 + h * k3W;
  const k4W = accel(th0 + h * k3Th, w0 + h * k3W);

  const nextAngle = th0 + (h / 6) * (k1Th + 2 * k2Th + 2 * k3Th + k4Th);
  const nextOmega = w0 + (h / 6) * (k1W + 2 * k2W + 2 * k3W + k4W);

  return {
    timeS: state.timeS + h,
    angleRad: nextAngle,
    angularVelocityRadPs: nextOmega,
    ...computePendulumEnergies(params, nextAngle, nextOmega),
  };
}

export function createInitialPendulumState(params: PendulumParams): PendulumState {
  const angleRad = params.initialAngleDeg * DEG_TO_RAD;
  return {
    timeS: 0,
    angleRad,
    angularVelocityRadPs: 0,
    ...computePendulumEnergies(params, angleRad, 0),
  };
}

export function smallAnglePeriodSec(lengthM: number, gravityMps2: number): number {
  return 2 * Math.PI * Math.sqrt(lengthM / gravityMps2);
}

export function simulateProjectile(
  params: ProjectileParams,
  maxPoints = 300,
): {
  samples: ProjectileSample[];
  rangeM: number;
  maxHeightM: number;
  flightTimeS: number;
} {
  if (params.gravityMps2 <= 0 || params.speedMps < 0 || params.launchHeightM < 0) {
    throw new Error("Invalid projectile parameters.");
  }

  const theta = params.angleDeg * DEG_TO_RAD;
  let x = 0;
  let y = params.launchHeightM;
  let vx = params.speedMps * Math.cos(theta);
  let vy = params.speedMps * Math.sin(theta);
  let t = 0;

  const samples: ProjectileSample[] = [{ t, x, y, vx, vy }];
  let maxHeightM = y;

  if (params.dragCoeff === 0) {
    const g = params.gravityMps2;
    const disc = vy * vy + 2 * g * params.launchHeightM;
    const flightTimeS = (vy + Math.sqrt(Math.max(0, disc))) / g;
    const apexT = Math.max(0, vy / g);
    maxHeightM = apexT > 0 ? y + vy * apexT - 0.5 * g * apexT * apexT : y;
    const rangeM = vx * flightTimeS;

    for (let i = 1; i <= maxPoints; i++) {
      const ti = (flightTimeS * i) / maxPoints;
      const xi = vx * ti;
      const yi = Math.max(0, params.launchHeightM + vy * ti - 0.5 * g * ti * ti);
      const vyi = vy - g * ti;
      samples.push({ t: ti, x: xi, y: yi, vx, vy: vyi });
    }
    return { samples, rangeM, maxHeightM, flightTimeS };
  }

  const dt = 0.01;
  const maxSteps = 20000;
  const k = Math.max(0, params.dragCoeff);

  for (let step = 0; step < maxSteps && y >= 0; step++) {
    const prevX = x;
    const prevY = y;
    const prevT = t;

    const ax = -k * vx;
    const ay = -params.gravityMps2 - k * vy;

    vx += ax * dt;
    vy += ay * dt;
    x += vx * dt;
    y += vy * dt;
    t += dt;

    if (y > maxHeightM) maxHeightM = y;

    if (y < 0 && step > 0) {
      const frac = prevY / (prevY - y + 1e-12);
      const tHit = prevT + frac * dt;
      const xHit = prevX + frac * (x - prevX);
      samples.push({ t: tHit, x: xHit, y: 0, vx, vy });
      return { samples, rangeM: xHit, maxHeightM, flightTimeS: tHit };
    }

    if (samples.length < maxPoints) {
      samples.push({ t, x, y, vx, vy });
    }
  }

  return { samples, rangeM: x, maxHeightM, flightTimeS: t };
}

export function radToDeg(rad: number): number {
  return rad * RAD_TO_DEG;
}
