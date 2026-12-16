"use client";

import { useState, type FormEvent } from "react";

export function EquilibriumConstantFromStandardGibbsCalculator() {
  const [inputVal, setInputVal] = useState("-15.0");
  const [outputVal, setOutputVal] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg("");
    const delta_g_kj = Number(inputVal);
    if (inputVal.trim() === "" || !Number.isFinite(delta_g_kj)) {
      setErrorMsg("Enter a valid finite number.");
      setOutputVal(null);
      return;
    }
    const computed = (Math.exp(-(delta_g_kj * 1000) / (8.314 * 298.15)));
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
        <label htmlFor="equilibrium-constant-from-standard-gibbs-calculator-input" className="block font-medium">
          delta_g_kj
        </label>
        <input
          id="equilibrium-constant-from-standard-gibbs-calculator-input"
          type="number"
          step="any"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="mt-1 w-full rounded border px-3 py-2"
        />
      </div>
      <button type="submit" className="rounded px-4 py-2 font-medium">
        Calculate Equilibrium Constant From Standard Gibbs Calculator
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
