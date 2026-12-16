"use client";

import { useState, type FormEvent } from "react";

export function ComptonScatteringCalculator() {
  const [valA, setValA] = useState("90");
  const [valB, setValB] = useState("50");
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
      const comptonPm = 2.42631023867 * c;
      const rad = (a * Math.PI) / 180;
      const dLam = comptonPm * (1 - Math.cos(rad));
      return `Wavelength Shift Δλ = ${dLam.toPrecision(6)} pm | Scattered λ' = ${(b + dLam).toPrecision(6)} pm`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Compton Scattering Shift Calculator">
      <p className="calculator-formula">Formula: <strong>Δλ = (h / (me·c)) · (1 − cos θ)</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Scattering Angle θ (degrees)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Initial Wavelength λ0 (pm, &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Compton Wavelength Scale (1 = electron)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Compton Scattering Shift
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
