"use client";

import { useState, type FormEvent } from "react";

export function ParallelPlateCapacitorCalculator() {
  const [valA, setValA] = useState("0.02");
  const [valB, setValB] = useState("0.001");
  const [valC, setValC] = useState("12");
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
      const eps0 = 8.8541878128e-12;
      const cap = (eps0 * a) / b;
      const charge = cap * c;
      const energy = 0.5 * cap * c * c;
      return `Capacitance C = ${cap.toPrecision(6)} F (${(cap * 1e12).toPrecision(6)} pF) | Charge Q = ${charge.toPrecision(6)} C | Energy = ${energy.toPrecision(6)} J`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Parallel Plate Capacitor Calculator">
      <p className="calculator-formula">Formula: <strong>C = ε0 · εr · A / d</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Relative Permittivity εr × Area A (m²)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Plate Separation d (m, &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Applied Voltage V (V)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Parallel Plate Capacitor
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
