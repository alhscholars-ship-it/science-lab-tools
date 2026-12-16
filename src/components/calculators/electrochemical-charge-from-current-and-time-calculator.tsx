"use client";

import { useState, type FormEvent } from "react";

export function ElectrochemicalChargeFromCurrentAndTimeCalculator() {
  const [inputVal, setInputVal] = useState("5.0");
  const [outputVal, setOutputVal] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg("");
    const current_a = Number(inputVal);
    if (inputVal.trim() === "" || !Number.isFinite(current_a)) {
      setErrorMsg("Enter a valid finite number.");
      setOutputVal(null);
      return;
    }
    const computed = (current_a * 600);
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
        <label htmlFor="electrochemical-charge-from-current-and-time-calculator-input" className="block font-medium">
          current_a
        </label>
        <input
          id="electrochemical-charge-from-current-and-time-calculator-input"
          type="number"
          step="any"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="mt-1 w-full rounded border px-3 py-2"
        />
      </div>
      <button type="submit" className="rounded px-4 py-2 font-medium">
        Calculate Electrochemical Charge From Current and Time Calculator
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
