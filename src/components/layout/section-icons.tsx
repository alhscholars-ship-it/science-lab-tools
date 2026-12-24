import React from "react";

export type SectionIconKey =
  | "calculators"
  | "formulas"
  | "reports"
  | "experiments"
  | "studio"
  | "biology"
  | "templates"
  | "downloads"
  | "apk"
  | "search"
  | "ai"
  | "guides";

const TONE: Record<SectionIconKey, string> = {
  calculators: "border-cyan-400/35 bg-cyan-400/12 text-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.22)]",
  formulas: "border-violet-400/35 bg-violet-400/12 text-violet-300 shadow-[0_0_10px_rgba(167,139,250,0.22)]",
  reports: "border-fuchsia-400/35 bg-fuchsia-400/12 text-fuchsia-300 shadow-[0_0_10px_rgba(232,121,249,0.22)]",
  experiments: "border-sky-400/35 bg-sky-400/12 text-sky-300 shadow-[0_0_10px_rgba(56,189,248,0.22)]",
  studio: "border-indigo-400/35 bg-indigo-400/12 text-indigo-300 shadow-[0_0_10px_rgba(129,140,248,0.22)]",
  biology: "border-emerald-400/40 bg-emerald-400/15 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.25)]",
  templates: "border-amber-400/35 bg-amber-400/12 text-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.2)]",
  downloads: "border-teal-400/35 bg-teal-400/12 text-teal-300 shadow-[0_0_10px_rgba(45,212,191,0.22)]",
  apk: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
  search: "border-cyan-300/35 bg-cyan-400/15 text-cyan-200",
  ai: "border-fuchsia-400/35 bg-fuchsia-500/15 text-fuchsia-200",
  guides: "border-sky-400/35 bg-sky-500/15 text-sky-200",
};

export function SectionIcon({
  name,
  className = "h-3.5 w-3.5",
  framed = true,
}: {
  name: SectionIconKey;
  className?: string;
  framed?: boolean;
}) {
  const glyph = (() => {
    switch (name) {
      case "calculators":
        return (
          <>
            <rect x="3.5" y="2.5" width="13" height="15" rx="2.2" />
            <circle cx="7.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
            <circle cx="10" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
            <circle cx="12.8" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
            <path d="M6.8 10.6h6.4M6.8 13.8h3.5M12.8 13.8h0.4" />
          </>
        );
      case "formulas":
        return (
          <>
            <path d="M15.8 4.2h-5.3L6.6 15.8" />
            <path d="M4.5 10.2h5.8" />
            <path d="m13.2 12.2 3.2 3.4M16.4 12.2l-3.2 3.4" />
          </>
        );
      case "reports":
        return (
          <>
            <path d="M11.6 2.5H6a1.6 1.6 0 0 0-1.6 1.6v11.8A1.6 1.6 0 0 0 6 17.5h8a1.6 1.6 0 0 0 1.6-1.6V6.8Z" />
            <path d="M11.6 2.5v4.3h4M7.3 10.5h5.4M7.3 13.6h3.4" />
          </>
        );
      case "experiments":
        return (
          <>
            <path d="M7.6 3h4.8M8.5 3v4.7L4.7 15a1.5 1.5 0 0 0 1.35 2.2h7.9A1.5 1.5 0 0 0 15.3 15L11.5 7.7V3" />
            <path d="M6.5 12.6h7" />
          </>
        );
      case "studio":
        return (
          <>
            <polygon points="10,3.2 15.8,6.6 15.8,13.4 10,16.8 4.2,13.4 4.2,6.6" />
            <circle cx="10" cy="10" r="2.1" />
          </>
        );
      case "biology":
        return (
          <>
            <path d="M6.8 3.2c0 3.7 6.4 3.7 6.4 7.4 0 2.6-1.7 4.6-3.2 6.2" />
            <path d="M13.2 3.2c0 3.7-6.4 3.7-6.4 7.4 0 2.6 1.7 4.6 3.2 6.2" />
            <path d="M8.1 6.9h3.8M8.1 13.1h3.8" />
          </>
        );
      case "templates":
        return (
          <>
            <rect x="3" y="3.5" width="14" height="13" rx="2" />
            <path d="M3 7.8h14M8.2 7.8v8.7" />
          </>
        );
      case "downloads":
        return (
          <>
            <path d="M10 3.2v9.6m0 0-3-3m3 3 3-3M4.2 16.4h11.6" />
          </>
        );
      case "apk":
        return (
          <>
            <rect x="5.5" y="2.5" width="9" height="15" rx="1.8" />
            <path d="M8.8 14.8h2.4M8 5.8h4" />
          </>
        );
      case "search":
        return (
          <>
            <circle cx="9.2" cy="9.2" r="5.2" />
            <path d="m13.2 13.2 3.6 3.6" />
          </>
        );
      case "ai":
        return (
          <>
            <path d="m10 2.8 1.6 4.4 4.4 1.6-4.4 1.6L10 14.8l-1.6-4.4L4 8.8l4.4-1.6L10 2.8Z" />
          </>
        );
      case "guides":
        return (
          <>
            <path d="M4 4.8A1.8 1.8 0 0 1 5.8 3H16v14H5.8A1.8 1.8 0 0 0 4 18.8V4.8Z" />
            <path d="M7.2 6.8h5.5M7.2 10h4" />
          </>
        );
    }
  })();

  const svg = (
    <svg
      viewBox="0 0 20 20"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {glyph}
    </svg>
  );

  if (!framed) return svg;

  return (
    <span
      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${TONE[name]}`}
      aria-hidden="true"
    >
      {svg}
    </span>
  );
}
