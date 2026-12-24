"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { SectionIcon, type SectionIconKey } from "@/components/layout/section-icons";

function ToroidalBrandMark() {
  return (
    <span className="toroidal-brand-badge" aria-hidden="true">
      <svg className="toroidal-brand-svg" viewBox="0 0 36 36" fill="none">
        <defs>
          <linearGradient id="toroidalCyanViolet" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="55%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#d946ef" />
          </linearGradient>
        </defs>
        <g className="toroidal-layer-outer">
          <circle cx="18" cy="18" r="14.5" stroke="url(#toroidalCyanViolet)" strokeWidth="1.6" strokeDasharray="6 4" />
          <path d="M18 2.2L20.2 5.4H15.8L18 2.2Z" fill="#22d3ee" />
          <path d="M18 33.8L15.8 30.6H20.2L18 33.8Z" fill="#d946ef" />
        </g>
        <g className="toroidal-layer-torus">
          <ellipse cx="18" cy="18" rx="11.5" ry="5.6" stroke="#38bdf8" strokeWidth="1.6" />
          <ellipse cx="18" cy="18" rx="11.5" ry="5.6" transform="rotate(60 18 18)" stroke="#a855f7" strokeWidth="1.5" />
          <ellipse cx="18" cy="18" rx="11.5" ry="5.6" transform="rotate(-60 18 18)" stroke="#67e8f9" strokeWidth="1.5" />
        </g>
        <g className="toroidal-layer-core">
          <circle cx="18" cy="18" r="3.6" fill="#091022" stroke="#67e8f9" strokeWidth="1.5" />
          <circle cx="18" cy="18" r="1.5" fill="#e879f9" />
        </g>
      </svg>
    </span>
  );
}

function resolveCategoryIcon(href: string): SectionIconKey {
  if (href.includes("calculators") || href.includes("calculate")) return "calculators";
  if (href.includes("formulas")) return "formulas";
  if (href.includes("lab-reports") || href.includes("report")) return "reports";
  if (href.includes("experiment")) return "experiments";
  if (href.includes("studio")) return "studio";
  if (href.includes("biology")) return "biology";
  if (href.includes("template")) return "templates";
  if (href.includes("download")) return "downloads";
  return "guides";
}

export function SiteHeader() {
  const cats = Array.isArray(siteConfig.categories) ? siteConfig.categories : [];

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-400/15 bg-[#050812]/90 text-[#f8fafc] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap">
          <ToroidalBrandMark />
          <span className="flex flex-col leading-tight whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold tracking-tight text-white whitespace-nowrap">
              <span>ALH Science Hub</span>
              <span className="hidden md:inline-block rounded border border-cyan-400/30 bg-cyan-400/10 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-cyan-200">
                ALH
              </span>
            </span>
            <span className="hidden sm:block font-mono text-[10px] tracking-widest text-cyan-300/85 uppercase whitespace-nowrap">
              Command • Calculate • Verify
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-2 text-[11px] font-semibold text-slate-200 lg:flex"
        >
          {cats.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/5 bg-white/[0.02] px-2.5 py-1.5 transition hover:border-cyan-400/35 hover:bg-cyan-400/10 hover:text-cyan-200"
            >
              <SectionIcon name={resolveCategoryIcon(cat.href)} className="h-3.5 w-3.5 text-cyan-300/80" />
              <span>{cat.name}</span>
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/search"
            className="whitespace-nowrap rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 sm:px-3.5 py-1.5 text-xs font-bold text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-400/20"
          >
            <span className="inline-flex items-center gap-1.5">
              <SectionIcon name="search" className="h-3.5 w-3.5" framed={false} />
              <span>Search Tools</span>
            </span>
          </Link>

          <a
            href="/downloads"
            aria-label="Download ScienceCalcHub APK"
            className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border border-cyan-400/45 bg-gradient-to-r from-violet-600/35 via-fuchsia-500/25 to-cyan-500/35 px-2.5 py-1.5 font-mono text-[11px] font-extrabold text-cyan-100 shadow-sm shadow-cyan-500/20 transition hover:border-cyan-300 hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-emerald-300" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 10a7 7 0 0 1 14 0v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-5Z" /><path d="m8.5 5.5-2-2.5M15.5 5.5l2-2.5" /><path d="M12 10v5M9.5 12.5 12 15l2.5-2.5" /></svg>
            <span>APK</span>
          </a>

          <details className="mobile-navigation" aria-label="Mobile navigation">
            <summary>Menu</summary>
            <div className="fixed inset-x-0 top-16 z-50 border-t border-white/10 bg-[#090e1c] px-4 py-4 lg:hidden">
              <div className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-200">
                {cats.map((cat) => (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2"
                  >
                    <SectionIcon name={resolveCategoryIcon(cat.href)} className="h-3.5 w-3.5 text-cyan-300/80" />
                    <span>{cat.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
