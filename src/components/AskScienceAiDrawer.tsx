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

const SAMPLES = [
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
  const [messages, setMessages] = useState<AiMessage[]>([
    {
      id: "welcome-ask-ai",
      role: "ai",
      text: "Salam boss! ASK AI live hai (Gemini Science Brain + Formula & Lab Engine). Koi bhi science numerical, concept, equation ya lab photo bhejein — step-by-step real jawab milega."
    }
  ]);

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
              onClick={onClose}
              className="rounded-lg border border-white/15 px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10"
            >
              ESC
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-white/10 bg-[#060913] px-5 py-3">
          {SAMPLES.map((s) => (
            <button
              key={s.id}
              type="button"
              disabled={loading}
              onClick={() => sendPrompt(s.q)}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200 disabled:opacity-50"
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex-1 space-y-3.5 overflow-y-auto px-5 py-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                m.role === "user"
                  ? "ml-auto border border-violet-400/35 bg-gradient-to-br from-violet-600/35 to-cyan-600/20 text-white"
                  : "border border-white/10 bg-[#0e1529] text-slate-200"
              }`}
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
              <div>{m.text}</div>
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
              ASK AI reasoning engine solve kar raha hai...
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
