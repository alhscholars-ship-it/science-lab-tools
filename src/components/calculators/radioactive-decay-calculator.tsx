"use client";

import { useState, type FormEvent } from "react";

export function RadioactiveDecayCalculator() {
  const [valA, setValA] = useState("1000");
  const [valB, setValB] = useState("10");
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
      const lam = Math.LN2 / b;
      const rem = a * Math.exp(-lam * c);
      const halfLives = c / b;
      return `Remaining N(t) = ${rem.toPrecision(6)} | Half-Lives Elapsed = ${halfLives.toFixed(3)} | Decay Constant λ = ${lam.toPrecision(5)} /unit`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Radioactive Decay & Half-Life Calculator">
      <p className="calculator-formula">Formula: <strong>N(t) = N0 · e^(−λt), t1/2 = ln(2)/λ</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Initial Nuclei / Activity N0</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Half-Life t1/2 (s or yr, &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Elapsed Time t (same unit as t1/2)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Radioactive Decay & Half-Life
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
