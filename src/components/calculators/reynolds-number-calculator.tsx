"use client";

import { useState, type FormEvent } from "react";

export function ReynoldsNumberCalculator() {
  const [valA, setValA] = useState("1500");
  const [valB, setValB] = useState("0.001");
  const [valC, setValC] = useState("0.05");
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
      const re = (a * c) / b;
      const regime = re < 2300 ? "Laminar (< 2300)" : re < 4000 ? "Transitional (2300–4000)" : "Turbulent (> 4000)";
      return `Reynolds Number Re = ${re.toPrecision(6)} | Regime: ${regime}`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Reynolds Number Calculator">
      <p className="calculator-formula">Formula: <strong>Re = (ρ · v · D) / μ</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Density × Speed (ρ·v in kg/(m²·s))</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Dynamic Viscosity μ (Pa·s, &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Characteristic Diameter D (m)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Reynolds Number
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
