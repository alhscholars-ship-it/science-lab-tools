"use client";

import { useState, type FormEvent } from "react";

export function MassPercentOfSolutionCalculator() {
  const [inputVal, setInputVal] = useState("15");
  const [outputVal, setOutputVal] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg("");
    const solute_g = Number(inputVal);
    if (inputVal.trim() === "" || !Number.isFinite(solute_g)) {
      setErrorMsg("Enter a valid finite number.");
      setOutputVal(null);
      return;
    }
    const computed = ((solute_g / (solute_g + 85)) * 100);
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
        <label htmlFor="mass-percent-of-solution-calculator-input" className="block font-medium">
          solute_g
        </label>
        <input
          id="mass-percent-of-solution-calculator-input"
          type="number"
          step="any"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="mt-1 w-full rounded border px-3 py-2"
        />
      </div>
      <button type="submit" className="rounded px-4 py-2 font-medium">
        Calculate Mass Percent of Solution Calculator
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
