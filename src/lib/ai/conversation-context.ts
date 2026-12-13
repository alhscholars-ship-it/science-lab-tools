import {
  isEnglishSwitchRequest,
  isRomanUrduSwitchRequest,
} from "./language-detector";

type ConversationMessage = {
  role: "user" | "assistant";
  content: string;
};

export function isExampleFollowUp(question: string): boolean {
  const text = question.trim();

  return /^(?:(?:give|show|provide|tell)\s+(?:me\s+)?(?:an?\s+|another\s+|one\s+more\s+|more\s+|some\s+)?examples?|(?:another|one\s+more|more)\s+examples?|examples?)(?:\s+please)?[.!?]*$/i.test(text)
    || /^(?:(?:ek|aik)\s+aur\s+misaal|aur\s+misaal|mazeed\s+misaal)(?:\s+(?:do|den|dein|batao|btao))?[.!?]*$/i.test(text);
}

export function isStandaloneLanguageSwitch(
  question: string,
  language: "English" | "Roman Urdu",
): boolean {
  const text = question.trim();

  const english = /^(?:please\s+)?(?:(?:reply|answer|respond|write|speak|explain|translate)\s+in\s+(?:english|englsh|englis)|(?:english|englsh|englis)\s+(?:ma|me|mein)\s+(?:batao|btao|bato|bolo|samjhao|likho|jawab\s+do)|in\s+english|english\s+(?:translation|definition|def))(?:\s+please)?[.!?]*$/i;

  const romanUrdu = /^(?:please\s+)?(?:(?:reply|answer|respond|write|speak|explain|translate)\s+in\s+roman\s+urdu|(?:jawab\s+)?(?:roman(?:\s+urdu)?|urdu)\s+(?:ma|me|mein)\s+(?:please\s+)?(?:bolo|batao|btao|bato|samjhao|likho|jawab\s+do|do|den|dein)|roman\s+urdu)(?:\s+please)?[.!?]*$/i;

  if (language === "English") {
    const contextualTranslation = /^(?:mujhe\s+)?(?:is|iss|yeh|ye)\s+(?:def|definition|jawab|answer|explanation|tashreeh)\s+ko\s+(?:english|englsh|englis)\s+(?:ma|me|mein)\s+(?:batao|btao|bato|samjhao|likho)(?:\s+please)?[.!?]*$/i;

    return (
      english.test(text) || contextualTranslation.test(text)
    ) && isEnglishSwitchRequest(text);
  }

  return romanUrdu.test(text) && isRomanUrduSwitchRequest(text);
}

export function latestExampleSubject(
  question: string,
  conversation: ConversationMessage[],
): string | null {
  if (!isExampleFollowUp(question)) return null;

  for (const message of [...conversation].reverse()) {
    if (message.role !== "user") continue;

    const text = message.content.trim();

    if (!text) continue;
    if (isExampleFollowUp(text)) continue;
    if (isStandaloneLanguageSwitch(text, "English")) continue;
    if (isStandaloneLanguageSwitch(text, "Roman Urdu")) continue;

    if (/^(?:why|how|more|continue|explain|details?|please)[.!?]*$/i.test(text)) {
      continue;
    }

    return text.slice(0, 1000);
  }

  return null;
}
