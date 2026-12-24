"use client";

import React from "react";

export function PlatformSystemStrip() {
  return (
    <div
      aria-label="Science system status"
      className="border-b border-white/10 bg-[#070b18]/80 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center px-3 py-1.5 sm:px-6">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-cyan-300/85 uppercase">
          <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
          <span>Science System</span>
        </div>
      </div>
    </div>
  );
}

export default PlatformSystemStrip;
