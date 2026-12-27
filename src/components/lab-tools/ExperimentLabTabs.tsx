"use client";

import React, { useState } from "react";
import { VirtualLabSimulators } from "@/components/simulations/VirtualLabSimulators";
import { WorksheetGenerator } from "@/components/worksheets/WorksheetGenerator";
import { DataImportExportAndSharePanel } from "@/components/lab-tools/DataImportExportAndSharePanel";
import { EmbedCodeGenerator } from "@/components/embeds/EmbedCodeGenerator";
import ExperimentLabSuite from "@/components/lab-suite/ExperimentLabSuite";

type LabTabId = "simulators" | "worksheets" | "data" | "embed" | "suite";

const TABS: ReadonlyArray<{ id: LabTabId; label: string }> = [
  { id: "simulators", label: "Virtual Simulators" },
  { id: "worksheets", label: "Worksheet PDF" },
  { id: "data", label: "Data & Export" },
  { id: "embed", label: "Embed Widget" },
  { id: "suite", label: "Full Lab Suite" },
];

export function ExperimentLabTabs() {
  const [active, setActive] = useState<LabTabId>("simulators");

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Experiment Lab Tools"
        className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2"
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            onClick={() => setActive(tab.id)}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition ${
              active === tab.id
                ? "bg-sky-700 text-white shadow-sm"
                : "text-slate-700 hover:bg-white hover:text-slate-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {active === "simulators" && <VirtualLabSimulators />}
      {active === "worksheets" && <WorksheetGenerator />}
      {active === "data" && <DataImportExportAndSharePanel />}
      {active === "embed" && <EmbedCodeGenerator />}
      {active === "suite" && <ExperimentLabSuite />}
    </div>
  );
}
