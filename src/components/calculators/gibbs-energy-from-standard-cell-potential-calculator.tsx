"use client";

import { useState, type FormEvent } from "react";

export function GibbsEnergyFromStandardCellPotentialCalculator() {
  const [inputVal, setInputVal] = useState("1.10");
  const [outputVal, setOutputVal] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg("");
    const e_cell_v = Number(inputVal);
    if (inputVal.trim() === "" || !Number.isFinite(e_cell_v)) {
      setErrorMsg("Enter a valid finite number.");
      setOutputVal(null);
      return;
    }
    const computed = (-2 * 96485 * e_cell_v / 1000);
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
        <label htmlFor="gibbs-energy-from-standard-cell-potential-calculator-input" className="block font-medium">
          e_cell_v
        </label>
        <input
          id="gibbs-energy-from-standard-cell-potential-calculator-input"
          type="number"
          step="any"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="mt-1 w-full rounded border px-3 py-2"
        />
      </div>
      <button type="submit" className="rounded px-4 py-2 font-medium">
        Calculate Gibbs Energy From Standard Cell Potential Calculator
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
