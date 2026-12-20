export type ChatTurn = {
  role: "user" | "assistant";
  content: string;
};

export type SectionResponse = {
  introduction: string;
  explanation: string;
  formula?: string | null;
};

export function normalizeInput(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.!?,';:]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function isAnotherExampleRequest(question: string): boolean {
  const q = normalizeInput(question);
  return /\b(another|second|2nd|next|more|different|aur|or|ek\s+or|ek\s+aur|doosri|dusri|koi\s+aur|koi\s+or)\b.*\b(example|examples|misal|misaal)\b|\b(example|misal|misaal)\b.*\b(another|second|2nd|next|more|aur|or|doosri|dusri)\b/.test(
    q,
  );
}

export function isSingleExampleRequest(question: string): boolean {
  const q = normalizeInput(question);
  return /\b(koi\s+)?(misal|misaal|example)\s*(do|de|btao|batao|den|please|plz)?\b/.test(
    q,
  );
}

export function isFollowUpDetailRequest(question: string): boolean {
  const q = normalizeInput(question);
  return /\b(iss?\s*k|isk|issk|iss?ko|isko|iss?ke|iss?\s*ke|uss?\s*k|usk|uss?ko|usko|uss?ke|uss?\s*ke|in\s*k|ink|inke|in\s*ke)\s+(?:kisi\s+|koi\s+|ek\s+|aik\s+|or\s+|aur\s+)?(?:baray|bare|baare|baaray|farmula|formula|formulas|laws?|types?|branches?|uses?|faiday|fayde|examples?|misal|upgrade|improve|behtar)\b|\b(mazeed|mazid|detail|tafseel|tafsil|elaborate|tell\s+me\s+more|more\s+about\s+it|explain\s+more|upgrade\s+it|improve\s+it|make\s+it\s+better)\b/.test(
    q,
  );
}

export function getLastAssistantContent(conversation: ChatTurn[]): string {
  for (let i = conversation.length - 1; i >= 0; i--) {
    if (conversation[i].role === "assistant" && conversation[i].content.trim()) {
      return conversation[i].content;
    }
  }
  return "";
}

export function countAssistantExamplesShown(
  conversation: ChatTurn[],
  topicMarker: RegExp,
): number {
  let count = 0;
  for (const turn of conversation) {
    if (turn.role === "assistant" && topicMarker.test(turn.content)) {
      count += 1;
    }
  }
  return count;
}

export function handleSocialAndSmallTalk(
  question: string,
  useRomanUrdu: boolean,
): SectionResponse | null {
  const q = normalizeInput(question);

  if (
    /^(hi|hello|hey|salam|assalam o alaikum|assalamu alaikum|assalamualaikum|good morning|good afternoon|good evening)$/.test(
      q,
    )
  ) {
    const isSalam = /salam/.test(q);
    return {
      introduction: "Science AI Assistant",
      explanation: isSalam
        ? "Wa Alaikum Assalam! Main bilkul hazir hoon. Science, Math, Coding, History, ya Stories—kis topic par baat karein?"
        : "Hello! How can I help you today? Ask about Science, Mathematics, Coding, World History, or Stories.",
    };
  }

  if (
    /\b(how are you|how r u|how are u|kia hal|kya hal|kia haal|kya haal|kaise ho|kaise hain|kya chal raha|kia chal raha|tabiyat kaisi)\b/.test(
      q,
    )
  ) {
    return {
      introduction: "Science AI Assistant",
      explanation: useRomanUrdu
        ? "Main bilkul theek hoon, shukriya! Aap sunayein kaise hain? Aaj hum Math, Science, Coding, History, ya kisi bhi topic par kaam kar sakte hain."
        : "I'm doing great, thank you! How are you doing? Let me know what you'd like to explore—Math, Science, Coding, History, or Stories.",
    };
  }

  if (
    /^(ok|okay|k|hmm|hmmm|acha|achha|accha|theek|theek hai|thik hai|nice|cool|great|zabardast|sahi|ji|han|haan|yes|thanks|thank you|shukriya)$/.test(
      q,
    )
  ) {
    return {
      introduction: "Science AI Assistant",
      explanation: (useRomanUrdu || /^(acha|achha|accha|theek|theek hai|thik hai|zabardast|sahi|ji|han|haan|shukriya)$/.test(q))
        ? "Bilkul! Jab bhi aap agla sawaal, misaal, code, ya topic poochhna chahein to likh dein."
        : "Sounds good! Whenever you're ready for the next question, example, code snippet, or topic, just ask.",
    };
  }

  if (
    /\b(who are you|what are you|what is your name|whats your name|tum kon ho|tum kaun ho|ap kon ho|aap kon ho|ap ka name|ap ka naam|aap ka name|aap ka naam|introduce yourself)\b/.test(
      q,
    )
  ) {
    return {
      introduction: "Science AI Assistant",
      explanation: useRomanUrdu
        ? "Main Science AI Assistant hoon — aik multi-section AI Assistant jis mein Math Engine, Science Engine, Coding Engine, World & History Engine, aur Creative Engine alag-alag modules ke taur par kaam karte hain—English aur Roman Urdu donon mein."
        : "I'm Science AI Assistant — a modular AI Assistant powered by dedicated engines for Mathematics, Science, Coding, World History, and Creative Writing—supporting both English and Roman Urdu.",
    };
  }

  if (
    /\b(kis\s+(?:kis\s+)?(?:baat|cheez|cheeze|me|mein|ma)|kya\s+kya|kia\s+kia|what\s+can\s+you\s+do|your\s+capabilities|how\s+can\s+you\s+help)\b/.test(
      q,
    )
  ) {
    return {
      introduction: "Modular AI Capabilities",
      explanation: useRomanUrdu
        ? "Mere paas 5 dedicated knowledge & solver sections hain:\n• Math Expert: Complete Mathematics concepts, Cramer's Rule, Quadratic Equations, Matrices, Trigonometry, Calculus, aur live equation solvers.\n• Science Engine: Physics, Chemistry, Biology, Earth & Space Science ke laws, formulas, aur calculations.\n• Coding Engine: Python, JavaScript/TypeScript, HTML/CSS templates, SQL, aur Linux/Git commands.\n• World & History: Pakistan Studies, Quaid-e-Azam, Allama Iqbal, Islamic History, World History, Geography, Economics, aur Mashhoor Shakhsiyat.\n• Creative & Prompts: Islamic, emotional, aur moral stories + image generation prompts."
        : "I run on 5 dedicated knowledge and solver modules:\n• Math Expert: Complete Mathematics concepts, Cramer's Rule, Quadratic Equations, Matrices, Trigonometry, Calculus, and live equation solvers.\n• Science Engine: Physics, Chemistry, Biology, Earth & Space Science laws, formulas, and calculations.\n• Coding Engine: Python, JavaScript/TypeScript, HTML/CSS templates, SQL, and Linux/Git commands.\n• World & History: Pakistan Studies, Quaid-e-Azam, Allama Iqbal, Islamic History, World History, Geography, Economics, and Notable Figures.\n• Creative & Prompts: Islamic, emotional, and moral stories with image generation prompts.",
    };
  }

  return null;
}
