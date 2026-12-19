export type AppMode = 'standard-lite' | 'advance-offline';

export interface ReleaseChannelEntry {
  mode: AppMode;
  version: string;
  versionCode: number;
  channel: string;
  minSupportedVersion: string;
  sha256: string | null;
  sizeBytes: number;
  downloadUrl: string;
  changelog: string;
}

export interface ReleasesManifest {
  packageName: string;
  generatedAt: string;
  offlineFallback: {
    aiDrawer: string;
    bundledCatalogs: string[];
  };
  channels: {
    standard?: ReleaseChannelEntry;
    advance?: ReleaseChannelEntry;
  };
}

export interface UpdateCheckResult {
  hasUpdate: boolean;
  requiresForceUpdate: boolean;
  target?: ReleaseChannelEntry;
}

const MODE_STORAGE_KEY = 'alh_science_hub_app_mode_v1';

export function getSavedAppMode(): AppMode | null {
  if (typeof window === 'undefined') return null;
  const val = window.localStorage.getItem(MODE_STORAGE_KEY);
  return val === 'advance-offline' || val === 'standard-lite' ? val : null;
}

export function saveAppMode(mode: AppMode): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(MODE_STORAGE_KEY, mode);
}

export async function fetchReleasesManifest(): Promise<ReleasesManifest | null> {
  try {
    const res = await fetch('/downloads/releases.json', { cache: 'no-store' });
    if (!res.ok) return null;
    return (await res.json()) as ReleasesManifest;
  } catch {
    return null;
  }
}

export function evaluateReleaseUpdate(
  manifest: ReleasesManifest,
  mode: AppMode,
  currentVersionCode: number,
  currentVersion = '0.1.0',
): UpdateCheckResult {
  const target = mode === 'advance-offline' ? manifest.channels.advance : manifest.channels.standard;
  if (!target) {
    return { hasUpdate: false, requiresForceUpdate: false };
  }
  const hasUpdate = target.versionCode > currentVersionCode;
  const requiresForceUpdate =
    target.minSupportedVersion.localeCompare(currentVersion, undefined, { numeric: true }) > 0;
  return { hasUpdate, requiresForceUpdate, target };
}

export function getOfflineAiFallbackMessage(): string {
  return 'Offline Mode: Live cloud AI routes unavailable hain. Bundled calculators, Biology OS (108 calcs + 108 articles), formulas, aur local search offline kaam kar rahe hain.';
}
