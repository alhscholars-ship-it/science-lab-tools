"use client";

import React, { useEffect, useRef, useState } from "react";

type LangMode = "en" | "ur";

type AiMessage = {
  id: string;
  role: "user" | "ai";
  text: string;
  formula?: string;
  example?: string;
  imageName?: string;
  imageDataUrl?: string;
};

const HISTORY_STORAGE_KEY = "ask_science_ai_drawer_history_v1";

const SAMPLES_DISABLED = [
  {
    id: "molarity",
    label: "Molarity (0.5 mol / 0.25 L)",
    q: "Calculate molarity for 0.5 mol solute in 0.25 L solution with formula, steps, and SI unit check."
  },
  {
    id: "projectile",
    label: "Projectile Range (v=20 m/s, θ=45°)",
    q: "Find horizontal range for v = 20 m/s at 45 degrees with g = 9.81 m/s^2 and show step-by-step reasoning."
  },
  {
    id: "newton",
    label: "Force (m=12 kg, a=3.5 m/s²)",
    q: "Explain Newton second law force calculation for m = 12 kg and a = 3.5 m/s^2 with real lab example."
  }
];

function formatApiReply(data: unknown): {
  text: string;
  formula?: string;
  example?: string;
} {
  if (!data || typeof data !== "object") {
    return { text: "No structured response returned from AI engine." };
  }
  const record = data as Record<string, unknown>;
  const intro = typeof record.introduction === "string" ? record.introduction.trim() : "";
  const explanation = typeof record.explanation === "string" ? record.explanation.trim() : "";
  const formula = typeof record.formula === "string" ? record.formula.trim() : undefined;
  const example = typeof record.example === "string" ? record.example.trim() : undefined;
  const learning = typeof record.learning === "string" ? record.learning.trim() : "";

  const parts = [intro, explanation, learning].filter(Boolean);
  return {
    text: parts.join("\n\n") || "Response received from ASK AI.",
    formula,
    example
  };
}

export default function AskScienceAiDrawer({
  open,
  onClose,
  initialPrompt
}: {
  open: boolean;
  onClose: () => void;
  initialPrompt?: string;
}) {
  const [lang, setLang] = useState<LangMode>("ur");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<{
    name: string;
    mimeType: string;
    dataUrl: string;
  } | null>(null);
  const welcomeMsg: AiMessage = {
    id: "welcome-ask-ai",
    role: "ai",
    text: "What could I help in science today?"
  };

  const [messages, setMessages] = useState<AiMessage[]>(() => {
    if (typeof window === "undefined") return [welcomeMsg];
    try {
      const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
      if (!raw) return [welcomeMsg];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : [welcomeMsg];
    } catch {
      return [welcomeMsg];
    }
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      // ignore storage quota errors
    }
  }, [messages]);

  type HistorySession = { id: string; title: string; updatedAt: number; messages: AiMessage[] };
  const SESSIONS_KEY = "ask_science_ai_sessions_v1";
  const [historyItems, setHistoryItems] = useState<HistorySession[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(SESSIONS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.slice(0, 12) : [];
    } catch {
      return [];
    }
  });

  const persistSessions = (items: HistorySession[]) => {
    setHistoryItems(items);
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(SESSIONS_KEY, JSON.stringify(items.slice(0, 12)));
    } catch {}
  };

  const archiveCurrentSession = () => {
    const userPrompts = messages.filter((m) => m.role === "user");
    if (userPrompts.length === 0) return;
    const firstTitle = userPrompts[0].text.trim().slice(0, 42) || "Science Chat";
    const session: HistorySession = {
      id: `sess-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: firstTitle,
      updatedAt: Date.now(),
      messages,
    };
    persistSessions([session, ...historyItems.filter((h) => h.title !== firstTitle)].slice(0, 12));
  };

  const handleNewChat = () => {
    archiveCurrentSession();
    setErrorMsg(null);
    setSelectedImage(null);
    setInput("");
    setMessages([
      {
        id: "welcome-ask-ai",
        role: "ai",
        text: "What could I help in science today?"
      }
    ]);
  };

  const handleDeleteHistory = () => {
    setErrorMsg(null);
    setSelectedImage(null);
    setInput("");
    persistSessions([]);
    setMessages([
      {
        id: "welcome-ask-ai",
        role: "ai",
        text: "What could I help in science today?"
      }
    ]);
  };

  const handleDeleteSingleHistory = (id: string) => {
    const next = historyItems.filter((item) => item.id !== id);
    persistSessions(next);
  };

  const handleClearCurrentChat = () => {
    setErrorMsg(null);
    setSelectedImage(null);
    setInput("");
    setMessages([welcomeMsg]);
  };

  const handleSelectHistory = (item: HistorySession) => {
    setErrorMsg(null);
    setMessages(item.messages);
  };

  const liveUserPrompts = messages.filter((m) => m.role === "user");

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open && initialPrompt && initialPrompt.trim()) {
      setInput(initialPrompt.trim());
    }
  }, [open, initialPrompt]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Sirf image file (PNG, JPG, WEBP, GIF) attach karein.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setErrorMsg(null);
        setSelectedImage({
          name: file.name,
          mimeType: file.type,
          dataUrl: reader.result
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const sendPrompt = async (rawText: string) => {
    const clean = rawText.trim();
    if ((!clean && !selectedImage) || loading) return;

    const activeImg = selectedImage;
    const promptToSend =
      clean ||
      (lang === "ur"
        ? `Is photo (${activeImg?.name || "image"}) ko Roman Urdu mein analyze aur explain karein.`
        : `Analyze and explain this uploaded image (${activeImg?.name || "image"}).`);

    const userMsg: AiMessage = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: "user",
      text: clean || `Attached image: ${activeImg?.name}`,
      imageName: activeImg?.name,
      imageDataUrl: activeImg?.dataUrl
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setSelectedImage(null);
    setErrorMsg(null);
    setLoading(true);

    try {
      const conversationPayload = nextMessages.slice(-8).map((m) => ({
        role: m.role === "ai" ? "assistant" : "user",
        content: m.text,
        imageName: m.imageName,
        imageDataUrl: m.imageDataUrl
      }));

      const localizedQuestion =
        lang === "ur" && !/\b(roman urdu|urdu|samjhao|btao|batao|kya|kia)\b/i.test(promptToSend)
          ? `${promptToSend} (Respond clearly in clear Roman Urdu with step-by-step science reasoning)`
          : promptToSend;

      const res = await fetch("/api/ai-tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: localizedQuestion,
          conversation: conversationPayload,
          image: activeImg
            ? {
                name: activeImg.name,
                mimeType: activeImg.mimeType,
                dataUrl: activeImg.dataUrl
              }
            : undefined
        })
      });

      const json = await res.json();
      if (!res.ok || !json?.success || !json?.data) {
        throw new Error(typeof json?.error === "string" ? json.error : "AI response failed.");
      }

      const formatted = formatApiReply(json.data);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: "ai",
          text: formatted.text,
          formula: formatted.formula,
          example: formatted.example
        }
      ]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "ASK AI se rabta nahi ho saka.";
      setErrorMsg(msg);
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "ai",
          text: `⚠️ ${msg}`
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-xl flex-col border-l border-cyan-400/30 bg-[#080d1a] text-slate-100 shadow-2xl shadow-cyan-950/60">
        <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#111833] via-[#0c1327] to-[#081524] px-5 py-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-sm font-black tracking-wider text-white uppercase">ASK AI</span>
              <span className="rounded border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                LIVE ENGINE
              </span>
            </div>
            <div className="mt-0.5 text-xs text-slate-400">
              Gemini Science Brain • Step-by-Step Solver • Vision Lab
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "ur" ? "en" : "ur")}
              className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
            >
              {lang === "ur" ? "Roman Urdu" : "English"}
            </button>
            <button
              type="button"
              onClick={handleNewChat}
              className="rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-1.5 text-xs font-semibold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-500/20"
            >
              New Chat
            </button>
            <button
              type="button"
              onClick={handleDeleteHistory}
              className="rounded-lg border border-rose-400/35 bg-rose-500/10 px-2.5 py-1.5 text-xs font-semibold text-rose-200 transition hover:border-rose-400 hover:bg-rose-500/20"
            >
              Delete History
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close ASK AI"
              title="Close"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:border-rose-400/50 hover:bg-rose-500/15 hover:text-rose-200"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>



        <div className="border-b border-white/10 bg-[#070b16] px-5 py-2.5">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-cyan-300/90">
            <span>History</span>
            <span className="text-[10px] text-slate-400">
              {historyItems.length + (liveUserPrompts.length > 0 ? 1 : 0)} saved
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {liveUserPrompts.length > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-1 text-xs text-cyan-200">
                <span>Current: {liveUserPrompts[0].text.slice(0, 28)}</span>
                <button
                  type="button"
                  onClick={handleClearCurrentChat}
                  aria-label="Close current chat"
                  title="Close current chat"
                  className="inline-flex h-4 w-4 items-center justify-center rounded text-[11px] text-cyan-200/80 transition hover:bg-rose-500/20 hover:text-rose-200"
                >
                  ✕
                </button>
              </span>
            )}
            {historyItems.map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300 transition hover:border-cyan-400/45"
              >
                <button
                  type="button"
                  onClick={() => handleSelectHistory(item)}
                  className="text-left transition hover:text-cyan-200"
                >
                  {item.title}
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteSingleHistory(item.id)}
                  aria-label={`Delete ${item.title}`}
                  title="Delete this chat"
                  className="inline-flex h-4 w-4 items-center justify-center rounded text-[11px] text-slate-400 transition hover:bg-rose-500/20 hover:text-rose-200"
                >
                  ✕
                </button>
              </span>
            ))}
            {historyItems.length === 0 && liveUserPrompts.length === 0 && (
              <span className="text-xs text-slate-500">No saved chats yet — start asking below.</span>
            )}
          </div>
        </div>

        <div className="flex-1 space-y-3.5 overflow-y-auto px-5 py-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={
                m.id === "welcome-ask-ai"
                  ? "mx-auto my-6 max-w-xl px-2 text-center"
                  : `max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                      m.role === "user"
                        ? "ml-auto border border-violet-400/35 bg-gradient-to-br from-violet-600/35 to-cyan-600/20 text-white"
                        : "border border-white/10 bg-[#0e1529] text-slate-200"
                    }`
              }
            >
              {m.imageDataUrl && (
                <div className="mb-2">
                  <img
                    src={m.imageDataUrl}
                    alt={m.imageName || "Uploaded science image"}
                    className="max-h-44 rounded-xl border border-white/15 object-contain"
                  />
                </div>
              )}
              {m.id === "welcome-ask-ai" ? (<h2 className="bg-gradient-to-r from-white via-cyan-100 to-violet-200 bg-clip-text text-2xl font-bold leading-snug tracking-tight text-transparent sm:text-3xl">{m.text}</h2>) : (<div>{m.text}</div>)}
              {m.formula && (
                <div className="mt-2.5 rounded-xl border border-cyan-400/25 bg-[#070b14] px-3 py-2 font-mono text-xs text-cyan-300">
                  Formula: {m.formula}
                </div>
              )}
              {m.example && (
                <div className="mt-2 rounded-xl border border-emerald-400/20 bg-emerald-950/20 px-3 py-2 text-xs text-emerald-200">
                  Example: {m.example}
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="inline-flex items-center gap-2 rounded-2xl border border-cyan-400/20 bg-[#0e1529] px-4 py-2.5 text-xs font-medium text-cyan-300">
              <span className="h-2 w-2 animate-ping rounded-full bg-cyan-400" />
              Thinking...
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-950/30 px-3 py-2 text-xs text-rose-200">
              {errorMsg}
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {selectedImage && (
          <div className="flex items-center justify-between border-t border-white/10 bg-[#0b1224] px-5 py-2 text-xs text-cyan-200">
            <span className="truncate">📎 {selectedImage.name}</span>
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="ml-3 text-rose-300 hover:underline"
            >
              Remove
            </button>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendPrompt(input);
          }}
          className="flex items-center gap-2 border-t border-white/10 bg-[#060913] p-4"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Attach science diagram or lab photo"
            className="rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-semibold text-cyan-200 transition hover:border-cyan-400/40"
          >
            📷
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              lang === "ur"
                ? "ASK AI mein sawal, numerical ya concept likhein..."
                : "Ask ASK AI any formula, numerical, or lab question..."
            }
            className="flex-1 rounded-xl border border-white/15 bg-[#0e1529] px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110 disabled:opacity-50"
          >
            {loading ? "..." : "ASK AI"}
          </button>
        </form>
      </div>
    </div>
  );
}
