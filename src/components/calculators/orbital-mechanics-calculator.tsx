"use client";

import { useState, type FormEvent } from "react";

export function OrbitalMechanicsCalculator() {
  const [valA, setValA] = useState("3.986e14");
  const [valB, setValB] = useState("6.771e6");
  const [valC, setValC] = useState("400000");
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
      const vo = Math.sqrt(a / b);
      const periodSec = (2 * Math.PI * b) / vo;
      return `Orbital Speed vo = ${vo.toPrecision(6)} m/s | Period T = ${periodSec.toPrecision(6)} s (${(periodSec / 60).toFixed(2)} min)`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Orbital Velocity & Period Calculator">
      <p className="calculator-formula">Formula: <strong>vo = √(GM / r), T = 2πr / vo</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Gravitational Parameter GM (m³/s²)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Orbital Radius r (m, &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Altitude Reference (m)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Orbital Velocity & Period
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
