import { describe, expect, it } from "vitest";
import {
  isExampleFollowUp,
  isStandaloneLanguageSwitch,
  latestExampleSubject,
} from "../conversation-context";

const conversation = [
  {
    role: "user" as const,
    content: "Explain Newton's Second Law.",
  },
  {
    role: "assistant" as const,
    content: "Force equals mass times acceleration.",
  },
  {
    role: "user" as const,
    content: "Photosynthesis ko Roman Urdu mein samjhao.",
  },
  {
    role: "assistant" as const,
    content: "Photosynthesis aik qudrati amal hai.",
  },
];

describe("contextual example recognition", () => {
  it.each([
    "Give another example.",
    "Give an example.",
    "Show me another example.",
    "Provide more examples.",
    "Another example.",
    "One more example.",
    "Ek aur misaal do.",
    "Aur misaal batao.",
  ])("recognizes %s", (question) => {
    expect(isExampleFollowUp(question)).toBe(true);
  });

  it.each([
    "Explain respiration.",
    "Give an example of gravity.",
    "Show an example of Newton's law.",
    "Explain photosynthesis in English.",
  ])("preserves new questions: %s", (question) => {
    expect(isExampleFollowUp(question)).toBe(false);
  });

  it("uses photosynthesis rather than older physics context", () => {
    expect(
      latestExampleSubject("Give another example.", conversation),
    ).toBe("Photosynthesis ko Roman Urdu mein samjhao.");
  });

  it("skips earlier example follow-ups", () => {
    expect(
      latestExampleSubject("Another example.", [
        ...conversation,
        { role: "user", content: "Give another example." },
        { role: "assistant", content: "An example." },
      ]),
    ).toBe("Photosynthesis ko Roman Urdu mein samjhao.");
  });

  it("skips standalone language commands", () => {
    expect(
      latestExampleSubject("Another example.", [
        ...conversation,
        { role: "user", content: "Roman Urdu mein samjhao." },
      ]),
    ).toBe("Photosynthesis ko Roman Urdu mein samjhao.");
  });

  it("does not invent a subject when history is absent", () => {
    expect(latestExampleSubject("Another example.", [])).toBeNull();
  });

  it("does not override a new subject question", () => {
    expect(
      latestExampleSubject("Explain gravity.", conversation),
    ).toBeNull();
  });
});

describe("standalone translation boundaries", () => {
  it.each([
    "Roman Urdu mein samjhao.",
    "roman urdu ma bolo",
    "Reply in Roman Urdu.",
  ])("recognizes Roman Urdu translation: %s", (question) => {
    expect(
      isStandaloneLanguageSwitch(question, "Roman Urdu"),
    ).toBe(true);
  });

  it.each([
    "English ma btao.",
    "Please answer in English.",
    "In English.",
  ])("recognizes English translation: %s", (question) => {
    expect(
      isStandaloneLanguageSwitch(question, "English"),
    ).toBe(true);
  });

  it.each([
    "Photosynthesis ko Roman Urdu mein samjhao.",
    "Gravity ko Roman Urdu mein samjhao.",
  ])("preserves Roman Urdu subject requests: %s", (question) => {
    expect(
      isStandaloneLanguageSwitch(question, "Roman Urdu"),
    ).toBe(false);
  });

  it.each([
    "Explain photosynthesis in English.",
    "Explain Newton's Second Law in English.",
  ])("preserves English subject requests: %s", (question) => {
    expect(
      isStandaloneLanguageSwitch(question, "English"),
    ).toBe(false);
  });
});


describe("contextual English translation compatibility", () => {
  it.each([
    "mujhe is def ko english ma btao",
    "is definition ko english mein batao",
    "mujhe iss jawab ko english ma bato",
    "yeh answer ko english me btao",
  ])("recognizes contextual translation: %s", (question) => {
    expect(
      isStandaloneLanguageSwitch(question, "English"),
    ).toBe(true);
  });

  it.each([
    "mujhe gravity ko english ma btao",
    "mujhe photosynthesis ko english ma btao",
    "Explain velocity in English.",
    "Give an example of force in English.",
  ])("preserves substantive questions: %s", (question) => {
    expect(
      isStandaloneLanguageSwitch(question, "English"),
    ).toBe(false);
  });

  it("skips contextual translation when resolving an example subject", () => {
    expect(
      latestExampleSubject("Give another example.", [
        ...conversation,
        {
          role: "user",
          content: "mujhe is def ko english ma btao",
        },
        {
          role: "assistant",
          content: "Photosynthesis is a biological process.",
        },
      ]),
    ).toBe("Photosynthesis ko Roman Urdu mein samjhao.");
  });
});
