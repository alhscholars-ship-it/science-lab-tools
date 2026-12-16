"use client";

import React from "react";

export function ApkTopBarButton({ className = "" }: { className?: string }) {
return (
<a
  href="/downloads/ScienceCalcHub.apk"
  download="ScienceCalcHub.apk"
  aria-label="Download ScienceCalcHub APK"
  className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-cyan-400/45 bg-gradient-to-r from-violet-600/35 via-fuchsia-500/25 to-cyan-500/35 px-2.5 py-1.5 font-mono text-[11px] font-extrabold text-cyan-100 shadow-sm shadow-cyan-500/20 transition hover:border-cyan-300 hover:text-white ${className}`}
>
  <svg
    viewBox="0 0 24 24"
    className="h-3.5 w-3.5 text-emerald-300"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 10a7 7 0 0 1 14 0v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-5Z" />
    <path d="m8.5 5.5-2-2.5M15.5 5.5l2-2.5" />
    <path d="M12 10v5M9.5 12.5 12 15l2.5-2.5" />
  </svg>
  <span>APK</span>
</a>
);
}

export default ApkTopBarButton;
