"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  const cats = Array.isArray(siteConfig.categories) ? siteConfig.categories : [];

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-400/15 bg-[#050812]/90 text-[#f8fafc] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6">
        <Link href="/" className="group flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-400 text-white shadow-lg shadow-violet-600/35 transition-transform duration-300 group-hover:scale-105">
            <svg
              viewBox="0 0 36 36"
              className="h-6 w-6 transition-transform duration-700 group-hover:rotate-90"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="18" cy="18" r="12.5" stroke="rgba(255,255,255,0.45)" strokeWidth="1.1" strokeDasharray="2.5 3.5" />
              <ellipse cx="18" cy="18" rx="11.5" ry="4.6" stroke="white" strokeWidth="1.5" transform="rotate(-28 18 18)" />
              <ellipse cx="18" cy="18" rx="11.5" ry="4.6" stroke="white" strokeWidth="1.5" transform="rotate(32 18 18)" />
              <circle cx="18" cy="18" r="3.1" fill="white" />
              <circle cx="28.8" cy="12.8" r="1.7" fill="#67e8f9" />
              <circle cx="7.4" cy="23.1" r="1.5" fill="#6ee7b7" />
              <path d="M18 2.5v2.2M18 31.3v2.2M2.5 18h2.2M31.3 18h2.2" stroke="#a5f3fc" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <span className="sr-only">ALH</span>
          </span>
          <span className="min-w-0 leading-tight">
            <span className="flex items-center gap-1.5 truncate text-xs sm:text-sm font-extrabold tracking-tight text-white">
              <span>ALH Science Hub</span>
              <span className="hidden md:inline-block rounded border border-cyan-400/30 bg-cyan-400/10 px-1.5 py-0.2 font-mono text-[9px] font-bold tracking-wider text-cyan-200">
                ALH
              </span>
            </span>
            <span className="hidden sm:block font-mono text-[10px] tracking-widest text-cyan-300/85 uppercase">
              Command • Calculate • Verify
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 text-xs font-semibold text-slate-300 lg:flex"
        >
          {cats.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="transition hover:text-cyan-300"
            >
              {cat.name}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/search"
            className="whitespace-nowrap rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 sm:px-3.5 py-1.5 text-xs font-bold text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-400/20"
          >
            Search Tools
          </Link>

          <a
            href="/downloads/ScienceCalcHub.apk"
            download="ScienceCalcHub.apk"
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
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2"
                  >
                    {cat.name}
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
