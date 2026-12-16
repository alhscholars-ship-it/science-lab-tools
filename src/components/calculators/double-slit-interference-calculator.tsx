"use client";

import { useState, type FormEvent } from "react";

export function DoubleSlitInterferenceCalculator() {
  const [valA, setValA] = useState("550");
  const [valB, setValB] = useState("0.25");
  const [valC, setValC] = useState("1.5");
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
      const lamM = a * 1e-9;
      const dM = b * 1e-3;
      const dyMm = ((lamM * c) / dM) * 1e3;
      return `Fringe Spacing Δy = ${dyMm.toPrecision(6)} mm (${(dyMm / 1000).toPrecision(6)} m)`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Double-Slit Interference Calculator">
      <p className="calculator-formula">Formula: <strong>Δy = λ · L / d</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Wavelength λ (nm)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Slit Separation d (mm, &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Screen Distance L (m)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Double-Slit Interference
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
