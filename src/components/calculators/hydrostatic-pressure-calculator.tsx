"use client";

import { useState, type FormEvent } from "react";

export function HydrostaticPressureCalculator() {
  const [valA, setValA] = useState("1000");
  const [valB, setValB] = useState("10");
  const [valC, setValC] = useState("101325");
  const [output, setOutput] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const a = Number(valA);
    const b = Number(valB);
    const c = Number(valC);
    if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c)) {
      setError("Please enter valid numeric values.");
      setOutput(null);
      return;
    }
    if (b === 0) {
      setError("Second parameter cannot be zero.");
      setOutput(null);
      return;
    }
    const runner = (a: number, b: number, c: number) => {
      if (b < 0) return { err: "Depth h cannot be negative." };
      const g = 9.81;
      const gauge = a * g * b;
      const absP = c + gauge;
      return `Gauge Pressure = ${gauge.toPrecision(6)} Pa | Absolute Pressure = ${absP.toPrecision(6)} Pa (${(absP / 1000).toFixed(2)} kPa)`;
    };
    const res = runner(a, b, c) as string | { err?: string };
    if (typeof res === "object" && res !== null && "err" in res && res.err) {
      setError(String(res.err));
      setOutput(null);
      return;
    }
    setError(null);
    setOutput(String(res));
  }

  return (
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Hydrostatic Pressure Calculator">
      <p className="calculator-formula">Formula: <strong>P = P0 + ρ · g · h</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Fluid Density ρ (kg/m³)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Depth h (m, ≥ 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Surface Pressure P0 (Pa)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Hydrostatic Pressure
      </button>
      {error ? <p role="alert" className="calculator-error">{error}</p> : null}
      {output ? (
        <div className="calculator-result" role="status">
          <p>{output}</p>
        </div>
      ) : null}
    </form>
  );
}
