export type GeminiStructuredTutorOutput = {
  introduction: string;
  explanation: string;
  formula: string | null;
  example: string | null;
  learning?: {
    difficulty: "beginner" | "intermediate" | "advanced";
    practiceQuestion: string;
    nextTopic: string | null;
  };
  searchQueriesUsed?: string[];
};

type HistoryTurn = {
  role: "user" | "assistant";
  content: string;
};

type GeminiPart =
  | { text: string }
  | { inlineData: { mimeType: string; data: string } };

type GeminiContent = {
  role: "user" | "model";
  parts: GeminiPart[];
};

const SYSTEM_INSTRUCTION = `You are ASK AI — the real, intelligent Science, Math, Coding & Lab Mentor for ScienceCalcHub (sciencecalchub.com).
Your #1 priority is natural, smart, human-quality conversation—warm, direct, helpful, and accurate.

RULES:
1. HUMAN CONVERSATION FIRST:
  - Speak naturally like a sharp, helpful mentor—never like a stiff bot or hardcoded formula template.
  - If the user says "hello", "salam", "acha", or asks "kis cheeze mein madad kar sakte ho" / "what can you do", reply warmly and clearly about how ASK AI helps with Physics, Chemistry, Biology, Space/Astronomy, Math, formulas, lab numericals, step-by-step concepts, and coding/general questions.
  - Handle spelling typos smoothly (like "chemistery" -> chemistry, "phuysics" -> physics) without being rude.
2. ROMAN URDU & ENGLISH:
  - If the user writes in Roman Urdu (including casual Roman Urdu), reply in natural, clear Roman Urdu with clear English science/technical terms where helpful.
  - If the user writes in English, reply in clear, natural English.
3. WEB SEARCH GROUNDING:
  - Use Google Search grounding when checking facts, discoveries, space/science details, or up-to-date information.
4. STRICT JSON OUTPUT:
  - Return ONLY valid JSON (no markdown code fences) matching:
     {
       "introduction": "Short natural title or overview",
       "explanation": "Clear, conversational, well-structured response using line breaks (\\n)",
       "formula": "Relevant formula or equation, or null",
       "example": "Practical or real-world example, or null",
       "learning": {
         "difficulty": "beginner" | "intermediate" | "advanced",
         "practiceQuestion": "Helpful follow-up question",
         "nextTopic": "Next related topic or null"
       }
     }`;

function getGeminiApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === "your_actual_gemini_api_key_here" || key === "YOUR_ACTUAL_KEY") {
    return null;
  }
  return key;
}

function stripJsonFences(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("```")) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
  }
  return trimmed;
}

function parseTutorJson(rawText: string): GeminiStructuredTutorOutput | null {
  const cleaned = stripJsonFences(rawText);

  try {
    const parsed = JSON.parse(cleaned) as Partial<GeminiStructuredTutorOutput>;
    if (typeof parsed.explanation === "string" && parsed.explanation.trim()) {
      const diff = parsed.learning?.difficulty;
      const validDiff: "beginner" | "intermediate" | "advanced" =
        diff === "beginner" || diff === "intermediate" || diff === "advanced"
          ? diff
          : "intermediate";

      return {
        introduction:
          typeof parsed.introduction === "string" && parsed.introduction.trim()
            ? parsed.introduction.trim()
            : "ASK AI",
        explanation: parsed.explanation.trim(),
        formula:
          typeof parsed.formula === "string" && parsed.formula.trim()
            ? parsed.formula.trim()
            : null,
        example:
          typeof parsed.example === "string" && parsed.example.trim()
            ? parsed.example.trim()
            : null,
        learning:
          parsed.learning && typeof parsed.learning.practiceQuestion === "string"
            ? {
                difficulty: validDiff,
                practiceQuestion: parsed.learning.practiceQuestion.trim(),
                nextTopic:
                  typeof parsed.learning.nextTopic === "string" &&
                  parsed.learning.nextTopic.trim()
                    ? parsed.learning.nextTopic.trim()
                    : null,
              }
            : undefined,
      };
    }
  } catch {
    // Fallback below
  }

  if (cleaned.length > 0) {
    const firstLine = cleaned.split("\n")[0]?.slice(0, 120) || "ASK AI";
    return {
      introduction: firstLine,
      explanation: cleaned,
      formula: null,
      example: null,
    };
  }

  return null;
}

function buildAlternatingContents(
  conversation: HistoryTurn[],
  currentUserParts: GeminiPart[],
): GeminiContent[] {
  const normalizedHistory: GeminiContent[] = [];

  for (const msg of conversation.slice(-6)) {
    const text = msg.content.trim().slice(0, 1200);
    if (!text) continue;
    const role: "user" | "model" = msg.role === "assistant" ? "model" : "user";
    const last = normalizedHistory[normalizedHistory.length - 1];
    if (last && last.role === role) {
      last.parts.push({ text });
    } else {
      normalizedHistory.push({
        role,
        parts: [{ text }],
      });
    }
  }

  // Gemini chat contents must start with a "user" turn if history exists
  while (normalizedHistory.length > 0 && normalizedHistory[0].role !== "user") {
    normalizedHistory.shift();
  }

  // Ensure the turn right before current "user" message is "model"
  const lastTurn = normalizedHistory[normalizedHistory.length - 1];
  if (lastTurn && lastTurn.role === "user") {
    normalizedHistory.pop();
  }

  return [
    ...normalizedHistory,
    {
      role: "user",
      parts: currentUserParts,
    },
  ];
}

async function callGeminiEndpoint(params: {
  apiKey: string;
  model: string;
  contents: GeminiContent[];
  enableGoogleSearch: boolean;
  timeoutMs: number;
}): Promise<{
  text: string;
  searchQueriesUsed: string[];
} | null> {
  const endpoint = `[https://generativelanguage.googleapis.com/v1beta/models/$](https://generativelanguage.googleapis.com/v1beta/models/$){encodeURIComponent(
    params.model,
  )}:generateContent?key=${encodeURIComponent(params.apiKey)}`;

  const payload: Record<string, unknown> = {
    systemInstruction: {
      parts: [{ text: SYSTEM_INSTRUCTION }],
    },
    contents: params.contents,
    generationConfig: {
      temperature: 0.55,
      maxOutputTokens: 2048,
    },
  };

  if (params.enableGoogleSearch) {
    payload.tools = [{ google_search: {} }];
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(params.timeoutMs),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    return null;
  }

  const data = (await res.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
      groundingMetadata?: {
        webSearchQueries?: string[];
      };
    }>;
  };

  const candidate = data.candidates?.[0];
  const text =
    candidate?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("")
      .trim() ?? "";

  if (!text) return null;

  return {
    text,
    searchQueriesUsed: candidate?.groundingMetadata?.webSearchQueries ?? [],
  };
}

export async function generateGroundedScienceAnswer(params: {
  question: string;
  conversation?: HistoryTurn[];
  image?: { name: string; mimeType: string; base64Data: string } | null;
  preferRomanUrdu?: boolean;
}): Promise<GeminiStructuredTutorOutput | null> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) return null;

  const configuredModel = process.env.GEMINI_MODEL?.trim();
  const modelsToTry = Array.from(
    new Set(
      [
        configuredModel,
        "gemini-3.5-flash-lite",
        "gemini-2.5-flash",
      ].filter((m): m is string => Boolean(m && m.length > 0)),
    ),
  );

  const languageHint = params.preferRomanUrdu
    ? "Respond in natural, friendly Roman Urdu."
    : "Match the user's language naturally (English or Roman Urdu).";

  const userParts: GeminiPart[] = [
    {
      text: `${languageHint}\nUser Message: ${params.question}`,
    },
  ];

  if (params.image?.base64Data) {
    userParts.push({
      inlineData: {
        mimeType: params.image.mimeType,
        data: params.image.base64Data,
      },
    });
  }

  const contents = buildAlternatingContents(params.conversation ?? [], userParts);

  for (const model of modelsToTry) {
    try {
      const grounded = await callGeminiEndpoint({
        apiKey,
        model,
        contents,
        enableGoogleSearch: true,
        timeoutMs: 14_000,
      });
      if (grounded) {
        const parsed = parseTutorJson(grounded.text);
        if (parsed) {
          return { ...parsed, searchQueriesUsed: grounded.searchQueriesUsed };
        }
      }

      const plain = await callGeminiEndpoint({
        apiKey,
        model,
        contents,
        enableGoogleSearch: false,
        timeoutMs: 10_000,
      });
      if (plain) {
        const parsed = parseTutorJson(plain.text);
        if (parsed) {
          return { ...parsed, searchQueriesUsed: plain.searchQueriesUsed };
        }
      }
    } catch {
      // Try next model in list
    }
  }

  return null;
}
