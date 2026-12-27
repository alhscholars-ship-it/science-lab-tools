"use client";

import { useState } from "react";

interface StarFeedbackWidgetProps {
  pageUrl?: string;
  totalTools: number;
}

interface StoredFeedback {
  userStar: number;
  comment: string;
  count: number;
  sum: number;
}

const STORAGE_KEY = "alh_search_star_feedback_v1";

function readInitialFeedback(): StoredFeedback {
  if (typeof window === "undefined") {
    return { userStar: 0, comment: "", count: 1, sum: 5 };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { userStar: 0, comment: "", count: 1, sum: 5 };
    const parsed = JSON.parse(raw) as Partial<StoredFeedback>;
    const count = typeof parsed.count === "number" && parsed.count > 0 ? parsed.count : 1;
    const sum = typeof parsed.sum === "number" && parsed.sum > 0 ? parsed.sum : 5;
    const userStar =
      typeof parsed.userStar === "number" && parsed.userStar >= 1 && parsed.userStar <= 5
        ? parsed.userStar
        : 0;
    const comment = typeof parsed.comment === "string" ? parsed.comment : "";
    return { userStar, comment, count, sum };
  } catch {
    return { userStar: 0, comment: "", count: 1, sum: 5 };
  }
}

export function StarFeedbackWidget({
  pageUrl = "https://sciencecalchub.com/search",
  totalTools,
}: StarFeedbackWidgetProps) {
  const [initial] = useState<StoredFeedback>(() => readInitialFeedback());
  const [selectedStar, setSelectedStar] = useState<number>(initial.userStar);
  const [hoverStar, setHoverStar] = useState<number>(0);
  const [comment, setComment] = useState(initial.comment);
  const [submitted, setSubmitted] = useState(false);
  const [stats, setStats] = useState<{ count: number; sum: number }>({
    count: initial.count,
    sum: initial.sum,
  });

  const averageRating = Number((stats.sum / Math.max(stats.count, 1)).toFixed(1));

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedStar < 1 || selectedStar > 5) return;

    const nextCount = stats.count + 1;
    const nextSum = stats.sum + selectedStar;
    const nextStats = { count: nextCount, sum: nextSum };

    setStats(nextStats);
    setSubmitted(true);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          userStar: selectedStar,
          comment: comment.trim(),
          count: nextCount,
          sum: nextSum,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ALH Science Hub — Search Science Lab Tools",
    url: pageUrl,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    description: `Search ${totalTools} science calculators, laboratory report guides, and printable templates.`,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: averageRating,
      ratingCount: stats.count,
      bestRating: 5,
      worstRating: 1,
    },
  };

  return (
    <section
      aria-labelledby="search-feedback-heading"
      className="rounded-2xl border border-fuchsia-400/25 bg-[#0b1124]/95 p-5 shadow-xl shadow-black/50 sm:p-6"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs font-bold tracking-widest text-fuchsia-300 uppercase">
            Feedback &amp; Google Schema
          </p>
          <h2 id="search-feedback-heading" className="mt-1 text-xl font-black text-white">
            Rate Science Lab Tools Search
          </h2>
        </div>
        <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2 font-mono text-xs font-bold text-amber-200">
          {averageRating.toFixed(1)} / 5.0 ({stats.count} {stats.count === 1 ? "rating" : "ratings"})
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div className="flex flex-wrap items-center gap-2" role="radiogroup" aria-label="5 star rating">
          {[1, 2, 3, 4, 5].map((star) => {
            const active = star <= (hoverStar || selectedStar);
            return (
              <button
                key={star}
                type="button"
                role="radio"
                aria-checked={selectedStar === star}
                aria-label={`${star} star${star > 1 ? "s" : ""}`}
                onMouseEnter={() => setHoverStar(star)}
                onMouseLeave={() => setHoverStar(0)}
                onClick={() => {
                  setSelectedStar(star);
                  setSubmitted(false);
                }}
                className={`flex h-11 w-11 items-center justify-center rounded-xl border text-xl transition ${
                  active
                    ? "border-amber-400 bg-amber-400/20 text-amber-300 shadow-md shadow-amber-500/20"
                    : "border-white/10 bg-[#060a15] text-slate-500 hover:border-amber-400/40 hover:text-amber-200"
                }`}
              >
                ★
              </button>
            );
          })}
        </div>

        <input
          type="text"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          maxLength={180}
          placeholder="Optional feedback (e.g., voice search found molarity fast)"
          className="w-full rounded-xl border border-white/15 bg-[#060a15] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-fuchsia-400"
        />

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={selectedStar < 1}
            className="rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 px-5 py-2.5 text-sm font-extrabold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Submit 5-Star Feedback
          </button>
          {submitted ? (
            <span className="font-mono text-xs font-bold text-emerald-300">
              Shukriya! Aapki {selectedStar}-star rating save ho gayi.
            </span>
          ) : null}
        </div>
      </form>
    </section>
  );
}
