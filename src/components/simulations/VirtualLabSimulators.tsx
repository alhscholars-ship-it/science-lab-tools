"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  createInitialPendulumState,
  radToDeg,
  simulateProjectile,
  smallAnglePeriodSec,
  stepPendulumRK4,
} from "@/lib/simulations/mechanics";
import { generateTitrationCurve, getIndicatorRgb } from "@/lib/simulations/titration";
import { buildViSweep, solveCircuit } from "@/lib/simulations/circuits";
import type {
  AcidType,
  CircuitParams,
  IndicatorType,
  PendulumParams,
  PendulumState,
  ProjectileParams,
  SimulationKind,
  TitrationParams,
} from "@/lib/simulations/types";

function setupHiDpiCanvas(canvas: HTMLCanvasElement, cssHeight: number): {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
} | null {
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(280, Math.floor(rect.width || 640));
  const height = cssHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}

export function VirtualLabSimulators() {
  const [activeTab, setActiveTab] = useState<SimulationKind>("pendulum");
  const [running, setRunning] = useState(true);

  // Pendulum state
  const [pendulumParams, setPendulumParams] = useState<PendulumParams>({
    lengthM: 1.5,
    gravityMps2: 9.81,
    initialAngleDeg: 22,
    damping: 0.04,
    massKg: 1.5,
  });
  const [pendulumState, setPendulumState] = useState<PendulumState>(() =>
    createInitialPendulumState({
      lengthM: 1.5,
      gravityMps2: 9.81,
      initialAngleDeg: 22,
      damping: 0.04,
      massKg: 1.5,
    }),
  );

  // Projectile state
  const [projectileParams, setProjectileParams] = useState<ProjectileParams>({
    speedMps: 26,
    angleDeg: 42,
    launchHeightM: 2,
    gravityMps2: 9.81,
    dragCoeff: 0.02,
  });
  const [projectileProgress, setProjectileProgress] = useState(1);

  // Titration state
  const [titrationParams, setTitrationParams] = useState<TitrationParams>({
    acidType: "weak-acid",
    acidMolarity: 0.1,
    acidVolumeMl: 25,
    baseMolarity: 0.1,
    pKa: 4.76,
    indicator: "phenolphthalein",
  });
  const [baseAddedMl, setBaseAddedMl] = useState(25);

  // Circuit state
  const [circuitParams, setCircuitParams] = useState<CircuitParams>({
    voltageV: 12,
    topology: "series",
    r1Ohm: 6,
    r2Ohm: 12,
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  

  const projectileData = useMemo(
    () => simulateProjectile(projectileParams, 240),
    [projectileParams],
  );

  const titrationData = useMemo(
    () => generateTitrationCurve(titrationParams, 60, 140),
    [titrationParams],
  );

  const activeTitrationPoint = useMemo(() => {
    let closest = titrationData.points[0];
    let bestDiff = Infinity;
    for (const pt of titrationData.points) {
      const diff = Math.abs(pt.volumeBaseMl - baseAddedMl);
      if (diff < bestDiff) {
        bestDiff = diff;
        closest = pt;
      }
    }
    return closest ?? { volumeBaseMl: baseAddedMl, pH: 7, rgb: getIndicatorRgb(7, titrationParams.indicator) };
  }, [titrationData.points, baseAddedMl, titrationParams]);

  const circuitMetrics = useMemo(() => solveCircuit(circuitParams), [circuitParams]);
  const viSweep = useMemo(
    () =>
      buildViSweep(
        circuitParams.topology,
        circuitParams.r1Ohm,
        circuitParams.r2Ohm,
        Math.max(12, circuitParams.voltageV * 1.5),
        10,
      ),
    [circuitParams.topology, circuitParams.r1Ohm, circuitParams.r2Ohm, circuitParams.voltageV],
  );

  // Animation loop for Pendulum & Projectile
  useEffect(() => {
    if (!running || (activeTab !== "pendulum" && activeTab !== "projectile")) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.04);
      lastTime = now;

      if (activeTab === "pendulum") {
        setPendulumState((prev) => stepPendulumRK4(pendulumParams, prev, dt));
      } else {
        setProjectileProgress((prev) => (prev >= 1 ? 0.05 : Math.min(1, prev + dt * 0.45)));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [running, activeTab, pendulumParams]);

  // Canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const setup = setupHiDpiCanvas(canvas, 340);
    if (!setup) return;

    const { ctx, width, height } = setup;
    ctx.clearRect(0, 0, width, height);

    // Subtle lab grid
    ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= width; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    if (activeTab === "pendulum") {
      const pivotX = width * 0.5;
      const pivotY = 44;
      const maxArm = Math.min(height - 110, width * 0.42);
      const armPx = Math.max(55, Math.min(maxArm, pendulumParams.lengthM * 85));

      const angle = pendulumState.angleRad;
      const bobX = pivotX + armPx * Math.sin(angle);
      const bobY = pivotY + armPx * Math.cos(angle);

      // Pivot mount
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(pivotX - 36, pivotY - 8, 72, 10);

      // Rod
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(bobX, bobY);
      ctx.stroke();

      // Bob
      const radius = Math.max(12, Math.min(26, 10 + pendulumParams.massKg * 3));
      ctx.fillStyle = "#0284c7";
      ctx.beginPath();
      ctx.arc(bobX, bobY, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#0f172a";
      ctx.font = "12px sans-serif";
      ctx.fillText(
        `θ = ${radToDeg(angle).toFixed(1)}° | t = ${pendulumState.timeS.toFixed(2)}s`,
        16,
        height - 16,
      );
      return;
    }

    if (activeTab === "projectile") {
      const groundY = height - 42;
      const padX = 48;
      const maxX = Math.max(10, projectileData.rangeM * 1.15);
      const maxY = Math.max(6, projectileData.maxHeightM * 1.25);

      const toCanvasX = (xm: number) => padX + (xm / maxX) * (width - padX * 2);
      const toCanvasY = (ym: number) => groundY - (ym / maxY) * (groundY - 36);

      // Ground
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(width, groundY);
      ctx.stroke();

      // Trajectory
      const visibleCount = Math.max(1, Math.floor(projectileData.samples.length * projectileProgress));
      ctx.strokeStyle = "#ea580c";
      ctx.lineWidth = 3;
      ctx.beginPath();
      projectileData.samples.slice(0, visibleCount).forEach((pt, idx) => {
        const cx = toCanvasX(pt.x);
        const cy = toCanvasY(pt.y);
        if (idx === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      });
      ctx.stroke();

      const currentPt = projectileData.samples[visibleCount - 1];
      if (currentPt) {
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.arc(toCanvasX(currentPt.x), toCanvasY(currentPt.y), 7, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#0f172a";
      ctx.font = "12px sans-serif";
      ctx.fillText(
        `Range: ${projectileData.rangeM.toFixed(2)} m | Max H: ${projectileData.maxHeightM.toFixed(2)} m | Flight: ${projectileData.flightTimeS.toFixed(2)} s`,
        16,
        height - 14,
      );
      return;
    }

    if (activeTab === "titration") {
      // Left: Flask with indicator color; Right: pH curve
      const flaskCenterX = 95;
      const flaskBottomY = height - 48;
      const [r, g, b] = activeTitrationPoint.rgb;

      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(flaskCenterX - 36, 56, 72, flaskBottomY - 56);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.88)`;
      ctx.fillRect(flaskCenterX - 34, 130, 68, flaskBottomY - 132);

      ctx.fillStyle = "#0f172a";
      ctx.font = "12px sans-serif";
      ctx.fillText(`pH ${activeTitrationPoint.pH.toFixed(2)}`, flaskCenterX - 24, 38);

      const plotLeft = 175;
      const plotRight = width - 24;
      const plotTop = 32;
      const plotBottom = height - 44;

      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(plotLeft, plotTop);
      ctx.lineTo(plotLeft, plotBottom);
      ctx.lineTo(plotRight, plotBottom);
      ctx.stroke();

      const mapX = (vol: number) => plotLeft + (vol / 60) * (plotRight - plotLeft);
      const mapY = (ph: number) => plotBottom - (Math.max(0, Math.min(14, ph)) / 14) * (plotBottom - plotTop);

      ctx.strokeStyle = "#2563eb";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      titrationData.points.forEach((pt, idx) => {
        const px = mapX(pt.volumeBaseMl);
        const py = mapY(pt.pH);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Current volume marker
      const markerX = mapX(baseAddedMl);
      const markerY = mapY(activeTitrationPoint.pH);
      ctx.fillStyle = "#dc2626";
      ctx.beginPath();
      ctx.arc(markerX, markerY, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#0f172a";
      ctx.fillText(
        `Eq. Vol: ${titrationData.equivalenceVolumeMl.toFixed(1)} mL | Added: ${baseAddedMl.toFixed(1)} mL`,
        plotLeft,
        height - 14,
      );
      return;
    }

    // Ohm's law V-I sweep chart
    const padL = 56;
    const padR = 24;
    const padT = 32;
    const padB = 46;
    const maxV = Math.max(12, circuitParams.voltageV * 1.5);
    const maxI = Math.max(0.5, ...viSweep.map((row) => row.currentA));

    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, height - padB);
    ctx.lineTo(width - padR, height - padB);
    ctx.stroke();

    const toX = (v: number) => padL + (v / maxV) * (width - padL - padR);
    const toY = (i: number) => height - padB - (i / maxI) * (height - padT - padB);

    ctx.strokeStyle = "#059669";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    viSweep.forEach((pt, idx) => {
      const px = toX(pt.voltageV);
      const py = toY(pt.currentA);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    const activePt = solveCircuit(circuitParams);
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(toX(circuitParams.voltageV), toY(activePt.totalCurrentA), 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "12px sans-serif";
    ctx.fillText(
      `R_eq: ${circuitMetrics.equivalentResistanceOhm.toFixed(2)} Ω | I: ${circuitMetrics.totalCurrentA.toFixed(3)} A | P: ${circuitMetrics.totalPowerW.toFixed(2)} W`,
      padL,
      height - 14,
    );
  }, [
    activeTab,
    pendulumParams,
    pendulumState,
    projectileData,
    projectileProgress,
    titrationData,
    activeTitrationPoint,
    baseAddedMl,
    circuitParams,
    circuitMetrics,
    viSweep,
  ]);

  const resetPendulum = () => {
    setPendulumState(createInitialPendulumState(pendulumParams));
  };

  return (
    <section
      aria-label="Interactive Virtual Lab Simulators"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div role="tablist" aria-label="Simulation modules" className="flex flex-wrap gap-2">
          {(
            [
              ["pendulum", "Pendulum (RK4)"],
              ["projectile", "Projectile Motion"],
              ["titration", "Acid-Base Titration"],
              ["ohms-law", "Ohm's Law Circuit"],
            ] as Array<[SimulationKind, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => setActiveTab(id)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                activeTab === id
                  ? "bg-sky-700 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {(activeTab === "pendulum" || activeTab === "projectile") && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              {running ? "Pause" : "Resume"}
            </button>
            {activeTab === "pendulum" && (
              <button
                type="button"
                onClick={resetPendulum}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                Reset
              </button>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <canvas
            ref={canvasRef}
            className="h-[340px] w-full rounded-lg border border-slate-200 bg-slate-50"
          />
        </div>

        <div className="space-y-4 rounded-lg bg-slate-50 p-4 text-sm">
          {activeTab === "pendulum" && (
            <>
              <label className="block">
                <span className="font-medium text-slate-700">Length L: {pendulumParams.lengthM.toFixed(2)} m</span>
                <input
                  type="range"
                  min={0.4}
                  max={3.0}
                  step={0.05}
                  value={pendulumParams.lengthM}
                  onChange={(e) => {
                    const lengthM = Number(e.target.value);
                    const next = { ...pendulumParams, lengthM };
                    setPendulumParams(next);
                    setPendulumState(createInitialPendulumState(next));
                  }}
                  className="mt-1 w-full"
                />
              </label>
              <label className="block">
                <span className="font-medium text-slate-700">Initial Angle θ₀: {pendulumParams.initialAngleDeg}°</span>
                <input
                  type="range"
                  min={5}
                  max={75}
                  step={1}
                  value={pendulumParams.initialAngleDeg}
                  onChange={(e) => {
                    const initialAngleDeg = Number(e.target.value);
                    const next = { ...pendulumParams, initialAngleDeg };
                    setPendulumParams(next);
                    setPendulumState(createInitialPendulumState(next));
                  }}
                  className="mt-1 w-full"
                />
              </label>
              <label className="block">
                <span className="font-medium text-slate-700">Damping b: {pendulumParams.damping.toFixed(2)} s⁻¹</span>
                <input
                  type="range"
                  min={0}
                  max={0.8}
                  step={0.02}
                  value={pendulumParams.damping}
                  onChange={(e) =>
                    setPendulumParams((p) => ({ ...p, damping: Number(e.target.value) }))
                  }
                  className="mt-1 w-full"
                />
              </label>
              <div className="rounded border border-slate-200 bg-white p-3 text-xs text-slate-700">
                <div>Small-angle T₀: {smallAnglePeriodSec(pendulumParams.lengthM, pendulumParams.gravityMps2).toFixed(2)} s</div>
                <div>Total Energy: {pendulumState.totalEnergyJ.toFixed(3)} J</div>
              </div>
            </>
          )}

          {activeTab === "projectile" && (
            <>
              <label className="block">
                <span className="font-medium text-slate-700">Launch Speed v₀: {projectileParams.speedMps} m/s</span>
                <input
                  type="range"
                  min={5}
                  max={60}
                  step={1}
                  value={projectileParams.speedMps}
                  onChange={(e) =>
                    setProjectileParams((p) => ({ ...p, speedMps: Number(e.target.value) }))
                  }
                  className="mt-1 w-full"
                />
              </label>
              <label className="block">
                <span className="font-medium text-slate-700">Angle α: {projectileParams.angleDeg}°</span>
                <input
                  type="range"
                  min={5}
                  max={85}
                  step={1}
                  value={projectileParams.angleDeg}
                  onChange={(e) =>
                    setProjectileParams((p) => ({ ...p, angleDeg: Number(e.target.value) }))
                  }
                  className="mt-1 w-full"
                />
              </label>
              <label className="block">
                <span className="font-medium text-slate-700">Linear Drag k/m: {projectileParams.dragCoeff.toFixed(2)} s⁻¹</span>
                <input
                  type="range"
                  min={0}
                  max={0.25}
                  step={0.01}
                  value={projectileParams.dragCoeff}
                  onChange={(e) =>
                    setProjectileParams((p) => ({ ...p, dragCoeff: Number(e.target.value) }))
                  }
                  className="mt-1 w-full"
                />
              </label>
            </>
          )}

          {activeTab === "titration" && (
            <>
              <label className="block">
                <span className="font-medium text-slate-700">Analyte Type</span>
                <select
                  value={titrationParams.acidType}
                  onChange={(e) =>
                    setTitrationParams((p) => ({ ...p, acidType: e.target.value as AcidType }))
                  }
                  className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1.5"
                >
                  <option value="weak-acid">Weak Acid (CH₃COOH, pKa 4.76)</option>
                  <option value="strong-acid">Strong Acid (HCl)</option>
                </select>
              </label>
              <label className="block">
                <span className="font-medium text-slate-700">Indicator</span>
                <select
                  value={titrationParams.indicator}
                  onChange={(e) =>
                    setTitrationParams((p) => ({
                      ...p,
                      indicator: e.target.value as IndicatorType,
                    }))
                  }
                  className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1.5"
                >
                  <option value="phenolphthalein">Phenolphthalein</option>
                  <option value="methyl-orange">Methyl Orange</option>
                  <option value="bromothymol-blue">Bromothymol Blue</option>
                </select>
              </label>
              <label className="block">
                <span className="font-medium text-slate-700">NaOH Added: {baseAddedMl.toFixed(1)} mL</span>
                <input
                  type="range"
                  min={0}
                  max={60}
                  step={0.5}
                  value={baseAddedMl}
                  onChange={(e) => setBaseAddedMl(Number(e.target.value))}
                  className="mt-1 w-full"
                />
              </label>
            </>
          )}

          {activeTab === "ohms-law" && (
            <>
              <label className="block">
                <span className="font-medium text-slate-700">Topology</span>
                <select
                  value={circuitParams.topology}
                  onChange={(e) =>
                    setCircuitParams((p) => ({
                      ...p,
                      topology: e.target.value as CircuitParams["topology"],
                    }))
                  }
                  className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1.5"
                >
                  <option value="single">Single Resistor (R₁)</option>
                  <option value="series">Series (R₁ + R₂)</option>
                  <option value="parallel">Parallel (R₁ ∥ R₂)</option>
                </select>
              </label>
              <label className="block">
                <span className="font-medium text-slate-700">Source Voltage V: {circuitParams.voltageV} V</span>
                <input
                  type="range"
                  min={1}
                  max={24}
                  step={0.5}
                  value={circuitParams.voltageV}
                  onChange={(e) =>
                    setCircuitParams((p) => ({ ...p, voltageV: Number(e.target.value) }))
                  }
                  className="mt-1 w-full"
                />
              </label>
              <label className="block">
                <span className="font-medium text-slate-700">R₁: {circuitParams.r1Ohm} Ω</span>
                <input
                  type="range"
                  min={1}
                  max={50}
                  step={1}
                  value={circuitParams.r1Ohm}
                  onChange={(e) =>
                    setCircuitParams((p) => ({ ...p, r1Ohm: Number(e.target.value) }))
                  }
                  className="mt-1 w-full"
                />
              </label>
              <label className="block">
                <span className="font-medium text-slate-700">R₂: {circuitParams.r2Ohm} Ω</span>
                <input
                  type="range"
                  min={1}
                  max={50}
                  step={1}
                  value={circuitParams.r2Ohm}
                  onChange={(e) =>
                    setCircuitParams((p) => ({ ...p, r2Ohm: Number(e.target.value) }))
                  }
                  className="mt-1 w-full"
                />
              </label>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
