import { type ChatTurn, getLastAssistantContent, handleSocialAndSmallTalk, isFollowUpDetailRequest } from "./sections/conversation-memory";
import { handleMathSection } from "./sections/math-engine";
import { handleScienceSection } from "./sections/science-engine";
import { handleCodingSection } from "./sections/coding-engine";
import { handleWorldAndHistorySection } from "./sections/world-history-engine";
import { handleCreativeSection } from "./sections/creative-engine";
import { handleExplicitTeaching, queryLearnedKnowledge } from "./sections/self-learning-memory";

export type AllInOneResponse = {
  introduction: string;
  explanation: string;
  formula?: string | null;
};

export function handleAllInOneDirectIntent(
  question: string,
  useRomanUrdu: boolean,
  conversation: ChatTurn[] = [],
): AllInOneResponse | null {
  const taught = handleExplicitTeaching(question, useRomanUrdu);
  if (taught) return taught;

  const social = handleSocialAndSmallTalk(question, useRomanUrdu);
  if (social) return social;

  const creative = handleCreativeSection(question, useRomanUrdu, conversation);
  if (creative) return creative;

  const math = handleMathSection(question, useRomanUrdu, conversation);
  if (math) return math;

  const science = handleScienceSection(question, useRomanUrdu);
  if (science) return science;

  const coding = handleCodingSection(question, useRomanUrdu, conversation);
  if (coding) return coding;

  const world = handleWorldAndHistorySection(question, useRomanUrdu, conversation);
  if (world) return world;

  const learned = queryLearnedKnowledge(question, useRomanUrdu);
  if (learned) return learned;

  if (isFollowUpDetailRequest(question)) {
    const prev = getLastAssistantContent(conversation);
    if (prev) {
      return {
        introduction: "Enhanced Follow-Up",
        explanation: useRomanUrdu
          ? `Pichle topic par mazeed wazahat:\n${prev.slice(0, 420)}\n\nAap kisi khaas point, formula, code example, ya step-by-step calculation ka naam likh kar isay mazeed deep kar sakte hain.`
          : `Expanded follow-up on the previous topic:\n${prev.slice(0, 420)}\n\nAsk for a specific formula, worked example, or code snippet to go deeper.`,
        formula: null,
      };
    }
  }

  return null;
}

export function synthesizeAllInOneFallback(
  question: string,
  useRomanUrdu: boolean,
): string {
  const cleaned = question.trim().replace(/\s+/g, " ");
  return useRomanUrdu
    ? `Main "${cleaned}" ke baray mein abhi pakki/verified maloomat nahi de pa raha, lekin aap Math (Cramer's Rule, Quadratic, Matrices, Trigonometry, Calculus), Science, Coding, History, ya Stories ke sawalat pooch sakte hain.`
    : `I don't have verified indexed details on "${cleaned}" right now, so I won't guess—this topic is outside the currently indexed science knowledge entries, so I cannot provide unverified facts on it.`;
}
