"use client";

import { useState, type FormEvent } from "react";

export function BiotSavartCalculator() {
  const [valA, setValA] = useState("10");
  const [valB, setValB] = useState("0.1");
  const [valC, setValC] = useState("1");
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
      const mu0 = 4 * Math.PI * 1e-7;
      const isLoop = Math.round(c) === 2;
      const field = isLoop ? (mu0 * a) / (2 * b) : (mu0 * a) / (2 * Math.PI * b);
      return `Magnetic Field B = ${field.toPrecision(6)} T (${(field * 1e6).toPrecision(6)} µT) [${isLoop ? "Circular Loop" : "Straight Wire"}]`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Biot-Savart Magnetic Field Calculator">
      <p className="calculator-formula">Formula: <strong>B = μ0 · I / (2πr) [wire] or μ0·N·I / (2R) [loop]</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Current I (A) [or N·I for loop]</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Distance r or Radius R (m, &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Geometry: 1 = Straight Wire, 2 = Circular Loop</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Biot-Savart Magnetic Field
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
