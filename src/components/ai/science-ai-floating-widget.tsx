"use client";

import React, { useState } from "react";
import AskScienceAiDrawer from "@/components/AskScienceAiDrawer";

export function ScienceAiFloatingWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open ASK AI"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/40 bg-gradient-to-r from-[#0c1326] via-[#111b38] to-[#080d1c] px-4 py-3 text-sm font-bold text-white shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition hover:scale-[1.02] hover:border-cyan-300/70 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 print:hidden"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 text-xs font-extrabold text-slate-950">
          AI
        </span>
        <span className="tracking-wide text-cyan-200">ASK AI</span>
      </button>

      <AskScienceAiDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}

export const ScienceAIFloatingWidget = ScienceAiFloatingWidget;

export default ScienceAiFloatingWidget;
