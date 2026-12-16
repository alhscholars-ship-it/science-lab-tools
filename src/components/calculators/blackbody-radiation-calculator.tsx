"use client";

import { useState, type FormEvent } from "react";

export function BlackbodyRadiationCalculator() {
  const [valA, setValA] = useState("1");
  const [valB, setValB] = useState("1.5");
  const [valC, setValC] = useState("1000");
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
      if (c <= 0) return { err: "Temperature T must be greater than 0 K." };
      const sigma = 5.670374419e-8;
      const bWien = 2.897771955e-3;
      const power = a * sigma * b * Math.pow(c, 4);
      const lambdaMaxNm = (bWien / c) * 1e9;
      return `Radiated Power P = ${power.toPrecision(6)} W | Wien Peak λmax = ${lambdaMaxNm.toPrecision(6)} nm`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Blackbody Radiation Calculator">
      <p className="calculator-formula">Formula: <strong>P = ε · σ · A · T⁴, λmax = b / T</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Emissivity ε (0 to 1)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Surface Area A (m², &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Absolute Temperature T (K)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Blackbody Radiation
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
