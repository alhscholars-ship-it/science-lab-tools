"use client";

import { useState, useEffect, useCallback } from "react";

type HistoryItem = {
  expr: string;
  result: string;
};

function factorial(n: number): number {
  if (!Number.isFinite(n) || n < 0 || Math.floor(n) !== n) {
    throw new Error("Invalid factorial");
  }
  if (n > 170) return Infinity;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function safeEvaluate(raw: string, isDeg: boolean, ans: number): number {
  let expr = raw
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/π/g, `(${Math.PI})`)
    .replace(/\bANS\b/g, `(${ans})`)
    .replace(/\be\b/g, `(${Math.E})`)
    .replace(/\^/g, "**");

  // Handle factorial like 5! or (2+3)!
  expr = expr.replace(/(\d+(?:\.\d+)?|\([^()]+\))!/g, "fact($1)");

  const toRad = (x: number) => (isDeg ? (x * Math.PI) / 180 : x);
  const fromRad = (x: number) => (isDeg ? (x * 180) / Math.PI : x);

  const fn = new Function(
    "sin",
    "cos",
    "tan",
    "asin",
    "acos",
    "atan",
    "log",
    "ln",
    "sqrt",
    "abs",
    "fact",
    `"use strict"; return (${expr});`
  );

  const val = fn(
    (x: number) => Math.sin(toRad(x)),
    (x: number) => Math.cos(toRad(x)),
    (x: number) => Math.tan(toRad(x)),
    (x: number) => fromRad(Math.asin(x)),
    (x: number) => fromRad(Math.acos(x)),
    (x: number) => fromRad(Math.atan(x)),
    (x: number) => Math.log10(x),
    (x: number) => Math.log(x),
    (x: number) => Math.sqrt(x),
    (x: number) => Math.abs(x),
    factorial
  );

  if (typeof val !== "number" || !Number.isFinite(val)) {
    throw new Error("Math Error");
  }
  return val;
}

function formatResult(val: number, sciMode: boolean): string {
  if (Math.abs(val) < 1e-12 && val !== 0) return val.toExponential(6);
  if (sciMode) return val.toExponential(6);
  if (Math.abs(val) >= 1e12 || (Math.abs(val) > 0 && Math.abs(val) < 1e-6)) {
    return val.toExponential(6);
  }
  return Number(val.toPrecision(12)).toString();
}

function normalizeScientificExpression(raw: string, lastAns: number): string {
  let expr = raw
    .replace(/÷/g, "/")
    .replace(/×/g, "*")
    .replace(/[−–—]/g, "-")
    .replace(/\^/g, "**")
    .replace(/\bANS\b/gi, `(${lastAns})`)
    .replace(/π/g, "(Math.PI)")
    .replace(/\be\b/g, "(Math.E)")
    .replace(/√\s*\(/g, "Math.sqrt(")
    .replace(/(\d+(?:\.\d+)?)!/g, "fact($1)");
  expr = expr.replace(/(\d)(\()/g, "$1*($2").replace(/(\))(\d)/g, "$1*$2");
  return expr.trim();
}

export default function ScientificCalculatorClient() {
  const [expression, setExpression] = useState("");
  const [display, setDisplay] = useState("0");
  const [isDeg, setIsDeg] = useState(true);
  const [sciMode, setSciMode] = useState(false);
  const [ans, setAns] = useState(0);
  const [memory, setMemory] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const append = useCallback((token: string) => {
    setError(null);
    setExpression((prev) => prev + token);
  }, []);

  const clearAll = useCallback(() => {
    setExpression("");
    setDisplay("0");
    setError(null);
  }, []);

  const backspace = useCallback(() => {
    setError(null);
    setExpression((prev) => prev.slice(0, -1));
  }, []);

  const calculate = useCallback(() => {
    if (!expression.trim()) return;
    try {
      const value = safeEvaluate(expression, isDeg, ans);
      const formatted = formatResult(value, sciMode);
      setDisplay(formatted);
      setAns(value);
      setError(null);
      setHistory((prev) => [{ expr: expression, result: formatted }, ...prev.slice(0, 14)]);
    } catch {
      setError("Syntax or Math Error");
      setDisplay("Error");
    }
  }, [expression, isDeg, ans, sciMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (/^[0-9+\-*/().^!]$/.test(e.key)) {
        e.preventDefault();
        append(e.key);
      } else if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        calculate();
      } else if (e.key === "Backspace") {
        e.preventDefault();
        backspace();
      } else if (e.key === "Escape") {
        e.preventDefault();
        clearAll();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [append, calculate, backspace, clearAll]);

  const btnClass =
    "rounded-lg border border-slate-200 bg-white px-2 py-2.5 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-slate-50 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700";
  const fnBtnClass =
    "rounded-lg border border-indigo-200 bg-indigo-50 px-2 py-2.5 text-xs font-semibold text-indigo-900 shadow-sm transition hover:bg-indigo-100 active:scale-[0.98] dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200";
  const opBtnClass =
    "rounded-lg border border-sky-200 bg-sky-50 px-2 py-2.5 text-sm font-bold text-sky-900 shadow-sm transition hover:bg-sky-100 active:scale-[0.98] dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-200";

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        {/* Display */}
        <div className="mb-4 rounded-xl border border-slate-300 bg-white p-4 text-right dark:border-slate-700 dark:bg-slate-950">
          <div className="mb-1 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <div className="flex gap-2">
              <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold dark:bg-slate-800">
                {isDeg ? "DEG" : "RAD"}
              </span>
              {sciMode && (
                <span className="rounded bg-amber-100 px-2 py-0.5 font-semibold text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
                  SCI
                </span>
              )}
              {memory !== 0 && (
                <span className="rounded bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
                  M: {formatResult(memory, false)}
                </span>
              )}
            </div>
            <span>ANS: {formatResult(ans, false)}</span>
          </div>
          <div className="min-h-[1.5rem] break-all font-mono text-sm text-slate-600 dark:text-slate-400">
            {expression || " "}
          </div>
          <div className="mt-1 break-all font-mono text-3xl font-bold text-slate-900 dark:text-white">
            {display}
          </div>
          {error && <div className="mt-1 text-xs font-medium text-red-600">{error}</div>}
        </div>

        {/* Mode & Memory Row */}
        <div className="mb-2 grid grid-cols-6 gap-2">
          <button type="button" onClick={() => setIsDeg((d) => !d)} className={fnBtnClass}>
            {isDeg ? "DEG → RAD" : "RAD → DEG"}
          </button>
          <button type="button" onClick={() => setSciMode((s) => !s)} className={fnBtnClass}>
            {sciMode ? "NORM" : "SCI"}
          </button>
          <button type="button" onClick={() => setMemory(0)} className={fnBtnClass}>
            MC
          </button>
          <button type="button" onClick={() => append(String(memory))} className={fnBtnClass}>
            MR
          </button>
          <button
            type="button"
            onClick={() => setMemory((m) => m + (Number(display) || 0))}
            className={fnBtnClass}
          >
            M+
          </button>
          <button
            type="button"
            onClick={() => setMemory((m) => m - (Number(display) || 0))}
            className={fnBtnClass}
          >
            M-
          </button>
        </div>

        {/* Scientific & Keypad */}
        <div className="grid grid-cols-5 gap-2">
          <button type="button" onClick={() => append("sin(")} className={fnBtnClass}>sin</button>
          <button type="button" onClick={() => append("cos(")} className={fnBtnClass}>cos</button>
          <button type="button" onClick={() => append("tan(")} className={fnBtnClass}>tan</button>
          <button type="button" onClick={() => append("log(")} className={fnBtnClass}>log</button>
          <button type="button" onClick={() => append("ln(")} className={fnBtnClass}>ln</button>

          <button type="button" onClick={() => append("asin(")} className={fnBtnClass}>sin⁻¹</button>
          <button type="button" onClick={() => append("acos(")} className={fnBtnClass}>cos⁻¹</button>
          <button type="button" onClick={() => append("atan(")} className={fnBtnClass}>tan⁻¹</button>
          <button type="button" onClick={() => append("sqrt(")} className={fnBtnClass}>√</button>
          <button type="button" onClick={() => append("^")} className={fnBtnClass}>xʸ</button>

          <button type="button" onClick={() => append("(")} className={btnClass}>(</button>
          <button type="button" onClick={() => append(")")} className={btnClass}>)</button>
          <button type="button" onClick={() => append("π")} className={btnClass}>π</button>
          <button type="button" onClick={() => append("e")} className={btnClass}>e</button>
          <button type="button" onClick={() => append("!")} className={btnClass}>n!</button>

          <button type="button" onClick={() => append("7")} className={btnClass}>7</button>
          <button type="button" onClick={() => append("8")} className={btnClass}>8</button>
          <button type="button" onClick={() => append("9")} className={btnClass}>9</button>
          <button type="button" onClick={backspace} className="rounded-lg border border-amber-200 bg-amber-50 px-2 py-2.5 text-sm font-semibold text-amber-900 hover:bg-amber-100">DEL</button>
          <button type="button" onClick={clearAll} className="rounded-lg border border-rose-200 bg-rose-50 px-2 py-2.5 text-sm font-semibold text-rose-900 hover:bg-rose-100">AC</button>

          <button type="button" onClick={() => append("4")} className={btnClass}>4</button>
          <button type="button" onClick={() => append("5")} className={btnClass}>5</button>
          <button type="button" onClick={() => append("6")} className={btnClass}>6</button>
          <button type="button" onClick={() => append("×")} className={opBtnClass}>×</button>
          <button type="button" onClick={() => append("÷")} className={opBtnClass}>÷</button>

          <button type="button" onClick={() => append("1")} className={btnClass}>1</button>
          <button type="button" onClick={() => append("2")} className={btnClass}>2</button>
          <button type="button" onClick={() => append("3")} className={btnClass}>3</button>
          <button type="button" onClick={() => append("+")} className={opBtnClass}>+</button>
          <button type="button" onClick={() => append("−")} className={opBtnClass}>−</button>

          <button type="button" onClick={() => append("0")} className={btnClass}>0</button>
          <button type="button" onClick={() => append(".")} className={btnClass}>.</button>
          <button type="button" onClick={() => append("ANS")} className={fnBtnClass}>ANS</button>
          <button type="button" onClick={() => append("^2")} className={fnBtnClass}>x²</button>
          <button
            type="button"
            onClick={calculate}
            className="rounded-lg bg-emerald-600 px-2 py-2.5 text-base font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98]"
          >
            =
          </button>
        </div>
      </div>

      {/* History Tape */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">Calculation History</h2>
          {history.length > 0 && (
            <button
              type="button"
              onClick={() => setHistory([])}
              className="text-xs font-medium text-rose-600 hover:underline"
            >
              Clear
            </button>
          )}
        </div>
        {history.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Your recent calculations will appear here. Click any result to reuse it.
          </p>
        ) : (
          <ul className="space-y-2 max-h-[380px] overflow-y-auto">
            {history.map((item, idx) => (
              <li
                key={idx}
                onClick={() => setExpression(item.result)}
                className="cursor-pointer rounded-lg border border-slate-100 bg-slate-50 p-2.5 transition hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-800/60"
              >
                <div className="font-mono text-xs text-slate-500 dark:text-slate-400 truncate">
                  {item.expr}
                </div>
                <div className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                  = {item.result}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
