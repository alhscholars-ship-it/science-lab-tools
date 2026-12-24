"use client";

import dynamic from "next/dynamic";

const PwaInstallBanner = dynamic(
  () =>
    import("@/components/pwa/pwa-install-banner").then(
      (mod) => mod.PwaInstallBanner,
    ),
  { ssr: false },
);

const ScienceAIFloatingWidget = dynamic(
  () =>
    import("@/components/ai/science-ai-floating-widget").then(
      (mod) => mod.ScienceAIFloatingWidget,
    ),
  { ssr: false },
);

export function DeferredShellWidgets() {
  return (
    <>
      <PwaInstallBanner />
      <ScienceAIFloatingWidget />
    </>
  );
}
