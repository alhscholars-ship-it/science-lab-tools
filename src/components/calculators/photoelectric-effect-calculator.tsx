"use client";

import { useState, type FormEvent } from "react";

export function PhotoelectricEffectCalculator() {
  const [valA, setValA] = useState("4.5");
  const [valB, setValB] = useState("2.3");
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
    if (b === 0) {
      setError("Second parameter cannot be zero.");
      setOutput(null);
      return;
    }
    const runner = (a: number, b: number) => {
      if (b < 0) return { err: "Work function Φ cannot be negative." };
      const kMaxEv = a - b;
      if (kMaxEv <= 0) return { err: "Photon energy is below or equal to work function; no photoelectrons emitted with positive KE." };
      const kMaxJ = kMaxEv * 1.602176634e-19;
      return `Max Kinetic Energy Kmax = ${kMaxEv.toFixed(4)} eV (${kMaxJ.toPrecision(6)} J) | Stopping Potential V0 = ${kMaxEv.toFixed(4)} V`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Photoelectric Effect Calculator">
      <p className="calculator-formula">Formula: <strong>Kmax = h·f − Φ, Vstop = Kmax / e</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Incident Photon Energy E (eV)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Work Function Φ (eV, ≥ 0)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Electron Charge Scale (1 = standard e)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Photoelectric Effect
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
