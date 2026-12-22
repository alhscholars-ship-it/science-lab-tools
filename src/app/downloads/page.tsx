import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ApkChooserTrigger } from "@/components/dual-mode/apk-chooser-trigger";
import { DualModeSwitcher } from "@/components/dual-mode/mode-switcher";

export const metadata: Metadata = {
  title: "APK Downloads",
  description:
    "Download Standard TWA APK and Advance Offline APK for ScienceCalcHub with calculators, Biology OS, and formulas.",
  alternates: { canonical: "/downloads" },
  openGraph: {
    title: `APK Downloads | ${siteConfig.name}`,
    description: "Download Standard TWA APK and Advance Offline APK for ScienceCalcHub.",
    type: "website",
    url: "/downloads",
  },
};

interface ReleaseChannel {
  mode: string;
  version: string;
  versionCode: number;
  channel: string;
  sha256: string;
  sizeBytes: number;
  downloadUrl: string;
  changelog: string;
}

interface ReleasesManifest {
  packageName: string;
  generatedAt: string;
  channels: {
    standard: ReleaseChannel;
    advance: ReleaseChannel;
  };
}

function readReleasesManifest(): ReleasesManifest {
  const manifestPath = path.join(process.cwd(), "public/downloads/releases.json");
  const raw = fs.readFileSync(manifestPath, "utf8");
  return JSON.parse(raw) as ReleasesManifest;
}

function formatMb(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function DownloadsPage() {
  const manifest = readReleasesManifest();
  const { standard, advance } = manifest.channels;

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "APK Downloads",
            url: `${siteConfig.url}/downloads`,
          }),
        }}
      />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">ALH Science Hub — APK Downloads</h1>
          <p className="text-sm opacity-80">
            Purani Standard APK aur nayi Advance Offline APK dono alag-alag yahan se download karein.
          </p>
        </div>
        <ApkChooserTrigger label="Open APK Chooser" />
      </div>

      <DualModeSwitcher />

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border p-5 space-y-3">
          <h2 className="text-lg font-semibold">Standard APK</h2>
          <p className="text-sm opacity-80">{standard.changelog}</p>
          <p className="text-xs opacity-75">
            v{standard.version} (build {standard.versionCode}) · {formatMb(standard.sizeBytes)} · SHA-256{" "}
            <code>{standard.sha256.slice(0, 12)}…</code>
          </p>
          <a
            href={standard.downloadUrl}
            download
            className="inline-block rounded-md border px-4 py-2 text-sm font-medium underline"
          >
            Download Standard APK
          </a>
        </section>

        <section className="rounded-2xl border p-5 space-y-3">
          <h2 className="text-lg font-semibold">Advance Offline APK</h2>
          <p className="text-sm opacity-80">{advance.changelog}</p>
          <p className="text-xs opacity-75">
            v{advance.version} (build {advance.versionCode}) · {formatMb(advance.sizeBytes)} · SHA-256{" "}
            <code>{advance.sha256.slice(0, 12)}…</code>
          </p>
          <a
            href={advance.downloadUrl}
            download
            className="inline-block rounded-md border px-4 py-2 text-sm font-medium underline"
          >
            Download Advance APK
          </a>
        </section>
      </div>
    </main>
  );
}
