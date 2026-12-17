"use client";

import { useState, type FormEvent } from "react";

export function SnellsLawCalculator() {
  const [valA, setValA] = useState("1");
  const [valB, setValB] = useState("1.5");
  const [valC, setValC] = useState("30");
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
      const rad1 = (c * Math.PI) / 180;
      const sin2 = (a * Math.sin(rad1)) / b;
      if (Math.abs(sin2) > 1) return { err: "Total internal reflection occurs (|sin(θ2)| > 1)." };
      const deg2 = (Math.asin(sin2) * 180) / Math.PI;
      const critInfo = a > b ? ` | Critical Angle θc = ${((Math.asin(b / a) * 180) / Math.PI).toFixed(2)}°` : "";
      return `Refracted Angle θ2 = ${deg2.toFixed(2)}° | sin(θ2) = ${sin2.toFixed(4)}${critInfo}`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Snell's Law & Refraction Calculator">
      <p className="calculator-formula">Formula: <strong>n1·sin(θ1) = n2·sin(θ2)</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Refractive Index n1</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Refractive Index n2 (&gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Incident Angle θ1 (degrees)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Snell&apos;s Law &amp; Refraction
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
