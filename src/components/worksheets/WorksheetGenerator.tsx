"use client";

import React, { useMemo, useState } from "react";
import {
  buildPrintableWorksheetHtml,
  generateWorksheet,
  type WorksheetDifficulty,
  type WorksheetTopic,
} from "@/lib/worksheets/generator";

function openPrintWindow(html: string) {
  const win = window.open("", "_blank", "noopener,noreferrer,width=900,height=700");
  if (!win) return;
  win.document.open();
  win.document.write(html);
  win.document.close();
  win.focus();
  win.print();
}

export function WorksheetGenerator() {
  const [topic, setTopic] = useState<WorksheetTopic>("pendulum");
  const [difficulty, setDifficulty] = useState<WorksheetDifficulty>("medium");
  const [count, setCount] = useState(5);
  const [seed, setSeed] = useState(101);
  const [showKey, setShowKey] = useState(false);
  const [schoolName, setSchoolName] = useState("");

  const sheet = useMemo(
    () => generateWorksheet(topic, difficulty, count, seed),
    [topic, difficulty, count, seed],
  );

  return (
    <section
      aria-label="Teacher Classroom Worksheet Generator"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            <span className="text-slate-900 dark:text-white">Classroom Worksheet &amp; Answer Key Generator</span>
          </h2>
          <p className="text-sm text-slate-600">
            <span className="text-slate-700 dark:text-slate-300">2-click A4 Student Question Sheet + separate Teacher Derivation Key.</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => openPrintWindow(buildPrintableWorksheetHtml(sheet, "student", schoolName))}
            className="rounded-lg bg-sky-700 px-3.5 py-2 text-sm font-medium text-white hover:bg-sky-800"
          >
            Print Student A4 PDF
          </button>
          <button
            type="button"
            onClick={() => openPrintWindow(buildPrintableWorksheetHtml(sheet, "teacher", schoolName))}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            Print Teacher Key
          </button>
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm">
          <span className="font-medium text-slate-700">School / Academy Name (optional, printed on A4 header)</span>
          <input
            type="text"
            value={schoolName}
            onChange={(e) => setSchoolName(e.target.value)}
            placeholder="e.g., Al Haram Scholars (R), Pindi Bhattian"
            className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
          />
        </label>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-4">
        <label className="block text-sm">
          <span className="font-medium text-slate-700">Topic</span>
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value as WorksheetTopic)}
            className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
          >
            <option value="pendulum">Pendulum &amp; SHM</option>
            <option value="projectile">Projectile Motion</option>
            <option value="titration">Acid-Base Titration</option>
            <option value="ohms-law">Ohm&apos;s Law Circuits</option>
          </select>
        </label>

        <label className="block text-sm">
          <span className="font-medium text-slate-700">Difficulty</span>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as WorksheetDifficulty)}
            className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>

        <label className="block text-sm">
          <span className="font-medium text-slate-700">Questions: {count}</span>
          <input
            type="range"
            min={2}
            max={10}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="mt-2 w-full"
          />
        </label>

        <div className="flex items-end gap-2">
          <button
            type="button"
            onClick={() => setSeed((s) => s + 13)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Regenerate Set
          </button>
          <button
            type="button"
            onClick={() => setShowKey((k) => !k)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {showKey ? "Hide Key" : "Preview Key"}
          </button>
        </div>
      </div>

      <ol className="mt-5 space-y-3 text-sm text-slate-800">
        {sheet.questions.map((q) => (
          <li key={q.id} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
            <div className="font-medium">
              Q{q.id}. {q.prompt}{" "}
              <span className="text-xs text-slate-500">[{q.unit}]</span>
            </div>
            {showKey && (
              <div className="mt-2 rounded border-l-2 border-sky-600 bg-white p-2.5 text-xs text-slate-700">
                <div>
                  <strong>Answer:</strong> {q.answer}
                </div>
                <div className="mt-1">
                  <strong>Derivation:</strong> {q.derivation.join(" → ")}
                </div>
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
