'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import {
  type AppMode,
  type ReleasesManifest,
  type UpdateCheckResult,
  evaluateReleaseUpdate,
  fetchReleasesManifest,
  getOfflineAiFallbackMessage,
  getSavedAppMode,
  saveAppMode,
} from '@/lib/dual-mode/release-client';

const CURRENT_VERSION_CODE = 1;
const CURRENT_VERSION = '0.1.0';
const MODE_EVENT = 'alh-science-hub-mode-change';

function subscribeMode(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener('storage', handler);
  window.addEventListener(MODE_EVENT, handler);
  return () => {
    window.removeEventListener('storage', handler);
    window.removeEventListener(MODE_EVENT, handler);
  };
}

function getModeSnapshot(): AppMode {
  return getSavedAppMode() ?? 'standard-lite';
}

function subscribeOnlineStatus(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('online', callback);
  window.addEventListener('offline', callback);
  return () => {
    window.removeEventListener('online', callback);
    window.removeEventListener('offline', callback);
  };
}

function getOfflineSnapshot(): boolean {
  if (typeof navigator === 'undefined') return false;
  return !navigator.onLine;
}

export function DualModeSwitcher() {
  const rawMode = useSyncExternalStore(subscribeMode, getModeSnapshot, () => 'standard-lite' as AppMode);
  const mode: AppMode = rawMode === 'advance-offline' ? 'advance-offline' : 'standard-lite';
  const isOffline = useSyncExternalStore(subscribeOnlineStatus, getOfflineSnapshot, () => false);
  const [manifest, setManifest] = useState<ReleasesManifest | null>(null);
  const [updateInfo, setUpdateInfo] = useState<UpdateCheckResult | null>(null);

  useEffect(() => {
    let active = true;
    fetchReleasesManifest().then((m) => {
      if (!active || !m) return;
      setManifest(m);
      setUpdateInfo(evaluateReleaseUpdate(m, mode, CURRENT_VERSION_CODE, CURRENT_VERSION));
    });
    return () => {
      active = false;
    };
  }, [mode]);

  const chooseMode = (next: AppMode) => {
    saveAppMode(next);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event(MODE_EVENT));
    }
    if (manifest) {
      setUpdateInfo(evaluateReleaseUpdate(manifest, next, CURRENT_VERSION_CODE, CURRENT_VERSION));
    }
  };

  const activeEntry =
    mode === 'advance-offline' ? manifest?.channels?.advance : manifest?.channels?.standard;

  return (
    <section aria-label="Dual-Mode APK & Offline Switcher" className="rounded-xl border p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold">ALH Science Hub — Dual-Mode</h2>
          <p className="text-xs opacity-80">
            Active: <strong>{mode === 'advance-offline' ? 'Advance Offline' : 'Standard / Online-Lite'}</strong>
            {activeEntry ? ` · v${activeEntry.version} (#${activeEntry.versionCode})` : ''}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => chooseMode('standard-lite')}
            className="rounded-md border px-3 py-1.5 text-xs font-medium"
          >
            Standard / Online-Lite
          </button>
          <button
            type="button"
            onClick={() => chooseMode('advance-offline')}
            className="rounded-md border px-3 py-1.5 text-xs font-medium"
          >
            Advance Offline
          </button>
        </div>
      </div>

      {updateInfo?.hasUpdate && updateInfo.target && (
        <div role="alert" className="rounded-md border px-3 py-2 text-xs space-y-1">
          <p className="font-medium">
            {updateInfo.requiresForceUpdate ? 'Required Update Available' : 'Update Available'}: v
            {updateInfo.target.version} (#{updateInfo.target.versionCode})
          </p>
          <p>{updateInfo.target.changelog}</p>
          <a href={updateInfo.target.downloadUrl} className="underline">
            Download Verified Package ({updateInfo.target.downloadUrl})
          </a>
        </div>
      )}

      {activeEntry?.downloadUrl && (
        <p className="text-xs">
          Package: <a href={activeEntry.downloadUrl} className="underline">{activeEntry.downloadUrl}</a>
          {activeEntry.sha256 ? ` · SHA-256: ${activeEntry.sha256.slice(0, 16)}…` : ''}
        </p>
      )}

      {isOffline && (
        <p role="status" className="rounded-md border px-3 py-2 text-xs">
          {getOfflineAiFallbackMessage()}
        </p>
      )}
    </section>
  );
}
