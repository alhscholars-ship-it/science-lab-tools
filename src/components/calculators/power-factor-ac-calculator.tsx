"use client";

import { useState, type FormEvent } from "react";

export function PowerFactorAcCalculator() {
  const [valA, setValA] = useState("500");
  const [valB, setValB] = useState("25");
  const [valC, setValC] = useState("230");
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
      const rad = (b * Math.PI) / 180;
      const pf = Math.cos(rad);
      const realP = a * pf;
      const reactQ = a * Math.sin(rad);
      const iRms = c > 0 ? a / c : 0;
      return `Power Factor PF = ${pf.toFixed(4)} | Real Power P = ${realP.toPrecision(6)} W | Reactive Q = ${reactQ.toPrecision(6)} VAR${iRms > 0 ? ` | I_rms = ${iRms.toPrecision(4)} A` : ""}`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="AC Power Factor Calculator">
      <p className="calculator-formula">Formula: <strong>PF = cos(φ), S = V·I, P = S·cos(φ), Q = S·sin(φ)</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Apparent Power S (VA)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Phase Angle φ (degrees)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>RMS Voltage V (V, optional)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate AC Power Factor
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
