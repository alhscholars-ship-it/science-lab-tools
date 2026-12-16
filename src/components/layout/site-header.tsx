"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  const cats = Array.isArray(siteConfig.categories) ? siteConfig.categories : [];

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-400/15 bg-[#050812]/90 text-[#f8fafc] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-400 text-sm font-black text-white shadow-lg shadow-violet-600/35">
            ALH
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight text-white">
              ALH Science Hub
            </span>
            <span className="block font-mono text-[10px] tracking-widest text-cyan-300/85 uppercase">
              Command • Calculate • Verify
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 text-xs font-semibold text-slate-300 lg:flex"
        >
          {cats.map((cat) => (
            <span key={cat.href} className="inline-flex items-center gap-2">
              <Link
                href={cat.href}
                className="transition hover:text-cyan-300"
              >
                {cat.name}
              </Link>
              {cat.href === "/templates" && (
                <a
                  href="/downloads/ScienceCalcHub.apk"
                  download="ScienceCalcHub.apk"
                  className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-gradient-to-r from-violet-600/30 via-fuchsia-500/25 to-cyan-500/30 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-cyan-200 shadow-sm shadow-cyan-500/20 transition hover:border-cyan-300 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-emerald-300" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 10a7 7 0 0 1 14 0v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-5Z" /><path d="m8.5 5.5-2-2.5M15.5 5.5l2-2.5" /><path d="M12 10v5M9.5 12.5 12 15l2.5-2.5" /></svg>
                  <span>APK</span>
                </a>
              )}
            </span>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/search"
            className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-bold text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-400/20"
          >
            Search Tools
          </Link>

          <a
            href="/downloads/ScienceCalcHub.apk"
            download="ScienceCalcHub.apk"
            className="inline-flex lg:hidden items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border border-cyan-400/40 bg-gradient-to-r from-violet-600/30 via-fuchsia-500/25 to-cyan-500/30 px-2.5 py-1.5 font-mono text-[11px] font-extrabold text-cyan-200 shadow-sm shadow-cyan-500/20 transition hover:border-cyan-300 hover:text-white"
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
                <a
                  href="/downloads/ScienceCalcHub.apk"
                  download="ScienceCalcHub.apk"
                  className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg border border-cyan-400/40 bg-gradient-to-r from-violet-600/30 via-fuchsia-500/25 to-cyan-500/30 px-3 py-2 font-mono text-xs font-extrabold text-cyan-200"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-emerald-300" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 10a7 7 0 0 1 14 0v5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-5Z" /><path d="m8.5 5.5-2-2.5M15.5 5.5l2-2.5" /><path d="M12 10v5M9.5 12.5 12 15l2.5-2.5" /></svg>
                  <span>Download APK (ScienceCalcHub.apk)</span>
                </a>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
