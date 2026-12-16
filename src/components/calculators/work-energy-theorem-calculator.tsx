"use client";

import { useState, type FormEvent } from "react";

export function WorkEnergyTheoremCalculator() {
  const [valA, setValA] = useState("4");
  const [valB, setValB] = useState("2");
  const [valC, setValC] = useState("8");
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
      if (b < 0 || c < 0) return { err: "Speeds must be non-negative." };
      const kInit = 0.5 * a * b * b;
      const kFinal = 0.5 * a * c * c;
      const wNet = kFinal - kInit;
      return `Net Work Wnet = ${wNet.toPrecision(6)} J | Initial KE = ${kInit.toPrecision(5)} J | Final KE = ${kFinal.toPrecision(5)} J`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Work-Energy Theorem Calculator">
      <p className="calculator-formula">Formula: <strong>Wnet = ΔK = ½·m·(v² − u²)</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Mass m (kg)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Initial Speed u (m/s, ≥ 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Final Speed v (m/s)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Work-Energy Theorem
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
