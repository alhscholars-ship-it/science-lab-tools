"use client";

import React, { useState } from "react";

type ToolMode = "experiment" | "report";

export function InteractiveLabSuite({
  defaultMode = "experiment",
}: {
  defaultMode?: ToolMode;
}) {
  const [mode, setMode] = useState<ToolMode>(defaultMode);
  const [title, setTitle] = useState("");
  const [courseOrLab, setCourseOrLab] = useState("");
  const [aimOrQuestion, setAimOrQuestion] = useState("");
  const [variablesOrMethod, setVariablesOrMethod] = useState("");
  const [dataOrAnalysis, setDataOrAnalysis] = useState("");
  const [conclusionOrSafety, setConclusionOrSafety] = useState("");
  const [copied, setCopied] = useState(false);

  const loadSample = () => {
    if (mode === "experiment") {
      setTitle("Effect of Water Temperature on Sugar Dissolving Rate");
      setCourseOrLab("General Chemistry / Scientific Method Lab");
      setAimOrQuestion(
        "Question: How does water temperature affect the time taken to dissolve 10.0 g of sucrose?\nHypothesis: Higher water temperature increases dissolving rate because solvent molecules move faster."
      );
      setVariablesOrMethod(
        "Independent: Water temperature (20°C, 40°C, 60°C)\nDependent: Dissolving time (s)\nControlled: 10.0 g sugar, 100 mL distilled water, constant stirring rate"
      );
      setDataOrAnalysis(
        "Run 3 trials per temperature, record mean time (s), and plot Mean Dissolving Time (s) vs. Temperature (°C)."
      );
      setConclusionOrSafety(
        "Wear safety goggles and handle hot water carefully. Thermometer calibration and stirring consistency are key limits."
      );
    } else {
      setTitle("Experimental Density of a Metal Cylinder");
      setCourseOrLab("Physics / Measurement & Lab Report");
      setAimOrQuestion(
        "Aim: Determine the density of a metal cylinder using mass measurement and water displacement.\nApparatus: Digital balance (±0.01 g), 100 mL graduated cylinder (±0.5 mL), metal cylinder, distilled water."
      );
      setVariablesOrMethod(
        "Method: Record dry mass (m = 54.20 g), initial water volume (V1 = 20.0 mL), and submerged volume (V2 = 26.0 mL).\nDisplaced volume V = V2 - V1 = 6.0 mL (6.0 cm³)."
      );
      setDataOrAnalysis(
        "Density ρ = m / V = 54.20 g / 6.0 cm³ = 9.03 g/cm³ (3 sig figs). Compare with reference value and compute % error."
      );
      setConclusionOrSafety(
        "Conclusion: The cylinder has an experimental density of 9.03 g/cm³. Parallax error on meniscus reading is the main source of uncertainty."
      );
    }
  };

  const formattedText =
    mode === "experiment"
      ? [
          `# Experiment Plan: ${title || "Untitled Investigation"}`,
          courseOrLab ? `**Subject / Lab:** ${courseOrLab}` : "",
          `## Research Question & Hypothesis\n${aimOrQuestion || "—"}`,
          `## Variables & Controls\n${variablesOrMethod || "—"}`,
          `## Trials & Data Plan\n${dataOrAnalysis || "—"}`,
          `## Safety & Limitations\n${conclusionOrSafety || "—"}`,
        ]
          .filter(Boolean)
          .join("\n\n")
      : [
          `# Lab Report: ${title || "Untitled Lab Report"}`,
          courseOrLab ? `**Course / Experiment:** ${courseOrLab}` : "",
          `## Aim & Apparatus\n${aimOrQuestion || "—"}`,
          `## Procedure & Observations\n${variablesOrMethod || "—"}`,
          `## Calculations, Data & Discussion\n${dataOrAnalysis || "—"}`,
          `## Conclusion & Error Analysis\n${conclusionOrSafety || "—"}`,
        ]
          .filter(Boolean)
          .join("\n\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-label="Interactive Lab and Report Builder"
      style={{
        marginTop: "2rem",
        padding: "1.5rem",
        borderRadius: "0.75rem",
        border: "1px solid currentColor",
      }}
    >
      <div
        className="no-print"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.5rem",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.25rem",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          <button
            type="button"
            onClick={() => setMode("experiment")}
            style={{
              padding: "0.55rem 1rem",
              borderRadius: "0.5rem",
              border: "1px solid currentColor",
              fontWeight: mode === "experiment" ? 700 : 500,
              cursor: "pointer",
            }}
          >
            🧪 Experiment Lab Builder
          </button>
          <button
            type="button"
            onClick={() => setMode("report")}
            style={{
              padding: "0.55rem 1rem",
              borderRadius: "0.5rem",
              border: "1px solid currentColor",
              fontWeight: mode === "report" ? 700 : 500,
              cursor: "pointer",
            }}
          >
            📝 Lab Report Builder
          </button>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          <button
            type="button"
            onClick={loadSample}
            style={{
              padding: "0.55rem 0.9rem",
              borderRadius: "0.5rem",
              border: "1px solid currentColor",
              cursor: "pointer",
            }}
          >
            ✨ Load Sample
          </button>
          <button
            type="button"
            onClick={handleCopy}
            style={{
              padding: "0.55rem 0.9rem",
              borderRadius: "0.5rem",
              border: "1px solid currentColor",
              cursor: "pointer",
            }}
          >
            {copied ? "✅ Copied" : "📋 Copy Notes"}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            style={{
              padding: "0.55rem 1rem",
              borderRadius: "0.5rem",
              border: "1px solid currentColor",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            📄 Save / Print PDF
          </button>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
          gap: "1.25rem",
        }}
      >
        <div
          className="no-print"
          style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
        >
          <input
            type="text"
            placeholder={
              mode === "experiment"
                ? "Experiment / Investigation Title"
                : "Lab Report Title"
            }
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ padding: "0.6rem 0.75rem", borderRadius: "0.5rem", border: "1px solid #888" }}
          />
          <input
            type="text"
            placeholder="Course / Lab Module (e.g., Physics 101, Chemistry Lab)"
            value={courseOrLab}
            onChange={(e) => setCourseOrLab(e.target.value)}
            style={{ padding: "0.6rem 0.75rem", borderRadius: "0.5rem", border: "1px solid #888" }}
          />
          <textarea
            rows={3}
            placeholder={
              mode === "experiment"
                ? "Research Question & Hypothesis"
                : "Aim & Apparatus / Materials"
            }
            value={aimOrQuestion}
            onChange={(e) => setAimOrQuestion(e.target.value)}
            style={{ padding: "0.6rem 0.75rem", borderRadius: "0.5rem", border: "1px solid #888" }}
          />
          <textarea
            rows={3}
            placeholder={
              mode === "experiment"
                ? "Independent, Dependent & Controlled Variables"
                : "Procedure & Raw Observations"
            }
            value={variablesOrMethod}
            onChange={(e) => setVariablesOrMethod(e.target.value)}
            style={{ padding: "0.6rem 0.75rem", borderRadius: "0.5rem", border: "1px solid #888" }}
          />
          <textarea
            rows={3}
            placeholder={
              mode === "experiment"
                ? "Trials, Data Table & Graph Plan"
                : "Calculations, Data & Discussion"
            }
            value={dataOrAnalysis}
            onChange={(e) => setDataOrAnalysis(e.target.value)}
            style={{ padding: "0.6rem 0.75rem", borderRadius: "0.5rem", border: "1px solid #888" }}
          />
          <textarea
            rows={3}
            placeholder={
              mode === "experiment"
                ? "Safety Controls & Expected Limitations"
                : "Conclusion, Uncertainty & Sources of Error"
            }
            value={conclusionOrSafety}
            onChange={(e) => setConclusionOrSafety(e.target.value)}
            style={{ padding: "0.6rem 0.75rem", borderRadius: "0.5rem", border: "1px solid #888" }}
          />
        </div>

        <article
          style={{
            padding: "1.25rem",
            borderRadius: "0.5rem",
            border: "1px solid #888",
            whiteSpace: "pre-line",
          }}
        >
          <p style={{ fontSize: "0.75rem", textTransform: "uppercase", opacity: 0.75 }}>
            {mode === "experiment"
              ? "Live Experiment Plan Preview"
              : "Live Lab Report Preview"}
          </p>
          <h3 style={{ marginTop: "0.25rem", fontSize: "1.25rem" }}>
            {title ||
              (mode === "experiment"
                ? "Untitled Experiment Plan"
                : "Untitled Lab Report")}
          </h3>
          {courseOrLab && (
            <p style={{ fontSize: "0.875rem", opacity: 0.8, marginBottom: "0.75rem" }}>
              {courseOrLab}
            </p>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", fontSize: "0.92rem" }}>
            <div>
              <strong>
                {mode === "experiment"
                  ? "Question & Hypothesis:"
                  : "Aim & Apparatus:"}
              </strong>
              <div>{aimOrQuestion || "—"}</div>
            </div>
            <div>
              <strong>
                {mode === "experiment"
                  ? "Variables & Controls:"
                  : "Procedure & Observations:"}
              </strong>
              <div>{variablesOrMethod || "—"}</div>
            </div>
            <div>
              <strong>
                {mode === "experiment"
                  ? "Trials & Data Plan:"
                  : "Calculations & Discussion:"}
              </strong>
              <div>{dataOrAnalysis || "—"}</div>
            </div>
            <div>
              <strong>
                {mode === "experiment"
                  ? "Safety & Limitations:"
                  : "Conclusion & Error Analysis:"}
              </strong>
              <div>{conclusionOrSafety || "—"}</div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
