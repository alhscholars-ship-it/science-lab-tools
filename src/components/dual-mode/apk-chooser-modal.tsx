'use client';

import { useEffect, useState } from 'react';
import { fetchReleasesManifest, type ReleasesManifest } from '@/lib/dual-mode/release-client';

interface ApkChooserModalProps {
  open: boolean;
  onClose: () => void;
}

export function ApkChooserModal({ open, onClose }: ApkChooserModalProps) {
  const [manifest, setManifest] = useState<ReleasesManifest | null>(null);

  useEffect(() => {
    if (!open) return;
    let active = true;
    fetchReleasesManifest().then((m) => {
      if (active && m) setManifest(m);
    });
    return () => {
      active = false;
    };
  }, [open]);

  if (!open) return null;

  const standard = manifest?.channels?.standard;
  const advance = manifest?.channels?.advance;

  return (
    <div role="dialog" aria-modal="true" aria-label="Choose APK Version" className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-xl rounded-2xl border bg-background p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">ALH Science Hub — APK Download</h2>
          <button type="button" onClick={onClose} className="rounded-md border px-2.5 py-1 text-xs">
            Close
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border p-3 space-y-2">
            <p className="text-sm font-semibold">Standard APK (Same Old)</p>
            <p className="text-xs opacity-80">Lightweight TWA shell. Purani APK unchanged aur SHA-256 preserved.</p>
            <a
              href={standard?.downloadUrl || '/downloads/ScienceCalcHub.apk'}
              download
              className="inline-block rounded-md border px-3 py-1.5 text-xs font-medium underline"
            >
              Download Standard APK
            </a>
          </div>

          <div className="rounded-xl border p-3 space-y-2">
            <p className="text-sm font-semibold">Advance Offline APK</p>
            <p className="text-xs opacity-80">327 tools, Biology OS (108 calcs + 108 articles), formulas &amp; search offline. AI/Lab Report offline notice ke sath.</p>
            {advance?.downloadUrl ? (
              <a
                href={advance.downloadUrl}
                download
                className="inline-block rounded-md border px-3 py-1.5 text-xs font-medium underline"
              >
                Download Advance APK
              </a>
            ) : (
              <span className="inline-block rounded-md border px-3 py-1.5 text-xs opacity-75">
                Building / Pending Manifest
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
