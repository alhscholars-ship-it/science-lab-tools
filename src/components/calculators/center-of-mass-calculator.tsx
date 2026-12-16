"use client";

import { useState, type FormEvent } from "react";

export function CenterOfMassCalculator() {
  const [valA, setValA] = useState("3");
  const [valB, setValB] = useState("7");
  const [valC, setValC] = useState("10");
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
      const totalM = a + b;
      const xCm = (b * c) / totalM;
      return `Center of Mass x_cm = ${xCm.toPrecision(6)} m (from m1 at x1 = 0) | Total Mass = ${totalM.toPrecision(6)} kg`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Center of Mass (2 Masses) Calculator">
      <p className="calculator-formula">Formula: <strong>xcm = (m1·x1 + m2·x2) / (m1 + m2)</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Mass m1 (kg) & x1=0 reference</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Mass m2 (kg, &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Position x2 of Mass m2 (m)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Center of Mass (2 Masses)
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
