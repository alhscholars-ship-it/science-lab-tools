"use client";

import { useState, type FormEvent } from "react";

export function PoiseuilleFlowCalculator() {
  const [valA, setValA] = useState("200");
  const [valB, setValB] = useState("0.002");
  const [valC, setValC] = useState("0.01");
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
    if (b <= 0) {
      setError("Second parameter must be greater than zero.");
      setOutput(null);
      return;
    }
    const runner = (a: number, b: number, c: number) => {
      const q = (Math.PI * Math.pow(c, 4) * a) / (8 * b);
      return `Volumetric Flow Rate Q = ${q.toPrecision(6)} m³/s (${(q * 1e6).toPrecision(6)} mL/s)`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Poiseuille Laminar Flow Calculator">
      <p className="calculator-formula">Formula: <strong>Q = (π · R⁴ · ΔP) / (8 · μ · L)</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Pressure Drop ΔP (Pa)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Viscosity × Length μ·L (Pa·s·m, &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Pipe Radius R (m)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Poiseuille Laminar Flow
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
