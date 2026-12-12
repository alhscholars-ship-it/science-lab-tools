"use client";
import React, { useState } from "react";

type LangMode = "en" | "ur";

const SAMPLES = [
  { id: "molarity", label: "Molarity (0.5 mol / 0.25 L)", q: "Calculate molarity for 0.5 mol solute in 0.25 L solution with formula and steps." },
  { id: "projectile", label: "Projectile Range (v=20 m/s, θ=45°)", q: "Find horizontal range for v = 20 m/s at 45 degrees with g = 9.81 m/s^2." },
  { id: "newton", label: "Force (m=12 kg, a=3.5 m/s²)", q: "Explain Newton second law force calculation for m = 12 kg and a = 3.5 m/s^2." }
];

function buildScienceReply(prompt: string, lang: LangMode) {
  const p = prompt.toLowerCase();
  if (p.includes("0.5") || p.includes("molarity")) {
    return lang === "ur"
      ? "Molarity ka formula M = n / V hai. Yahan n = 0.5 mol aur V = 0.25 L hai, is liye M = 0.5 / 0.25 = 2.00 mol/L (2.00 M) aata hai."
      : "Using M = n / V with n = 0.5 mol and V = 0.25 L gives M = 2.00 mol/L (2.00 M). Verify volume is strictly in liters before dividing.";
  }
  if (p.includes("20") || p.includes("projectile") || p.includes("range")) {
    return lang === "ur"
      ? "Horizontal range ka formula R = (v² sin 2θ) / g hai. v = 20 m/s, θ = 45° (sin 90° = 1) aur g = 9.81 m/s² rakhne par R = 400 / 9.81 ≈ 40.77 m aata hai."
      : "Range R = (v² sin 2θ) / g. With v = 20 m/s, θ = 45° (sin 90° = 1), and g = 9.81 m/s², R ≈ 40.77 m.";
  }
  return lang === "ur"
    ? "Newton ke doosre qanoon ke mutabiq F = m × a hota hai. Di gayi values ko SI units mein convert kar ke multiply karein aur final answer ke saath unit zaroor likhein."
    : "By Newton's second law, F = m × a. Convert all inputs to base SI units first, compute the product, and retain proper dimensional units.";
}

export default function AskScienceAiDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [lang, setLang] = useState<LangMode>("ur");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Salam boss! Main ALH Science AI hoon. Formula, numerical ya lab concept poochein — English ya Roman Urdu mein step-by-step jawab milega."
    }
  ]);

  if (!open) return null;

  const sendPrompt = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = buildScienceReply(clean, lang);
    setMessages((prev) => [...prev, { role: "user", text: clean }, { role: "ai", text: reply }]);
    setInput("");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-lg flex-col border-l border-cyan-400/20 bg-[#0b1020] text-slate-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div>
            <div className="text-sm font-bold tracking-wide text-white">Ask Science AI</div>
            <div className="text-xs text-cyan-300">Formula Engine • SI Unit Guard • Bilingual</div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "ur" ? "en" : "ur")}
              className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-400/20"
            >
              {lang === "ur" ? "Roman Urdu" : "English"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/15 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-white/10"
            >
              ESC
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-white/10 bg-[#070b14] px-5 py-3">
          {SAMPLES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => sendPrompt(s.q)}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200"
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                m.role === "user"
                  ? "ml-auto border border-violet-400/30 bg-violet-600/25 text-white"
                  : "border border-white/10 bg-[#121931] text-slate-200"
              }`}
            >
              {m.text}
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendPrompt(input);
          }}
          className="flex gap-2 border-t border-white/10 bg-[#070b14] p-4"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={lang === "ur" ? "Yahan science sawal ya numerical likhein..." : "Ask a formula, numerical, or lab step..."}
            className="flex-1 rounded-xl border border-white/15 bg-[#0f162a] px-3.5 py-2.5 text-sm text-white outline-none focus:border-cyan-400"
          />
          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white"
          >
            Solve
          </button>
        </form>
      </div>
    </div>
  );
}
