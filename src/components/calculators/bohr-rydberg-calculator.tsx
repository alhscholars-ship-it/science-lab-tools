"use client";

import { useState, type FormEvent } from "react";

export function BohrRydbergCalculator() {
  const [valA, setValA] = useState("2");
  const [valB, setValB] = useState("3");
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
      if (b <= a) return { err: "Upper quantum level n2 must be greater than lower level n1." };
      const rh = 1.097373156816e7;
      const invLam = rh * c * c * (1 / (a * a) - 1 / (b * b));
      const lamNm = (1 / invLam) * 1e9;
      const deltaEv = 13.605693122994 * c * c * (1 / (a * a) - 1 / (b * b));
      return `Transition Wavelength λ = ${lamNm.toFixed(2)} nm | Photon Energy ΔE = ${deltaEv.toFixed(4)} eV`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Bohr & Rydberg Transition Calculator">
      <p className="calculator-formula">Formula: <strong>En = −13.6·Z²/n² eV, 1/λ = RH·Z²(1/n1² − 1/n2²)</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Lower State n1 (≥ 1)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Upper State n2 (&gt; n1)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Atomic Number Z (1 = Hydrogen)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Bohr & Rydberg Transition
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
