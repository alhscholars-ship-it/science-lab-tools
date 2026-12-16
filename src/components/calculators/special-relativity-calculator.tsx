"use client";

import { useState, type FormEvent } from "react";

export function SpecialRelativityCalculator() {
  const [valA, setValA] = useState("0.6");
  const [valB, setValB] = useState("10");
  const [valC, setValC] = useState("100");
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
      if (a < 0 || a >= 1) return { err: "Speed ratio β = v/c must be between 0 and < 1." };
      const gamma = 1 / Math.sqrt(1 - a * a);
      return `Lorentz Factor γ = ${gamma.toFixed(5)} | Dilated Time t = ${(gamma * b).toPrecision(6)} s | Contracted Length L = ${(c / gamma).toPrecision(6)} m`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Special Relativity Calculator">
      <p className="calculator-formula">Formula: <strong>γ = 1 / √(1 − β²), t = γ·t0, L = L0 / γ</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Velocity Ratio β = v/c (0 to &lt; 1)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Proper Time t0 (s, &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Proper Length L0 (m)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Special Relativity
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
