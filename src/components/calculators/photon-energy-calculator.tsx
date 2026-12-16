"use client";

import { useState, type FormEvent } from "react";

export function PhotonEnergyCalculator() {
  const [valA, setValA] = useState("500");
  const [valB, setValB] = useState("1");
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
      const h = 6.62607015e-34 * c;
      const speedLight = 299792458 * b;
      const lamM = a * 1e-9;
      const freq = speedLight / lamM;
      const eJ = h * freq;
      const eEv = eJ / 1.602176634e-19;
      return `Photon Energy E = ${eEv.toFixed(4)} eV (${eJ.toPrecision(6)} J) | Frequency f = ${freq.toPrecision(6)} Hz`;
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
    <form onSubmit={handleSubmit} className="calculator-card" aria-label="Photon Energy & Wavelength Calculator">
      <p className="calculator-formula">Formula: <strong>E = h · f = h · c / λ</strong></p>
      <div className="calculator-grid">
        <label className="calculator-field">
          <span>Wavelength λ (nm)</span>
          <input type="number" step="any" value={valA} onChange={(e) => setValA(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Speed of Light Scale (1 = standard c)</span>
          <input type="number" step="any" value={valB} onChange={(e) => setValB(e.target.value)} required />
        </label>
        <label className="calculator-field">
          <span>Planck Scale (1 = standard h)</span>
          <input type="number" step="any" value={valC} onChange={(e) => setValC(e.target.value)} required />
        </label>
      </div>
      <button type="submit" className="button button--primary">
        Calculate Photon Energy & Wavelength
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
