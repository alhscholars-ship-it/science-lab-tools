"use client";

import { useState, type FormEvent } from "react";

export function SolubilityProductKspFromMolarSolubilityCalculator() {
  const [inputVal, setInputVal] = useState("0.0001");
  const [outputVal, setOutputVal] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg("");
    const s_mol_l = Number(inputVal);
    if (inputVal.trim() === "" || !Number.isFinite(s_mol_l)) {
      setErrorMsg("Enter a valid finite number.");
      setOutputVal(null);
      return;
    }
    const computed = (4 * Math.pow(s_mol_l, 3));
    if (!Number.isFinite(computed)) {
      setErrorMsg("Calculation produced an invalid number. Check input domain.");
      setOutputVal(null);
      return;
    }
    setOutputVal(computed);
  }

  return (
    <form onSubmit={handleSubmit} data-chem-upgraded="true" className="calculator-card space-y-4">
      <div>
        <label htmlFor="solubility-product-ksp-from-molar-solubility-calculator-input" className="block font-medium">
          s_mol_l
        </label>
        <input
          id="solubility-product-ksp-from-molar-solubility-calculator-input"
          type="number"
          step="any"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="mt-1 w-full rounded border px-3 py-2"
        />
      </div>
      <button type="submit" className="rounded px-4 py-2 font-medium">
        Calculate Solubility Product Ksp From Molar Solubility Calculator
      </button>
      {errorMsg ? <p role="alert">{errorMsg}</p> : null}
      {outputVal !== null ? (
        <div>
          <strong>Result:</strong> <span>{outputVal.toPrecision(6)}</span>
        </div>
      ) : null}
    </form>
  );
}
