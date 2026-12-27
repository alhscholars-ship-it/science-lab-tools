"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type SpeechRecognitionAlternativeLike = { transcript: string };
type SpeechRecognitionResultLike = { 0: SpeechRecognitionAlternativeLike; isFinal: boolean };
type SpeechRecognitionEventLike = { results: ArrayLike<SpeechRecognitionResultLike> };
type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

interface VoiceSearchFormProps {
  initialQuery: string;
  quickQueries: readonly string[];
}

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function VoiceSearchForm({ initialQuery, quickQueries }: VoiceSearchFormProps) {
  const [query, setQuery] = useState(initialQuery);
  const [listening, setListening] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  function toggleVoiceSearch() {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setVoiceStatus("Voice search is not supported in this browser.");
      return;
    }

    const recognition = new Ctor();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const last = event.results[event.results.length - 1];
      const transcript = last?.[0]?.transcript?.trim() ?? "";
      if (transcript) {
        setQuery(transcript);
        setVoiceStatus(last.isFinal ? `Heard: "${transcript}"` : "Listening...");
        if (last.isFinal) {
          setTimeout(() => {
            formRef.current?.requestSubmit();
          }, 150);
        }
      }
    };

    recognition.onerror = () => {
      setListening(false);
      setVoiceStatus("Mic permission denied or no speech detected.");
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
    setListening(true);
    setVoiceStatus("Speak now (e.g., molarity, density, ohm)...");
    recognition.start();
  }

  return (
    <form
      ref={formRef}
      className="rounded-2xl border border-cyan-400/25 bg-[#0b1124]/95 p-5 shadow-xl shadow-black/50 sm:p-6"
      action="/search"
      method="get"
      role="search"
    >
      <label
        htmlFor="site-search-query"
        className="block font-mono text-xs font-bold tracking-wider text-cyan-300 uppercase"
      >
        What do you need help with?
      </label>

      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex flex-1 items-center">
          <input
            id="site-search-query"
            name="q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try molarity, hypothesis, graphing, or percent error"
            maxLength={100}
            autoFocus
            className="w-full rounded-xl border border-white/15 bg-[#060a15] py-3 pr-12 pl-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
          />
          <button
            type="button"
            onClick={toggleVoiceSearch}
            aria-pressed={listening}
            aria-label={listening ? "Stop voice search" : "Search by voice"}
            title={listening ? "Stop listening" : "Bol kar search karein (Voice Search)"}
            className={`absolute right-2 flex h-9 w-9 items-center justify-center rounded-lg border transition ${
              listening
                ? "animate-pulse border-rose-400 bg-rose-500/20 text-rose-200"
                : "border-cyan-400/35 bg-cyan-500/10 text-cyan-200 hover:border-cyan-300 hover:bg-cyan-500/20"
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2">
              <rect x="9" y="2" width="6" height="11" rx="3" />
              <path d="M5 10a7 7 0 0 0 14 0" />
              <line x1="12" y1="19" x2="12" y2="22" />
            </svg>
          </button>
        </div>

        <button
          type="submit"
          className="rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-fuchsia-600/25 transition hover:brightness-110"
        >
          Search
        </button>
      </div>

      {voiceStatus ? (
        <p role="status" className="mt-2 font-mono text-xs text-cyan-300">
          {voiceStatus}
        </p>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
        <span className="font-mono text-[11px] text-slate-400">Quick queries:</span>
        {quickQueries.map((term) => (
          <Link
            key={term}
            href={`/search?q=${encodeURIComponent(term)}`}
            className="rounded-lg border border-white/10 bg-[#060a15] px-3 py-1 font-mono text-xs font-semibold text-cyan-200 transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
          >
            {term}
          </Link>
        ))}
      </div>
    </form>
  );
}
