import { type SectionResponse, normalizeInput } from "./conversation-memory";
import { isEnglishSwitchRequest, isRomanUrduSwitchRequest } from "../language-detector";
import { saveLearnedKnowledge } from "./self-learning-memory";

const NOISE_WORDS = new Set([
  "what", "is", "the", "a", "an", "of", "in", "on", "to", "for", "and", "or",
  "who", "where", "when", "why", "how", "tell", "me", "about", "kia", "kya",
  "hai", "hain", "kon", "kaun", "kahan", "kab", "kyun", "kaise", "baare", "bare",
  "baray", "me", "mein", "ka", "ki", "ke", "ko", "se", "btao", "batao", "do",
  "boss", "boos", "please", "plz", "search", "google", "internet", "web",
]);

function buildSearchTopic(question: string): string {
  const words = normalizeInput(question)
    .split(" ")
    .filter((w) => w.length >= 2 && !NOISE_WORDS.has(w));
  return words.join(" ").trim();
}

async function fetchDuckDuckGoSummary(topic: string): Promise<{ title: string; summary: string } | null> {
  try {
    const url = `https://api.duckduckgo.com/?q=${encodeURIComponent(topic)}&format=json&no_html=1&skip_disambig=1`;
    const res = await fetch(url, { signal: AbortSignal.timeout(4500) });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      Heading?: string;
      AbstractText?: string;
      RelatedTopics?: Array<{ Text?: string }>;
    };
    const abstract = (data.AbstractText || "").trim();
    if (abstract) {
      return {
        title: (data.Heading || topic).trim(),
        summary: abstract,
      };
    }
    const firstRelated = data.RelatedTopics?.find((t) => t.Text && t.Text.trim().length > 25)?.Text?.trim();
    if (firstRelated) {
      return {
        title: (data.Heading || topic).trim(),
        summary: firstRelated,
      };
    }
    return null;
  } catch {
    return null;
  }
}

async function fetchWikipediaSummary(topic: string): Promise<{ title: string; summary: string } | null> {
  try {
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(topic)}&limit=1&namespace=0&format=json`;
    const searchRes = await fetch(searchUrl, { signal: AbortSignal.timeout(4500) });
    if (!searchRes.ok) return null;
    const searchData = (await searchRes.json()) as [string, string[]];
    const bestTitle = searchData?.[1]?.[0];
    if (!bestTitle) return null;

    const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(bestTitle)}`;
    const sumRes = await fetch(summaryUrl, { signal: AbortSignal.timeout(4500) });
    if (!sumRes.ok) return null;
    const sumData = (await sumRes.json()) as { title?: string; extract?: string };
    const extract = (sumData.extract || "").trim();
    if (!extract) return null;

    return {
      title: (sumData.title || bestTitle).trim(),
      summary: extract,
    };
  } catch {
    return null;
  }
}

export async function researchAndLearnFromWeb(
  question: string,
  useRomanUrdu: boolean,
): Promise<SectionResponse | null> {
  if (isRomanUrduSwitchRequest(question) || isEnglishSwitchRequest(question)) {
    return null;
  }

  const topic = buildSearchTopic(question);
  if (topic.length < 2) return null;

  const hit = (await fetchDuckDuckGoSummary(topic)) || (await fetchWikipediaSummary(topic));
  if (!hit) return null;

  const concise = hit.summary.length > 520 ? `${hit.summary.slice(0, 517).trim()}...` : hit.summary;
  const answerEn = concise;
  const answerUr = `Web Research (${hit.title}): ${concise}`;

  saveLearnedKnowledge({
    question: topic,
    answerEn,
    answerUr,
    source: "web-learned",
  });

  return {
    introduction: `Live Web Research & Learned: ${hit.title}`,
    explanation: useRomanUrdu ? answerUr : answerEn,
    formula: null,
  };
}
