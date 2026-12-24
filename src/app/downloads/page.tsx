import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ApkChooserTrigger } from "@/components/dual-mode/apk-chooser-trigger";
import { SectionIcon } from "@/components/layout/section-icons";

export const metadata: Metadata = {
  title: "APK Downloads",
  description:
    "Download the official Standard TWA APK for ScienceCalcHub to access 219+ science calculators, Biology OS tools, lab templates, and formulas.",
  alternates: { canonical: "/downloads" },
  openGraph: {
    title: `APK Downloads | ${siteConfig.name}`,
    description: "Download Standard TWA APK for ScienceCalcHub.",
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
  const { standard } = manifest.channels;

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-10 text-slate-100">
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

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cyan-400/25 bg-[#0a1024]/90 p-6 shadow-[0_0_30px_rgba(34,211,238,0.08)]">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-300">
            <SectionIcon name="apk" className="h-4 w-4" />
            <span>ALH Android Distribution</span>
          </div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            ALH Science Hub — APK Downloads
          </h1>
          <p className="text-sm text-slate-300">
            Verified Trusted Web Activity (TWA) build synced with {manifest.packageName}.
          </p>
        </div>
        <ApkChooserTrigger label="Open APK Chooser" />
      </div>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#090e1f] p-5 md:col-span-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="inline-flex items-center gap-2 text-lg font-semibold text-white">
              <SectionIcon name="downloads" className="h-5 w-5 text-emerald-300" />
              <span>Standard APK ({standard.channel})</span>
            </h2>
            <span className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
              v{standard.version} · #{standard.versionCode}
            </span>
          </div>

          <p className="mt-3 text-sm text-slate-300">{standard.changelog}</p>

          <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-xs">
            <div>
              <dt className="text-slate-400">Package ID</dt>
              <dd className="mt-0.5 font-mono text-cyan-200">{manifest.packageName}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Build Size</dt>
              <dd className="mt-0.5 font-mono text-white">{formatMb(standard.sizeBytes)}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-slate-400">SHA-256 Digest</dt>
              <dd className="mt-0.5 break-all font-mono text-[11px] text-slate-200">
                {standard.sha256}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={standard.downloadUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/60 bg-cyan-500/20 px-4 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-500/30"
            >
              <SectionIcon name="downloads" className="h-4 w-4" />
              <span>Download Standard APK</span>
            </a>
            <Link
              href="/lab-reports"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-violet-400/40"
            >
              <SectionIcon name="reports" className="h-4 w-4 text-fuchsia-300" />
              <span>Lab Reports &amp; PDF</span>
            </Link>
          </div>
        </div>

        <aside className="rounded-2xl border border-white/10 bg-[#090e1f] p-5 space-y-3">
          <h2 className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-violet-300">
            <SectionIcon name="studio" className="h-4 w-4" />
            <span>App Experience</span>
          </h2>
          <ul className="space-y-2.5 text-xs text-slate-300">
            <li className="flex items-start gap-2">
              <SectionIcon name="calculators" className="mt-0.5 h-3.5 w-3.5 text-cyan-300" />
              <span>Full-screen dark lab command deck with assetlinks verification.</span>
            </li>
            <li className="flex items-start gap-2">
              <SectionIcon name="biology" className="mt-0.5 h-3.5 w-3.5 text-emerald-300" />
              <span>Direct access to Biology OS, formulas, and printable templates.</span>
            </li>
            <li className="flex items-start gap-2">
              <SectionIcon name="ai" className="mt-0.5 h-3.5 w-3.5 text-fuchsia-300" />
              <span>Manifest synced: {new Date(manifest.generatedAt).toLocaleDateString()}</span>
            </li>
          </ul>
        </aside>
      </section>
    </main>
  );
}
