"use client";

import { useState, type FormEvent } from "react";

export function DeBroglieWavelengthCalculator() {
  const [valA, setValA] = useState("1");
  const [valB, setValB] = useState("5.45e-24");
  const [valC, setValC] = useState("1e-19");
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
      const h = 6.62607015e-34 * a;
      const lamM = h / b;
      return `De Broglie Wavelength λ = ${lamM.toPrecision(6)} m (${(lamM * 1e9).toPrecision(6)} nm)`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="De Broglie Wavelength Calculator">
      <p className="calculator-formula">Formula: <strong>λ = h / p = h / (m · v)</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Planck Constant Scale (1 = standard h)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Momentum p = m·v (kg·m/s, &gt; 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Kinetic Energy Reference (J)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate De Broglie Wavelength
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
