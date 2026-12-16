"use client";

import { useState, type FormEvent } from "react";

export function BernoulliFlowCalculator() {
  const [valA, setValA] = useState("1000");
  const [valB, setValB] = useState("5");
  const [valC, setValC] = useState("9.81");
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
      const v = Math.sqrt(Math.max(0, 2 * c * b));
      const qDyn = 0.5 * a * v * v;
      return `Torricelli / Flow Speed v = ${v.toPrecision(6)} m/s | Dynamic Pressure = ${qDyn.toPrecision(6)} Pa`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Bernoulli & Torricelli Flow Calculator">
      <p className="calculator-formula">Formula: <strong>v = √(2gh), P_dyn = ½ρv²</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Fluid Density ρ (kg/m³)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Height / Depth h (m, &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Gravity g (m/s²)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Bernoulli & Torricelli Flow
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
