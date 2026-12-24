"use client";

import React from "react";
import { SectionIcon } from "@/components/layout/section-icons";

interface ApkChooserModalProps {
  open: boolean;
  onClose: () => void;
  standard?: {
    version?: string;
    versionCode?: number;
    sizeBytes?: number;
    downloadUrl?: string;
    sha256?: string;
  };
}

export function ApkChooserModal({ open, onClose, standard }: ApkChooserModalProps) {
  if (!open) return null;

  const sizeMb = standard?.sizeBytes
    ? `${(standard.sizeBytes / (1024 * 1024)).toFixed(2)} MB`
    : "1.57 MB";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Download APK"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#03050d]/80 p-4 backdrop-blur-md"
    >
      <div className="w-full max-w-md space-y-4 rounded-2xl border border-cyan-400/30 bg-[#090e1f] p-6 text-slate-100 shadow-[0_0_40px_rgba(34,211,238,0.16)]">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-cyan-300">
              <SectionIcon name="apk" className="h-3.5 w-3.5" framed={false} />
              <span>Android TWA Build</span>
            </div>
            <h2 className="text-lg font-bold text-white">ALH Science Hub — APK Download</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-white">
              <SectionIcon name="downloads" className="h-3.5 w-3.5 text-emerald-300" framed={false} />
              <span>Standard APK</span>
            </p>
            <span className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
              v{standard?.version || "0.1.0"} · #{standard?.versionCode || 6}
            </span>
          </div>
          <p className="text-xs text-slate-300">
            Dark command-deck experience, verified assetlinks, and {sizeMb} lightweight footprint.
          </p>
          {standard?.sha256 ? (
            <p className="font-mono text-[10px] text-slate-400">
              SHA-256: {standard.sha256.slice(0, 16)}…
            </p>
          ) : null}
          <a
            href={standard?.downloadUrl || "/downloads/ScienceCalcHub.apk"}
            download
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/60 bg-cyan-500/20 px-4 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-500/30"
          >
            <SectionIcon name="downloads" className="h-4 w-4" framed={false} />
            <span>Download Standard APK</span>
          </a>
        </div>
      </div>
    </div>
  );
}
