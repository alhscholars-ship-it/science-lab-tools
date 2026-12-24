"use client";

import dynamic from "next/dynamic";

const InteractiveLabSuiteClient = dynamic(
  () =>
    import("./interactive-lab-suite").then(
      (mod) => mod.InteractiveLabSuite,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-xl border border-slate-200/80 bg-white/70 p-4 text-sm text-slate-600">
        Loading interactive lab suite...
      </div>
    ),
  },
);

export function LazyInteractiveLabSuite({
  defaultMode = "experiment",
}: {
  defaultMode?: "experiment" | "report";
}) {
  return <InteractiveLabSuiteClient defaultMode={defaultMode} />;
}
