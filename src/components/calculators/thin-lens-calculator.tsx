"use client";

import { useState, type FormEvent } from "react";

export function ThinLensCalculator() {
  const [valA, setValA] = useState("15");
  const [valB, setValB] = useState("30");
  const [valC, setValC] = useState("4");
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
    if (b === 0) {
      setError("Second parameter cannot be zero.");
      setOutput(null);
      return;
    }
    const runner = (a: number, b: number, c: number) => {
      const denom = 1 / a + 1 / b;
      if (Math.abs(denom) < 1e-12) return { err: "Image forms at infinity (1/f + 1/u = 0)." };
      const v = 1 / denom;
      const mag = v / b;
      return `Image Distance v = ${v.toPrecision(6)} cm | Magnification m = ${mag.toFixed(3)} | Image Height hi = ${(mag * c).toPrecision(5)} cm`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Thin Lens & Magnification Calculator">
      <p className="calculator-formula">Formula: <strong>1/f = 1/v − 1/u, m = v / u</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Focal Length f (cm)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Object Distance u (cm, ≠ 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Object Height ho (cm)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Thin Lens & Magnification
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
