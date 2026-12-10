import Link from "next/link";

export function ApkDownloadIcon() {
  return (
    <Link
      href="/downloads/ScienceCalcHub.apk"
      download="ScienceCalcHub.apk"
      title="Download Android APK"
      aria-label="Download Android APK"
      className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1.5 text-xs font-medium text-indigo-200 transition hover:border-indigo-400/60 hover:bg-indigo-500/25"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 text-emerald-400"
        aria-hidden="true"
      >
        <path d="M12 3v12" />
        <path d="m7 10 5 5 5-5" />
        <path d="M5 21h14" />
      </svg>
      <span>APK</span>
    </Link>
  );
}
