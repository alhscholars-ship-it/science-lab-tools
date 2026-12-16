"use client";

import { useState, type FormEvent } from "react";

export function CarnotEfficiencyCalculator() {
  const [valA, setValA] = useState("300");
  const [valB, setValB] = useState("600");
  const [valC, setValC] = useState("1000");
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
      if (a >= b) return { err: "Tc must be less than Th for a positive-efficiency heat engine." };
      const eta = 1 - a / b;
      const wNet = eta * c;
      const qCold = c - wNet;
      return `Carnot Efficiency η = ${(eta * 100).toFixed(2)}% (${eta.toFixed(4)}) | Max Work W = ${wNet.toPrecision(6)} J | Qc = ${qCold.toPrecision(6)} J`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Carnot Efficiency Calculator">
      <p className="calculator-formula">Formula: <strong>η = 1 − (Tc / Th)</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Cold Reservoir Temperature Tc (K)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Hot Reservoir Temperature Th (K, &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Heat Input Qh (J, optional)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Carnot Efficiency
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
