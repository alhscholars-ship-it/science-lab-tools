"use client";

import { useState, type FormEvent } from "react";

export function FaradaysLawCalculator() {
  const [valA, setValA] = useState("0.05");
  const [valB, setValB] = useState("0.25");
  const [valC, setValC] = useState("0.1");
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
    const runner = (a: number, b: number) => {
      const emf = Math.abs(a) / b;
      return `Induced EMF |ε| = ${emf.toPrecision(6)} V | Rate |dΦ/dt| = ${(Math.abs(a) / b).toPrecision(6)} Wb/s`;
    };
    const res = runner(a, b) as string | { err?: string };
    if (typeof res === "object" && res !== null && "err" in res && res.err) {
      setError(String(res.err));
      setOutput(null);
      return;
    }
    setError(null);
    setOutput(String(res));
  }

  return (
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Faraday's Law & Induced EMF Calculator">
      <p className="calculator-formula">Formula: <strong>|ε| = N · |ΔΦ / Δt|, Φ = B·A·cos(θ)</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Turns N × Flux Change |ΔΦ| (Wb)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Time Interval Δt (s, &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Inductance L for Back-EMF check (H)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Faraday&apos;s Law &amp; Induced EMF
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
