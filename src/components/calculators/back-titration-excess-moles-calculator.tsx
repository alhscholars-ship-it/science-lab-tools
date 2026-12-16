"use client";

import { useState, type FormEvent } from "react";

export function BackTitrationExcessMolesCalculator() {
  const [inputVal, setInputVal] = useState("0.05");
  const [outputVal, setOutputVal] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg("");
    const total_acid_moles = Number(inputVal);
    if (inputVal.trim() === "" || !Number.isFinite(total_acid_moles)) {
      setErrorMsg("Enter a valid finite number.");
      setOutputVal(null);
      return;
    }
    const computed = (Math.max(0, total_acid_moles - 0.018));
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
        <label htmlFor="back-titration-excess-moles-calculator-input" className="block font-medium">
          total_acid_moles
        </label>
        <input
          id="back-titration-excess-moles-calculator-input"
          type="number"
          step="any"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="mt-1 w-full rounded border px-3 py-2"
        />
      </div>
      <button type="submit" className="rounded px-4 py-2 font-medium">
        Calculate Back Titration Excess Moles Calculator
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
