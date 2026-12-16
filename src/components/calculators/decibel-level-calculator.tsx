"use client";

import { useState, type FormEvent } from "react";

export function DecibelLevelCalculator() {
  const [valA, setValA] = useState("0.001");
  const [valB, setValB] = useState("1e-12");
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
      const db = 10 * Math.log10(a / b);
      const iAtR = a / (Math.max(1e-9, c) ** 2);
      return `Sound / Signal Level = ${db.toFixed(2)} dB | Intensity at ${c} m = ${iAtR.toPrecision(6)}`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Decibel Sound / Power Level Calculator">
      <p className="calculator-formula">Formula: <strong>LdB = 10 · log10(I / I0)</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Measured Intensity / Power I</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Reference I0 (&gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Distance r for Inverse-Square (m)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Decibel Sound / Power Level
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
