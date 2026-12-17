"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const SYSTEM_MODULES = [
  { label: "Calculators", href: "/calculators", match: "/calculators" },
  { label: "Formulas", href: "/formulas", match: "/formulas" },
  { label: "Write Report", href: "/lab-reports/how-to-write-a-lab-report", match: "/lab-reports/how-to-write-a-lab-report" },
  { label: "Studio", href: "/studio", match: "/studio" },
  { label: "Lab Report & PDF", href: "/templates/printable-lab-report-template", match: "/templates" },
] as const;

export function PlatformSystemStrip() {
  const pathname = usePathname() || "/";

  return (
    <div
      aria-label="Unified science platform modules"
      className="border-b border-white/10 bg-[#070b18]/80 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 overflow-x-auto px-3 py-1.5 sm:px-6">
        <div className="flex shrink-0 items-center gap-2 font-mono text-[10px] tracking-widest text-cyan-300/80 uppercase">
          <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]" />
          <span>Science System</span>
        </div>

        <nav className="flex items-center gap-1.5 text-[11px] font-semibold">
          {SYSTEM_MODULES.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.match !== "/lab-reports/how-to-write-a-lab-report" &&
                pathname.startsWith(item.match));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-md border px-2.5 py-1 transition ${
                  isActive
                    ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.16)]"
                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-violet-400/40 hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export default PlatformSystemStrip;
