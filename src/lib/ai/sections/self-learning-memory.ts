import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { type SectionResponse, normalizeInput } from "./conversation-memory";

export type LearnedEntry = {
  id: string;
  question: string;
  normalized: string;
  keywords: string[];
  answerEn: string;
  answerUr: string;
  source: "user-taught" | "web-learned";
  hits: number;
  updatedAt: string;
};

const PRIMARY_STORE_PATH = path.join(process.cwd(), "data", "learned-knowledge.json");
const FALLBACK_STORE_PATH = path.join(os.tmpdir(), "science-lab-tools", "learned-knowledge.json");

const STOP_WORDS = new Set([
  "what", "is", "the", "a", "an", "of", "in", "on", "to", "for", "and", "or",
  "who", "where", "when", "why", "how", "tell", "me", "about", "kia", "kya",
  "hai", "hain", "kon", "kaun", "kahan", "kab", "kyun", "kaise", "baare", "bare",
  "baray", "me", "mein", "ka", "ki", "ke", "ko", "se", "btao", "batao", "do",
  "boss", "boos", "please", "plz", "yaad", "rakho", "learn", "remember",
]);

function extractKeywords(text: string): string[] {
  return normalizeInput(text)
    .split(" ")
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
}

function readStore(): LearnedEntry[] {
  try {
    const target = fs.existsSync(PRIMARY_STORE_PATH) ? PRIMARY_STORE_PATH : FALLBACK_STORE_PATH;
    if (!fs.existsSync(target)) return [];
    const raw = fs.readFileSync(target, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStore(entries: LearnedEntry[]): void {
  try {
    try {
      fs.mkdirSync(path.dirname(PRIMARY_STORE_PATH), { recursive: true });
      fs.writeFileSync(PRIMARY_STORE_PATH, JSON.stringify(entries, null, 2), "utf-8");
    } catch {
      fs.mkdirSync(path.dirname(FALLBACK_STORE_PATH), { recursive: true });
      fs.writeFileSync(FALLBACK_STORE_PATH, JSON.stringify(entries, null, 2), "utf-8");
    }
  } catch {
    // Ignore read-only filesystem environments gracefully
  }
}

export function saveLearnedKnowledge(params: {
  question: string;
  answerEn: string;
  answerUr: string;
  source: "user-taught" | "web-learned";
}): LearnedEntry {
  const entries = readStore();
  const norm = normalizeInput(params.question);
  const keywords = extractKeywords(params.question);
  const existingIdx = entries.findIndex((e) => e.normalized === norm);

  const entry: LearnedEntry = {
    id: existingIdx >= 0 ? entries[existingIdx].id : `lrn_${Date.now()}`,
    question: params.question.trim(),
    normalized: norm,
    keywords,
    answerEn: params.answerEn.trim(),
    answerUr: params.answerUr.trim(),
    source: params.source,
    hits: existingIdx >= 0 ? entries[existingIdx].hits + 1 : 1,
    updatedAt: new Date().toISOString(),
  };

  if (existingIdx >= 0) {
    entries[existingIdx] = entry;
  } else {
    entries.unshift(entry);
  }

  writeStore(entries.slice(0, 500));
  return entry;
}

export function queryLearnedKnowledge(
  question: string,
  useRomanUrdu: boolean,
): SectionResponse | null {
  const entries = readStore();
  if (entries.length === 0) return null;

  const norm = normalizeInput(question);
  const qKeys = extractKeywords(question);
  if (qKeys.length === 0) return null;

  let best: LearnedEntry | null = null;
  let bestScore = 0;

  for (const entry of entries) {
    if (entry.normalized === norm) {
      best = entry;
      bestScore = 1;
      break;
    }
    if (entry.keywords.length === 0) continue;
    const overlap = qKeys.filter((k) => entry.keywords.includes(k)).length;
    const score = overlap / Math.max(qKeys.length, entry.keywords.length);
    if (score > bestScore && score >= 0.6) {
      bestScore = score;
      best = entry;
    }
  }

  if (!best) return null;

  return {
    introduction:
      best.source === "user-taught"
        ? "Learned Memory (User Taught)"
        : "Learned Knowledge (Web Verified)",
    explanation: useRomanUrdu ? best.answerUr : best.answerEn,
    formula: null,
  };
}

export function handleExplicitTeaching(
  question: string,
  useRomanUrdu: boolean,
): SectionResponse | null {
  const teachMatch = question.match(
    /^(?:yaad\s+rakho|remember|learn|seekho|save\s+this)\s*[:\-]?\s*(.+)$/i,
  );
  if (!teachMatch) return null;

  const payload = teachMatch[1].trim();
  const splitMatch = payload.match(/^(.+?)\s*(?:=>|->|=|:|\bka\s+jawab\b|\bmeans\b)\s*(.+)$/i);
  if (!splitMatch) {
    return {
      introduction: "Self-Learning Memory",
      explanation: useRomanUrdu
        ? "Mujhe kuch sikhane ke liye is tarah likhein: 'yaad rakho: sawal = jawab' — maslan: 'yaad rakho: Pakistan ka national animal = Markhor'."
        : "To teach me a new fact, write: 'remember: topic = fact' — for example: 'remember: national animal of Pakistan = Markhor'.",
      formula: null,
    };
  }

  const topic = splitMatch[1].trim();
  const fact = splitMatch[2].trim();
  saveLearnedKnowledge({
    question: topic,
    answerEn: `${topic}: ${fact}`,
    answerUr: `${topic}: ${fact}`,
    source: "user-taught",
  });

  return {
    introduction: "Self-Learning Memory Updated",
    explanation: useRomanUrdu
      ? `Main ne yeh baat permanent yaad kar li hai: "${topic}" → "${fact}". Ab aap jab bhi is ke baray mein poochein ge main foran jawab doon ga.`
      : `Saved to my permanent memory: "${topic}" → "${fact}". I will recall this automatically whenever you ask.`,
    formula: null,
  };
}
