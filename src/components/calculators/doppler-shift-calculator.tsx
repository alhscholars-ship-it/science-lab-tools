"use client";

import { useState, type FormEvent } from "react";

export function DopplerShiftCalculator() {
  const [valA, setValA] = useState("440");
  const [valB, setValB] = useState("343");
  const [valC, setValC] = useState("20");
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
      if (b <= c) return { err: "Relative speed must be less than wave speed v for subsonic formula." };
      const fObs = (a * (b + c)) / b;
      return `Observed Frequency f' = ${fObs.toPrecision(6)} Hz | Shift Δf = ${(fObs - a).toPrecision(5)} Hz`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Doppler Effect Frequency Calculator">
      <p className="calculator-formula">Formula: <strong>f&apos; = f · (v + vo) / (v − vs)</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Source Frequency f (Hz)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Wave Speed v (m/s, &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Relative Approach Speed (vo + vs in m/s)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Doppler Effect Frequency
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
