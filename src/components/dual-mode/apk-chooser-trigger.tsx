'use client';

import { useState } from 'react';
import { ApkChooserModal } from './apk-chooser-modal';

export function ApkChooserTrigger({ label = 'APK Options' }: { label?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-md border px-3 py-1.5 text-xs font-medium hover:opacity-90"
      >
        {label}
      </button>
      <ApkChooserModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
