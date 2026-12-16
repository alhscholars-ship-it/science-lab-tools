import type { ScienceRoute } from "./science-router";
import { researchAndLearnFromWeb } from "./sections/live-web-researcher";
import { detectCalculator } from "./calculator-detector";
import { extractValues } from "./value-extractor";
import { calculateScience } from "./calculation-engine";
import { retrieveScienceKnowledge } from "./knowledge-retriever";
import {
  findGeneralKnowledgeMatches,
  type GeneralKnowledgeEntry,
} from "./general-knowledge";
import {
  handleAllInOneDirectIntent,
  synthesizeAllInOneFallback,
} from "./all-in-one";
import { evaluateConfidence } from "./confidence-engine";
import { createLearningResponse } from "./learning-engine";
import { createResponsePlan } from "./response-planner";
import {
  detectConversationResponseLanguage,
  isEnglishSwitchRequest,
  isRomanUrduSwitchRequest,
} from "./language-detector";
import { generateGroundedScienceAnswer } from "./gemini-science-brain";

type ConversationMessage = {
  role: "user" | "assistant";
  content: string;
};

type SelfSearchResult = {
  scienceKnowledge: ReturnType<typeof retrieveScienceKnowledge>["knowledge"];
  scienceTopic: ReturnType<typeof retrieveScienceKnowledge>["topic"];
  scienceRelated: ReturnType<typeof retrieveScienceKnowledge>["related"];
  generalMatches: GeneralKnowledgeEntry[];
};

function normalizeUserTypos(input: string): string {
  return input
    .replace(/\bphuysics\b/gi, "physics")
    .replace(/\bphyics\b/gi, "physics")
    .replace(/\bchemistery\b/gi, "chemistry")
    .replace(/\bchmistery\b/gi, "chemistry")
    .replace(/\bbiologyy\b/gi, "biology")
    .replace(/\bhaoi\b/gi, "hai")
    .replace(/\bcheeze\b/gi, "cheez")
    .replace(/\braoman\b/gi, "roman")
    .replace(/\bbtao\b/gi, "batao")
    .trim();
}

function buildConversationalHelpReply(question: string, useRomanUrdu: boolean): string | null {
  const q = question.toLowerCase();
  const asksCapability =
    /\b(kis\s+cheez(?:e)?|kya\s+kar\s+sakt|madad|help|what\s+can\s+you\s+do|how\s+can\s+you\s+help|capabilities)\b/.test(q);
  if (!asksCapability) return null;

  if (useRomanUrdu) {
    return "Main aapki bohot si cheezon mein madad kar sakta hoon—jaise Physics, Chemistry, Biology, Space/Astronomy, Math, formulas, lab numericals, aur kisi bhi concept ko aasaan Roman Urdu ya English mein samjhana. Aap jo topic ya sawal chahein seedha pooch sakte hain.";
  }
  return "I can help you with Physics, Chemistry, Biology, Space & Astronomy, Mathematics, formulas, lab calculations, and clear step-by-step explanations in English or Roman Urdu. Ask me any topic or question to get started.";
}

function looksLikeRomanUrdu(text: string): boolean {
  return /\b(kya|kia|hai|hain|aur|ke|ki|ka|ko|se|mein|me|ma|batao|btao|samjhao|maaday|tarkeeb|baray|hawale|chahte|pooch|sakte)\b/i.test(
    text,
  );
}

function buildEnglishSwitchReply(
  question: string,
  knowledge: ReturnType<typeof retrieveScienceKnowledge>["knowledge"],
  previousKnowledge: ReturnType<typeof retrieveScienceKnowledge>["knowledge"],
  previousAssistantAnswer?: string,
): string {
  const target = knowledge ?? previousKnowledge ?? null;
  if (target?.explanation) {
    const formulaPart = target.formula ? `\n\nFormula: ${target.formula}` : "";
    const examplePart = target.example ? `\n\nExample: ${target.example}` : "";
    return `${target.explanation.trim()}${formulaPart}${examplePart}`;
  }
  if (previousAssistantAnswer) {
    const cleanedPrev = stripContinuityPrefixes(previousAssistantAnswer);
    if (
      cleanedPrev &&
      !/^english language\b/i.test(cleanedPrev) &&
      !looksLikeRomanUrdu(cleanedPrev)
    ) {
      return cleanedPrev;
    }
  }
  return `${question.trim()} — Please ask your topic or question in English (for example: "Explain chemistry" or "What is E = mc²?").`;
}

function searchKnowledgeBase(question: string): SelfSearchResult {
  const {
    knowledge: scienceKnowledge,
    topic: scienceTopic,
    related: scienceRelated,
  } = retrieveScienceKnowledge(question);

  const generalMatches = scienceKnowledge
    ? []
    : findGeneralKnowledgeMatches(question, 3);

  return {
    scienceKnowledge,
    scienceTopic,
    scienceRelated,
    generalMatches,
  };
}

function sanitizeRomanUrduText(text: string): string {
  return text
    .replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]+/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

function stripContinuityPrefixes(text: string): string {
  let cleaned = text.trim();
  const prefixPatterns = [
    /^(?:pichlay jawab ke mutabiq:\s*)+/i,
    /^(?:continuing from the previous point:\s*)+/i,
    /^(?:science ai assistant\s*)+/i,
  ];

  let changed = true;
  while (changed) {
    changed = false;
    for (const pattern of prefixPatterns) {
      const next = cleaned.replace(pattern, "").trim();
      if (next !== cleaned) {
        cleaned = next;
        changed = true;
      }
    }
  }

  return cleaned;
}

function isPoetComparisonQuestion(
  question: string,
  generalMatches: GeneralKnowledgeEntry[],
): boolean {
  const lower = question.toLowerCase();
  const hasComparisonCue =
    /\b(kon\s+(?:bara|bhara|bada|behtar)|kaun\s+(?:bara|bhara|bada|behtar)|who\s+is\s+(?:greater|better)|compare|comparison|me\s+se\s+kon|mein\s+se\s+kon|poet)\b/.test(
      lower,
    );
  const titles = generalMatches.map((m) => m.title);
  return (
    hasComparisonCue &&
    titles.includes("Mir Taqi Mir") &&
    titles.includes("Mirza Ghalib")
  );
}

function formatGeneralMatchesEnglish(
  question: string,
  entries: GeneralKnowledgeEntry[],
): string {
  if (entries.length === 1) {
    return `${entries[0].explanation.trim()}\n\nKey takeaway: ${entries[0].category} — ask if you want examples, comparisons, or related topics.`;
  }
  const base = entries
    .map((entry) => `• ${entry.title}: ${entry.explanation.trim()}`)
    .join("\n");

  if (isPoetComparisonQuestion(question, entries)) {
    return `${base}\n\nComparison: Both are pillars of Urdu poetry—Mir Taqi Mir is widely honored as 'Khuda-e-Sukhan' for emotional pathos and simplicity, while Mirza Ghalib is celebrated for philosophical depth and intellectual nuance. Which is 'greater' depends on literary taste.`;
  }

  return base;
}

function formatGeneralMatchesRomanUrdu(
  question: string,
  entries: GeneralKnowledgeEntry[],
): string {
  if (entries.length === 1) {
    return `${sanitizeRomanUrduText(entries[0].romanUrduExplanation)}\n\nMazeed: Agar aap is topic ki misaal ya tafseel chahte hain to pooch sakte hain.`;
  }
  const base = entries
    .map(
      (entry) =>
        `• ${entry.title}: ${sanitizeRomanUrduText(entry.romanUrduExplanation)}`,
    )
    .join("\n");

  if (isPoetComparisonQuestion(question, entries)) {
    return `${base}\n\nFarq aur raaye: Donon Urdu shayari ke azeem sitoon hain—Mir Taqi Mir ko sadagi, dard, aur 'Khuda-e-Sukhan' ke maqam ke liye jana jata hai, jabke Mirza Ghalib ko falsafana gehrai aur fikri nikat ke liye. Kisi aik ko 'bara' kehna qari ya naqad ke zauq par munhasir hota hai.`;
  }

  return base;
}

async function buildEnglishExplanation(
  question: string,
  knowledge: ReturnType<typeof retrieveScienceKnowledge>["knowledge"],
  generalMatches: GeneralKnowledgeEntry[],
  calculation: ReturnType<typeof calculateScience>,
  previousAssistantAnswer?: string,
): Promise<string> {
  const isFollowUp =
    /^(why|how|what about|and|explain more|tell me more|give an example|can you explain|what does it mean|how does it work)\b/i.test(
      question.trim(),
    );

  const parts: string[] = [];

  if (knowledge?.explanation) {
    parts.push(knowledge.explanation.trim());
  } else if (generalMatches.length > 0) {
    parts.push(formatGeneralMatchesEnglish(question, generalMatches));
  } else if (isFollowUp && previousAssistantAnswer) {
    const cleanPrev = stripContinuityPrefixes(previousAssistantAnswer);
    if (cleanPrev) {
      parts.push(`Continuing from the previous point: ${cleanPrev}`);
    }
  }

  if (calculation) {
    parts.push(`Calculation (${calculation.name}): ${calculation.result}`);
  }

  if (knowledge?.formula) {
    parts.push(`Formula: ${knowledge.formula}`);
  }

  if (parts.length === 0) {
    return await resolveWithWebOrFallback(question, false);
  }

  return parts.join("\n\n");
}

async function buildRomanUrduExplanation(
  question: string,
  knowledge: ReturnType<typeof retrieveScienceKnowledge>["knowledge"],
  previousKnowledge: ReturnType<typeof retrieveScienceKnowledge>["knowledge"],
  generalMatches: GeneralKnowledgeEntry[],
  calculation: ReturnType<typeof calculateScience>,
  previousAssistantAnswer?: string,
): Promise<string> {
  const targetKnowledge = knowledge ?? previousKnowledge ?? null;

  if (targetKnowledge?.romanUrduExplanation) {
    const cleanRu = sanitizeRomanUrduText(targetKnowledge.romanUrduExplanation);
    if (cleanRu) {
      if (calculation) {
        return `${cleanRu}\n\nCalculation: ${calculation.result}`;
      }
      return cleanRu;
    }
  }

  if (generalMatches.length > 0) {
    return formatGeneralMatchesRomanUrdu(question, generalMatches);
  }

  if (targetKnowledge?.explanation) {
    const cleanBase = sanitizeRomanUrduText(targetKnowledge.explanation);
    return `${targetKnowledge.title} ke baray mein: ${cleanBase}`;
  }

  if (previousAssistantAnswer) {
    const isDirectFollowUp =
      /^(?:kyun|kiun|kyu|kaise|kesy|kesay|kaisay|aur|mazeed|explain more|tell me more|why|how)\b/i.test(
        question.trim(),
      );
    if (isDirectFollowUp) {
      const cleanPrev = stripContinuityPrefixes(
        sanitizeRomanUrduText(previousAssistantAnswer),
      );
      if (cleanPrev) {
        return `Pichlay jawab ke mutabiq: ${cleanPrev}`;
      }
    }
  }

  return await resolveWithWebOrFallback(question, true);
}

async function resolveWithWebOrFallback(
  question: string,
  useRomanUrdu: boolean,
): Promise<string> {
  const researched = await researchAndLearnFromWeb(question, useRomanUrdu);
  if (researched?.explanation) {
    return researched.explanation;
  }
  const helpReply = buildConversationalHelpReply(question, useRomanUrdu);
  if (helpReply) return helpReply;
  return synthesizeAllInOneFallback(question, useRomanUrdu);
}

export async function buildScienceAnswer(
  rawQuestion: string,
  route: ScienceRoute,
  conversation: ConversationMessage[] = [],
) {
  const question = normalizeUserTypos(rawQuestion);
  const responseLanguage = detectConversationResponseLanguage(
    question,
    conversation,
  );
  const useRomanUrdu = responseLanguage === "Roman Urdu";

  const calculator = detectCalculator(question);
  const values = extractValues(question);
  const calculation = calculateScience(route.topic, values, question);
  const calculators = calculator ? [calculator.href ?? `/calculators/${calculator.slug}`] : route.calculators;

  // Attempt Gemini + Google Search Grounding first when GEMINI_API_KEY is configured
  const geminiResult = await generateGroundedScienceAnswer({
    question,
    conversation,
    preferRomanUrdu: useRomanUrdu,
  });

  if (geminiResult) {
    const calcNote = calculation
      ? `\n\nCalculation (${calculation.name}): ${calculation.result}`
      : "";

    return {
      introduction: geminiResult.introduction,
      explanation: `${geminiResult.explanation}${calcNote}`,
      formula: geminiResult.formula,
      example: geminiResult.example,
      calculation,
      topicMatch: null,
      confidence: {
        score: 0.96,
        level: "high" as const,
        canAnswer: true,
      },
      responsePlan: null,
      learning: geminiResult.learning ?? null,
      related: [],
      formulas: route.formulas,
      calculators,
      guides: route.guides,
    };
  }

  const directMatch = handleAllInOneDirectIntent(
    question,
    useRomanUrdu,
    conversation,
  );
  if (directMatch) {
    return {
      introduction: directMatch.introduction,
      explanation: directMatch.explanation,
      formula: directMatch.formula ?? null,
      example: null,
      calculation,
      topicMatch: null,
      confidence: null,
      responsePlan: null,
      learning: null,
      related: [],
      formulas: [],
      calculators,
      guides: [],
    };
  }

  const {
    scienceKnowledge: knowledge,
    scienceTopic: topicMatch,
    scienceRelated: related,
    generalMatches,
  } = searchKnowledgeBase(question);

  const confidence = evaluateConfidence(topicMatch);
  const responsePlan = createResponsePlan(knowledge, confidence);
  const learning = createLearningResponse(knowledge);

  const previousAssistantAnswer = [...conversation]
    .reverse()
    .find((message) => message.role === "assistant" && message.content.trim())
    ?.content.trim();

  const englishSwitchRequest = isEnglishSwitchRequest(question);
  const languageSwitchRequest = isRomanUrduSwitchRequest(question);

  if (englishSwitchRequest) {
    const prevTopicKnowledge = [...conversation]
      .reverse()
      .filter((m) => m.role === "user" && m.content.trim())
      .map((m) => retrieveScienceKnowledge(m.content).knowledge)
      .find((item) => item?.explanation);

    const enSwitchText = buildEnglishSwitchReply(
      question,
      knowledge,
      prevTopicKnowledge ?? null,
      previousAssistantAnswer,
    );

    return {
      introduction: (knowledge ?? prevTopicKnowledge)?.title
        ? `Topic: ${(knowledge ?? prevTopicKnowledge)!.title}`
        : "English Explanation",
      explanation: enSwitchText,
      formula: (knowledge ?? prevTopicKnowledge)?.formula ?? null,
      example: (knowledge ?? prevTopicKnowledge)?.example ?? null,
      calculation: null,
      topicMatch: null,
      confidence: null,
      responsePlan: null,
      learning: null,
      related: [],
      formulas: [],
      calculators: [],
      guides: [],
    };
  }

  const previousKnowledge = [...conversation]
    .reverse()
    .filter((message) => message.role === "user" && message.content.trim())
    .map((message) => retrieveScienceKnowledge(message.content).knowledge)
    .find((item) => item?.romanUrduExplanation);

  if (languageSwitchRequest) {
    const ruSwitchText = await buildRomanUrduExplanation(
      question,
      knowledge,
      previousKnowledge ?? null,
      generalMatches,
      null,
      previousAssistantAnswer,
    );

    return {
      introduction: "",
      explanation: previousAssistantAnswer
        ? ruSwitchText
        : "Kis jawab ko Roman Urdu mein dobara samjhaun?",
      formula: null,
      example: null,
      calculation: null,
      topicMatch: null,
      confidence: null,
      responsePlan: null,
      learning: null,
      related: [],
      formulas: [],
      calculators: [],
      guides: [],
    };
  }

  const explanation = useRomanUrdu
    ? await buildRomanUrduExplanation(
        question,
        knowledge,
        null,
        generalMatches,
        calculation,
        previousAssistantAnswer,
      )
    : await buildEnglishExplanation(
        question,
        knowledge,
        generalMatches,
        calculation,
        previousAssistantAnswer,
      );

  const introduction = knowledge
    ? `Topic: ${knowledge.title}`
    : generalMatches.length > 0
      ? generalMatches.length === 1
        ? `${generalMatches[0].category}: ${generalMatches[0].title}`
        : `${generalMatches[0].category}: ${generalMatches.map((m) => m.title).join(" & ")}`
      : "";

  return {
    introduction,
    explanation,
    formula: knowledge?.formula || null,
    example: knowledge?.example || null,
    calculation,
    topicMatch,
    confidence,
    responsePlan,
    learning,
    related,
    formulas: route.formulas,
    calculators,
    guides: route.guides,
  };
}
