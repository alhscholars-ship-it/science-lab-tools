import { ApkChooserTrigger } from '@/components/dual-mode/apk-chooser-trigger';
import { DualModeSwitcher } from '@/components/dual-mode/mode-switcher';

export default function DownloadsPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 px-4 py-10">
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
          <h2 className="text-lg font-semibold">Standard APK (Same Old)</h2>
          <p className="text-sm opacity-80">
            Lightweight TWA shell. Purani APK unchanged aur SHA-256 backup preserved.
          </p>
          <a
            href="/downloads/ScienceCalcHub.apk"
            download
            className="inline-block rounded-md border px-4 py-2 text-sm font-medium underline"
          >
            Download Standard APK
          </a>
        </section>

        <section className="rounded-2xl border p-5 space-y-3">
          <h2 className="text-lg font-semibold">Advance Offline APK</h2>
          <p className="text-sm opacity-80">
            327 calculators, Biology OS (108 calcs + 108 articles), formulas &amp; search offline. AI aur Lab Report offline notice ke sath.
          </p>
          <a
            href="/downloads/ScienceCalcHub-Advance.apk"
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
