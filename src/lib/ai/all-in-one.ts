import { buildStoryResponse, isStoryRequest } from "./story-generator";
import { buildWebsiteStarterResponse, isWebsiteCodeRequest } from "./web-starter";

export type AllInOneResponse = {
  introduction: string;
  explanation: string;
  formula?: string | null;
};

const GREETING_REPLIES: Record<string, string> = {
  hi: "Hi! How can I help you today? Ask about science, calculations, stories, Python/HTML code, or world knowledge.",
  hello: "Hello! How can I help you today? Ask about science, calculations, stories, Python/HTML code, or world knowledge.",
  hey: "Hey! What would you like to explore today?",
  salam: "Wa Alaikum Assalam! Main aap ki kaise madad kar sakta hoon?",
  "assalam o alaikum": "Wa Alaikum Assalam! Main aap ki kaise madad kar sakta hoon?",
  "assalamu alaikum": "Wa Alaikum Assalam! Main aap ki kaise madad kar sakta hoon?",
  assalamualaikum: "Wa Alaikum Assalam! Main aap ki kaise madad kar sakta hoon?",
  "thank you": "You're welcome! Feel free to ask another question.",
  thanks: "You're welcome! What else would you like to explore?",
  "good morning": "Good morning! How can I help you today?",
  "good evening": "Good evening! What topic can we explore today?",
};

function normalizeClean(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.!?,]+$/g, "")
    .trim();
}

function isCasualAck(question: string): boolean {
  const lower = normalizeClean(question);
  return /^(?:ok|okay|k|hmm|hmmm|acha|achha|accha|theek|theek hai|thik hai|nice|cool|great|zabardast|sahi|ji|han|haan|yes|no|nahi|nope)$/.test(
    lower,
  );
}

function isHowAreYou(question: string): boolean {
  const lower = normalizeClean(question);
  return /^(?:how are you|how r u|how are u|kya hal hai|kia haal hai|kya haal hai|ap kaise hain|aap kaise hain|tum kaise ho)$/.test(
    lower,
  );
}

function isIdentityOrName(question: string): boolean {
  const lower = normalizeClean(question);
  return /^(?:who are you|what are you|what is your name|whats your name|what's your name|tum kon ho|tum kaun ho|ap kon ho|aap kon ho|ap kon hain|aap kon hain|ap kaun ho|aap kaun ho|ap kaun hain|aap kaun hain|ap ka name kia hai|ap ka naam kya hai|aap ka name kia hai|aap ka naam kya hai|tumhara name kia hai|tumhara naam kya hai|tera name kia hai|tera naam kya hai|introduce yourself)$/.test(
    lower,
  );
}

function isRomanUrduLanguageQuestion(question: string): boolean {
  const lower = question.toLowerCase().trim();
  return (
    /\broman\s*urdu\b/.test(lower) &&
    /\b(?:baat|bat|bol|bolo|samjha|samjhao|bata|btao|sakte|sakta|rsakte|ya\s+nahi|kia|kya)\b/.test(
      lower,
    )
  );
}

function isCapability(question: string): boolean {
  const lower = question.toLowerCase().trim();
  return /\b(kis\s+(?:kis\s+)?(?:baat|cheez|cheeze|me|mein|ma)|kya\s+kya\s+kar|kya\s+kar\s+(?:sakte|sakta|ker\s+sakte|ker\s+sakta)|madad\s+(?:kar|ker)\s+(?:sakta|sakte|sakti)|help\s+me\s+with|what\s+can\s+you\s+do|your\s+capabilities|how\s+can\s+you\s+help|all\s+in\s+one)\b/.test(
    lower,
  );
}

function isGeneralScienceDefinition(question: string): boolean {
  const lower = normalizeClean(question);
  return /^(?:what is science|science kya hai|science kia hai|define science)$/.test(
    lower,
  );
}


function matchCoreScienceTopic(question: string, useRomanUrdu: boolean): AllInOneResponse | null {
  const lower = question.toLowerCase().trim();
  if (/\b(chemistry|kemistry|chemsitry)\b/.test(lower)) {
    return {
      introduction: "Topic: Chemistry",
      explanation: useRomanUrdu
        ? "Chemistry science ki woh shaakh hai jo maadday (matter) ki banawat, khasoosiyat, aur un mein honay wali tabdeelion (chemical reactions) ka mutala karti hai. Maslan pani (H2O) ka hydrogen aur oxygen se banna."
        : "Chemistry is the branch of science that studies matter, its composition, properties, and the changes or reactions it undergoes—such as how hydrogen and oxygen combine to form water (H2O).",
      formula: "2H₂ + O₂ → 2H₂O",
    };
  }
  if (/\b(biology|bio)\b/.test(lower)) {
    return {
      introduction: "Topic: Biology",
      explanation: useRomanUrdu
        ? "Biology zinda jaandaron (organisms) aur zindagi ke nizam ka mutala hai—maslan cells, genetics, metabolism, aur ecosystems. Is ki ahem shaakhon mein botany, zoology, aur microbiology shamil hain."
        : "Biology is the scientific study of living organisms and life processes—including cells, genetics, metabolism, evolution, and ecosystems—spanning branches like botany, zoology, and microbiology.",
      formula: null,
    };
  }
  if (/\b(ohm's?\s*law|ohm\s+ka\s+(?:law|qanoon)|ohms\s+qanoon)\b/.test(lower)) {
    return {
      introduction: "Topic: Ohm's Law",
      explanation: useRomanUrdu
        ? "Ohm's Law ke mutabiq, kisi conductor mein guzarnay wala electric current (I) us ke siray par mojood voltage (V) ke barah-e-rast mutanasib (directly proportional) hota hai, bashartke temperature aur deegar halat mustaqil rahein."
        : "Ohm's Law states that the electric current (I) flowing through a conductor between two points is directly proportional to the voltage (V) across the two points, provided temperature and physical conditions remain constant.",
      formula: "V = I × R",
    };
  }
  if (/\b(science\s+formula|sciece\s+k\s+famula|formula\s+se\s+kia\s+muraad|formula\s+kya\s+hota)\b/.test(lower)) {
    return {
      introduction: "Topic: Scientific Formula",
      explanation: useRomanUrdu
        ? "Science mein formula kisi qudrati qanoon ya miqdaron ke darmiyan riaziyati (mathematical) talluq ko mukhtasar shakal mein likhne ka tareeqa hai. Maslan Ohm's Law mein V = I × R voltage, current, aur resistance ka talluq batata hai."
        : "In science, a formula is a concise mathematical expression showing how physical quantities relate to one another under a law or model—for example, V = I × R relates voltage, current, and resistance.",
      formula: "V = I × R",
    };
  }
  return null;
}

export function handleAllInOneDirectIntent(
  question: string,
  useRomanUrdu: boolean,
  conversation: Array<{ role: "user" | "assistant"; content: string }> = [],
): AllInOneResponse | null {
  const normalized = normalizeClean(question);

  if (GREETING_REPLIES[normalized]) {
    return {
      introduction: "Science AI Assistant",
      explanation: GREETING_REPLIES[normalized],
    };
  }

  if (isCasualAck(question)) {
    return {
      introduction: "Science AI Assistant",
      explanation: useRomanUrdu
        ? "Bilkul! Agar aap kisi topic, science calculation, story, code, ya history ke baray mein baat karna chahein to bejhijhak poochein."
        : "Sounds good! Whenever you want to explore a science topic, run a calculation, read a story, look at code, or check history, just ask.",
    };
  }

  if (isHowAreYou(question)) {
    return {
      introduction: "AI Assistant",
      explanation: useRomanUrdu
        ? "Main bilkul theek hoon, shukriya! Bataiye aaj hum kis topic par baat karein?"
        : "I am doing well, thank you! What would you like to explore today?",
    };
  }

  if (isIdentityOrName(question)) {
    return {
      introduction: "AI Assistant",
      explanation: useRomanUrdu
        ? "Mera naam Science AI Assistant hai—aik all-in-one code-controlled assistant jo pehle apni knowledge mein search kar ke Science, calculations, stories, Python/HTML code, duniya ki aam maloomat, aur mashhoor shakhsiyat ke baray mein jawab deta hai."
        : "I'm Science AI Assistant—an all-in-one code-controlled assistant that searches its knowledge base first to answer across Science, calculations, stories, Python/HTML code, world knowledge, and notable figures.",
    };
  }

  if (isRomanUrduLanguageQuestion(question)) {
    return {
      introduction: "Language Support",
      explanation:
        "Ji haan, main Roman Urdu mein bilkul baat kar sakta hoon. Aap Roman Urdu ya English mein science, calculations, stories, Python/HTML code, ya general knowledge ke baray mein pooch sakte hain.",
    };
  }

  if (isCapability(question)) {
    return {
      introduction: "All-in-One Assistant",
      explanation: useRomanUrdu
        ? "Main pehle apni knowledge entries mein search kar ke yeh sab kaam kar sakta hoon:\n• Science & Math: Physics, Chemistry, Biology, Astronomy, Earth Science, formulas, aur calculations.\n• Stories: Islamic stories, emotional stories, aur moral/general stories.\n• Coding: Python overview aur responsive HTML/CSS website starter code.\n• Duniya & History: Pakistan, continents, oceans, solar system, billionaires, aur mashhoor shakhsiyat (Mirza Ghalib, Mir Taqi Mir, Allama Iqbal, Elon Musk).\nAap English ya Roman Urdu mein sawaal pooch sakte hain."
        : "I search my knowledge base first and handle:\n• Science & Math: Physics, Chemistry, Biology, Astronomy, Earth Science, formulas, and calculations.\n• Stories: Islamic stories, emotional stories, and moral/general stories.\n• Coding: Python overview and responsive HTML/CSS starter templates.\n• World & History: Pakistan, continents, oceans, solar system, billionaires, and notable figures (Mirza Ghalib, Mir Taqi Mir, Allama Iqbal, Elon Musk).\nAsk in English or Roman Urdu anytime.",
    };
  }

  if (/\b(photo|picture|image|tasveer)\b.*\b(prompt|promp|bna|bnana|banao|do|likh)\b|\b(prompt|promp)\b.*\b(photo|picture|image|tasveer)\b/.test(question.toLowerCase())) {
    const lastAssistant = [...conversation]
      .reverse()
      .find((m) => m.role === "assistant" && m.content.trim())?.content || "";
    const isIslamicContext = /\b(bilal|musafir|allah|sabr|amanat|islamic)\b/i.test(lastAssistant);
    const promptText = isIslamicContext
      ? "A warm, cinematic illustration of a humble honest shopkeeper at a small wooden shop sharing bread and water with a tired traveler at dusk, soft golden lantern light, peaceful expression, high detail, realistic editorial art style."
      : "A cinematic, emotional scene showing a caring mother holding a handwritten notebook by a window in soft morning sunlight, warm natural tones, shallow depth of field, high detail.";
    return {
      introduction: "Image Prompt",
      explanation: useRomanUrdu
        ? `Is waqia/kahani ke mutabiq image generator ke liye yeh prompt istemal karein:\n\n"${promptText}"`
        : `Here is an image prompt based on the recent story:\n\n"${promptText}"`,
    };
  }

  if (isStoryRequest(question)) {
    return {
      introduction: "Story",
      explanation: buildStoryResponse(question, useRomanUrdu),
    };
  }

  if (isWebsiteCodeRequest(question)) {
    return {
      introduction: "Web Starter Code",
      explanation: buildWebsiteStarterResponse(useRomanUrdu),
    };
  }

  const sciMatch = matchCoreScienceTopic(question, useRomanUrdu);
  if (sciMatch) return sciMatch;

  if (isGeneralScienceDefinition(question)) {
    return {
      introduction: "Topic: Science",
      explanation: useRomanUrdu
        ? "Science kuudrati duniya aur us ke qanoonon ko mushahiday (observation), tajurbay (experiment), aur daleel ke zariye samajhne ka tareeqa hai. Is mein Physics, Chemistry, Biology, Astronomy, aur Earth Science shamil hain."
        : "Science is the systematic study of the natural world and how it works through observation, experimentation, and evidence. It spans fields such as Physics, Chemistry, Biology, Astronomy, and Earth Science.",
    };
  }

  return null;
}

function extractFocusSubject(question: string): string {
  const cleaned = question
    .toLowerCase()
    .replace(/[?.!]+/g, " ")
    .replace(
      /\b(what|is|are|the|most|difficult|hard|question|in|of|about|tell|me|explain|btao|batao|kia|kya|hai|hain|hy|ka|ki|ke|ko|aur|or|kon|kaun)\b/g,
      " ",
    )
    .replace(/\s+/g, " ")
    .trim();
  return cleaned || question.trim();
}

export function synthesizeAllInOneFallback(
  question: string,
  useRomanUrdu: boolean,
): string {
  const lower = question.toLowerCase();
  const subject = extractFocusSubject(question);

  if (useRomanUrdu) {
    if (/\b(mushkil|difficult|hard)\b.*\b(sawal|question)\b/.test(lower)) {
      return "Science mein koi aik 'sab se mushkil sawal' fix nahi hai kyunki har field ke apne baray sawal hain—maslan quantum physics aur gravity ko jorna, dark matter/dark energy ko samajhna, ya dimagh mein shaoor (consciousness) ka banna. Aap jis field ka naam lein ge, hum usay aasan alfaaz mein samjha sakte hain.";
    }

    return `Main "${subject}" ke baray mein abhi pakki/verified maloomat nahi de pa raha, lekin hum is par normal baat kar sakte hain. Agar aap is ka matlab, misaal, ya kisi khaas pehlu par guftagu karna chahein to bataiye—warna science, calculations, stories, code, aur tareekh ke sawalat bhi pooch sakte hain.`;
  }

  if (/\b(difficult|hardest|hard)\b.*\bquestion\b/.test(lower)) {
    return "In science, there isn't a single 'most difficult' question because difficulty depends on the field—examples include unifying quantum mechanics with general relativity (quantum gravity), understanding dark matter and dark energy, and explaining how consciousness emerges from brain activity. If you pick one area (like physics, space, or biology), we can break it down step by step.";
  }

  return `I don't have verified indexed details on "${subject}" right now, so I won't guess—this topic is outside the currently indexed science knowledge entries, so I cannot provide unverified facts on it. Still, we can chat normally about what you mean, or dive into science concepts, calculations, stories, code, and history whenever you want.`;
}
