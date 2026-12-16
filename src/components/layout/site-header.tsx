"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ApkTopBarButton } from "@/components/pwa/apk-top-bar-button";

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
          {cat.href === "/templates" && <ApkTopBarButton />}
        </span>
      ))}
    </nav>

    <div className="flex items-center gap-2">
      <Link
        href="/search"
        className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-bold text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-400/20"
      >
        Search Tools
      </Link>

      <ApkTopBarButton className="lg:hidden" />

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
            <div className="col-span-2 flex justify-center pt-1">
              <ApkTopBarButton className="w-full justify-center py-2 text-xs" />
            </div>
          </div>
        </div>
      </details>
    </div>
  </div>
</header>
);
}

export default SiteHeader;
