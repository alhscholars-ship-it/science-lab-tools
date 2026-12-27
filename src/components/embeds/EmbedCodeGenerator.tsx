"use client";

import React, { useMemo, useState } from "react";
import { buildCalculatorEmbedIframe } from "@/lib/embeds/embed-snippet";

const POPULAR_SLUGS: Array<{ slug: string; label: string }> = [
  { slug: "ohms-law-calculator", label: "Ohm's Law Calculator" },
  { slug: "projectile-motion-calculator", label: "Projectile Motion Calculator" },
  { slug: "simple-pendulum-calculator", label: "Simple Pendulum Calculator" },
  { slug: "ph-calculator", label: "pH Calculator" },
  { slug: "linear-regression-calculator", label: "Linear Regression Calculator" },
];

export function EmbedCodeGenerator() {
  const [slug, setSlug] = useState(POPULAR_SLUGS[0]?.slug ?? "ohms-law-calculator");
  const [height, setHeight] = useState(540);
  const [copied, setCopied] = useState(false);

  const selectedLabel =
    POPULAR_SLUGS.find((item) => item.slug === slug)?.label ?? "Science Calculator";

  const snippet = useMemo(
    () => buildCalculatorEmbedIframe(slug, selectedLabel, height),
    [slug, selectedLabel, height],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-label="Embeddable Calculator Widget Generator"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Embeddable Calculator Widgets
          </h2>
          <p className="text-sm text-slate-600">
            Generate a clean iframe embed with attribution link for blogs, LMS courses, and backlinks.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          {copied ? "Copied Embed Code" : "Copy Embed Code"}
        </button>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          <span className="font-medium text-slate-700">Calculator</span>
          <select
            value={slug}
            onChange={(e) => {
              setSlug(e.target.value);
              setCopied(false);
            }}
            className="mt-1 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
          >
            {POPULAR_SLUGS.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm">
          <span className="font-medium text-slate-700">Iframe Height: {height}px</span>
          <input
            type="range"
            min={360}
            max={900}
            step={20}
            value={height}
            onChange={(e) => {
              setHeight(Number(e.target.value));
              setCopied(false);
            }}
            className="mt-2 w-full"
          />
        </label>
      </div>

      <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-950 p-3 text-xs text-slate-100">
        <code>{snippet}</code>
      </pre>
    </section>
  );
}
