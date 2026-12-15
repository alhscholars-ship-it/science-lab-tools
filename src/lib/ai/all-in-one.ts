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

function hasRomanUrduCue(text: string): boolean {
  return /\b(kya|kia|kiya|kaise|kesy|kesay|kaisay|hai|ha|hain|mein|main|mujhe|samjhao|batao|btao|kyun|kiun|kyu|hota|hoti|hote|krti|karti|karta|kar|kro|karo|likh|likho|cheeze|cheez|hoon|kon|kaun|aur|or|bnana|bna)\b/i.test(
    text,
  );
}

function buildHtmlScriptReply(useRomanUrdu: boolean): AllInOneResponse {
  const htmlCode = [
    "```html",
    "<!DOCTYPE html>",
    "<html lang=\"en\">",
    "<head>",
    "  <meta charset=\"UTF-8\" />",
    "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />",
    "  <title>ScienceCalcHub Starter</title>",
    "</head>",
    "<body>",
    "  <h1>Hello World</h1>",
    "  <p>Starter HTML page ready.</p>",
    "</body>",
    "</html>",
    "```",
  ].join("\n");

  return {
    introduction: "HTML Starter Script",
    explanation: useRomanUrdu
      ? `Yeh aik buniyadi HTML script hai jo aap index.html mein save kar ke browser mein chala sakte hain:\n\n${htmlCode}`
      : `Here is a basic HTML starter script you can save as index.html and open in your browser:\n\n${htmlCode}`,
    formula: null,
  };
}

export function handleAllInOneDirectIntent(
  question: string,
  useRomanUrdu: boolean,
  conversation: ChatTurn[] = [],
): AllInOneResponse | null {
  const effectiveRomanUrdu = useRomanUrdu && hasRomanUrduCue(question);

  const taught = handleExplicitTeaching(question, effectiveRomanUrdu);
  if (taught) return taught;

  if (/\b(html|css|webpage|web\s*page|landing\s*page)\b/i.test(question) && /\b(script|code|likh|bna|bnana|template|starter)\b/i.test(question)) {
    return buildHtmlScriptReply(effectiveRomanUrdu);
  }

  const coding = handleCodingSection(question, effectiveRomanUrdu, conversation);
  if (coding) return coding;

  const social = handleSocialAndSmallTalk(question, effectiveRomanUrdu);
  if (social) return social;

  const math = handleMathSection(question, effectiveRomanUrdu, conversation);
  if (math) return math;

  const science = handleScienceSection(question, effectiveRomanUrdu);
  if (science) return science;

  const world = handleWorldAndHistorySection(question, effectiveRomanUrdu, conversation);
  if (world) return world;

  const creative = handleCreativeSection(question, effectiveRomanUrdu, conversation);
  if (creative) return creative;

  const isPureLangSwitch = /^(?:in\s+)?(?:english|angrezi|roman\s+urdu|raoman\s+urdu|urdu)\s*(?:ma|mein|me)?\s*(?:batao|btao|bolo|samjhao|likho|karo|kro|please|plz)?$/i.test(question.trim());
  const learned = !isPureLangSwitch ? queryLearnedKnowledge(question, effectiveRomanUrdu) : null;
  if (learned) return learned;

  if (isFollowUpDetailRequest(question)) {
    const prev = getLastAssistantContent(conversation);
    if (prev) {
      return {
        introduction: "Enhanced Follow-Up",
        explanation: effectiveRomanUrdu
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
    ? `Bilkul, main aapki madad ke liye hazir hoon. "${cleaned}" ke hawale se aap thora mazeed clear kar dein ke aap kya samajhna ya seekhna chahte hain—jaise Physics, Chemistry, Biology, Space, Math, ya koi formula/calculation?`
    : `I don't have verified indexed details on "${cleaned}" right now, so I won't guess—this topic is outside the currently indexed science knowledge entries, so I cannot provide unverified facts on it.`;
}
