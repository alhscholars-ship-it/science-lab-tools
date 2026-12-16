"use client";

import { useState, type FormEvent } from "react";

export function ThermalExpansionCalculator() {
  const [valA, setValA] = useState("0.000012");
  const [valB, setValB] = useState("2");
  const [valC, setValC] = useState("50");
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
      const delta = a * b * c;
      const finalVal = b + delta;
      return `Expansion Δ = ${delta.toPrecision(6)} | Final Value = ${finalVal.toPrecision(6)} | Fractional Change = ${(a * c * 100).toFixed(4)}%`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Thermal Expansion Calculator">
      <p className="calculator-formula">Formula: <strong>ΔL = α · L0 · ΔT</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Expansion Coefficient α or β (1/K)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Initial Length / Volume L0 or V0 (m or m³)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Temperature Change ΔT (K or °C)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Thermal Expansion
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
