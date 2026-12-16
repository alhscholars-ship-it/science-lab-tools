"use client";

import { useState, type FormEvent } from "react";

export function PseudoFirstOrderObservedRateCalculator() {
  const [inputVal, setInputVal] = useState("1.0");
  const [outputVal, setOutputVal] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg("");
    const excess_b_conc = Number(inputVal);
    if (inputVal.trim() === "" || !Number.isFinite(excess_b_conc)) {
      setErrorMsg("Enter a valid finite number.");
      setOutputVal(null);
      return;
    }
    const computed = (0.15 * excess_b_conc);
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
        <label htmlFor="pseudo-first-order-observed-rate-calculator-input" className="block font-medium">
          excess_b_conc
        </label>
        <input
          id="pseudo-first-order-observed-rate-calculator-input"
          type="number"
          step="any"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="mt-1 w-full rounded border px-3 py-2"
        />
      </div>
      <button type="submit" className="rounded px-4 py-2 font-medium">
        Calculate Pseudo First Order Observed Rate Calculator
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
