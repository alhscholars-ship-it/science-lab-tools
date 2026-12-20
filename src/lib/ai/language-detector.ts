export type ResponseLanguage =
  | "English"
  | "Urdu"
  | "Roman Urdu"
  | "Arabic"
  | "Hindi"
  | "Spanish"
  | "French"
  | "Chinese"
  | "Bengali"
  | "Japanese"
  | "Russian"
  | "Portuguese"
  | "Unknown";

const explicitLanguageRules: Array<{
  language: ResponseLanguage;
  pattern: RegExp;
}> = [
  {
    language: "Roman Urdu",
    pattern: /\b(roman(?:\s+urdu)?|raoman(?:\s+urdu)?|urdu in english letters|latin urdu)\b/i,
  },
  { language: "Urdu", pattern: /\b(urdu|اردو)\b/i },
  { language: "Arabic", pattern: /\b(arabic|العربية)\b/i },
  { language: "Hindi", pattern: /\b(hindi|हन्द|हंद)\b/i },
  { language: "Spanish", pattern: /\b(spanish|español|espanol)\b/i },
  { language: "French", pattern: /\b(french|français|francais)\b/i },
  { language: "Chinese", pattern: /\b(chinese|中文|普通话)\b/i },
  { language: "Bengali", pattern: /\b(bengali|bangla|বল)\b/i },
  { language: "Japanese", pattern: /\b(japanese|日本語)\b/i },
  { language: "Russian", pattern: /\b(russian|русский)\b/i },
  { language: "Portuguese", pattern: /\b(portuguese|português|portugues)\b/i },
  { language: "English", pattern: /\b(english|in english|angrezi)\b/i },
];

export function isRomanUrduSwitchRequest(question: string): boolean {
  const text = question.trim().toLowerCase();

  return (
    /\b(?:roman|raoman)(?:\s+urdu)?\s+(?:ma|mein|me)\s+(?:bolo|batao|btao|jawab|samjhao|likho|karo|kro|baat)\b/.test(
      text,
    ) ||
    /\b(?:roman|raoman)(?:\s+urdu)?\b.*\b(?:bolo|batao|btao|jawab|samjhao|likho|karo|kro|baat)\b/.test(
      text,
    ) ||
    /\b(?:(?:roman|raoman)\s+urdu|urdu)\s+(?:ma|mein|me)\b/.test(text) ||
    /\b(?:reply|answer|respond|speak)\s+(?:in\s+)?(?:roman|raoman)\s+urdu\b/.test(
      text,
    ) ||
    /\bjawab\s+(?:(?:roman|raoman)\s+urdu|urdu)\s+(?:mein|ma|me)\b/.test(
      text,
    )
  );
}

export function isEnglishSwitchRequest(question: string): boolean {
  const text = question.trim().toLowerCase();

  return (
    /\b(?:english|angrezi)\s+(?:ma|mein|me)\s+(?:batao|btao|bolo|samjhao|likho|karo|kro)\b/.test(
      text,
    ) ||
    /\b(?:reply|answer|respond|speak|write|explain)\s+(?:in\s+)?english\b/.test(
      text,
    ) ||
    /^(?:in\s+)?english\s*(?:ma|mein|me)?\s*(?:batao|btao|bolo|samjhao|please|plz)?$/i.test(
      text,
    )
  );
}

export function detectResponseLanguage(
  question: string,
): ResponseLanguage {
  const text = question.trim();

  if (!text) return "Unknown";

  if (isRomanUrduSwitchRequest(text)) {
    return "Roman Urdu";
  }

  if (isEnglishSwitchRequest(text)) {
    return "English";
  }

  const explicitRequest =
    text.match(
      /\b(?:reply|respond|answer|write|explain|speak|jawab|likho|batao|btao|bolo|samjhao|karo|kro)\b.{0,50}\b(?:in|mein|me|ma|language|zaban|zabaan)\b/i,
    ) ||
    text.match(
      /\b(?:in|mein|me|ma)\s+(?:(?:roman|raoman)\s+)?(?:urdu|english|spanish|french|arabic|hindi|chinese|bengali|japanese|russian|portuguese)\b/i,
    );

  if (explicitRequest) {
    for (const rule of explicitLanguageRules) {
      if (rule.pattern.test(text)) return rule.language;
    }
  }

  if (/[\u0600-\u06FF]/u.test(text)) {
    return /[ٹڈڑںھہےچپگککیے]/u.test(text) ? "Urdu" : "Arabic";
  }

  if (/[\u0900-\u097F]/u.test(text)) return "Hindi";
  if (/[\u0980-\u09FF]/u.test(text)) return "Bengali";
  if (/[\u3040-\u30FF]/u.test(text)) return "Japanese";
  if (/[\u4E00-\u9FFF]/u.test(text)) return "Chinese";
  if (/[\u0400-\u04FF]/u.test(text)) return "Russian";

  const lower = text.toLowerCase();

  if (
    /\b(kya|kia|kiya|kaise|kesy|kesay|kaisay|hai|ha|hain|hein|hn|haoi|mein|main|mujhe|mughe|muje|mjy|mujhy|samjhao|samjha|samagh|samajh|samjh|batao|btao|bta|btaein|btaen|kyun|kiun|kyu|hota|hoti|hote|krti|karti|karta|kar|kr|kro|karo|ker|kehna|bolo|bolna|chahiye|chahta|chahti|nahi|nai|nhi|acha|achi|theek|thik|madad|sakta|sakti|sakte|rsakte|kis|cheeze|cheez|him|hoon|kon|kaun|aur|or|bnana|bna|likh)\b/.test(
      lower,
    )
  ) {
    return "Roman Urdu";
  }

  if (/\b(hola|cómo|como|qué|que|español|gracias|explica)\b/.test(lower)) {
    return "Spanish";
  }

  if (/\b(bonjour|pourquoi|comment|français|merci|explique)\b/.test(lower)) {
    return "French";
  }

  if (/\b(olá|como|português|obrigado|explique)\b/.test(lower)) {
    return "Portuguese";
  }

  if (/[a-z]/i.test(text)) return "English";

  return "Unknown";
}

export function detectConversationResponseLanguage(
  question: string,
  conversation: Array<{ role: "user" | "assistant"; content: string }>,
): ResponseLanguage {
  const currentLanguage = detectResponseLanguage(question);

  if (
    /\b(?:in|mein|me|ma)\s+(?:(?:roman|raoman)\s+)?(?:urdu|english|spanish|french|arabic|hindi|chinese|bengali|japanese|russian|portuguese)\b/i.test(
      question,
    ) ||
    isRomanUrduSwitchRequest(question) ||
    isEnglishSwitchRequest(question)
  ) {
    return currentLanguage;
  }

  for (const message of [...conversation].reverse()) {
    if (message.role !== "user") continue;
    const text = message.content.trim();
    if (isRomanUrduSwitchRequest(text)) return "Roman Urdu";
    if (isEnglishSwitchRequest(text)) return "English";
  }

  // If the current question clearly uses English words and has no Roman Urdu markers, keep it English
  if (currentLanguage === "English") {
    return "English";
  }

  for (const message of [...conversation].reverse()) {
    if (message.role !== "user") continue;

    const text = message.content.trim();
    if (isRomanUrduSwitchRequest(text)) {
      return "Roman Urdu";
    }

    if (isEnglishSwitchRequest(text)) {
      return "English";
    }
  }

  return currentLanguage;
}
