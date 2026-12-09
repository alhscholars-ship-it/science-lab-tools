import { describe, expect, it } from "vitest";
import { buildScienceAnswer } from "../answer-builder";
import { detectScienceTopic } from "../science-router";

describe("buildScienceAnswer code-controlled behavior without external LLM API", () => {
  it("answers English science questions using code-controlled knowledge", async () => {
    const result = await buildScienceAnswer(
      "What is Newton's Second Law?",
      detectScienceTopic("What is Newton's Second Law?"),
      [],
    );

    expect(result.introduction).toBe("Topic: Newton's Second Law");
    expect(result.explanation.length).toBeGreaterThan(0);
    expect(result.formula).toBeTruthy();
  });

  it("answers Roman Urdu science questions using Roman Urdu knowledge without Urdu script", async () => {
    const result = await buildScienceAnswer(
      "Force kya hoti hai?",
      detectScienceTopic("Force kya hoti hai?"),
      [],
    );

    expect(result.explanation).toBe(
      "Force aik dhakka ya khainchao hoti hai jo kisi cheez ki harkat, raftaar, ya simt badal sakti hai. Newton ke Second Law ke mutabiq, net force mass aur acceleration ko multiply karne se milti hai.",
    );
    expect(result.explanation).not.toMatch(/[\u0600-\u06FF]/u);
  });

  it("uses previous science topic's Roman Urdu explanation on a switch request", async () => {
    const result = await buildScienceAnswer(
      "roman ma bolo",
      detectScienceTopic("roman ma bolo"),
      [
        { role: "user", content: "Force kya hoti hai?" },
        {
          role: "assistant",
          content: "Force is a push or pull that can change an object's motion.",
        },
      ],
    );

    expect(result.explanation).toBe(
      "Force aik dhakka ya khainchao hoti hai jo kisi cheez ki harkat, raftaar, ya simt badal sakti hai. Newton ke Second Law ke mutabiq, net force mass aur acceleration ko multiply karne se milti hai.",
    );
    expect(result.explanation).not.toMatch(/[\u0600-\u06FF]/u);
  });

  it("asks which answer to rephrase when switching with no previous assistant message", async () => {
    const result = await buildScienceAnswer(
      "jawab roman urdu mein do",
      detectScienceTopic("jawab roman urdu mein do"),
      [],
    );

    expect(result.explanation).toBe(
      "Kis jawab ko Roman Urdu mein dobara samjhaun?",
    );
  });

  it("returns an honest limitation message for unknown topics instead of inventing facts", async () => {
    const result = await buildScienceAnswer(
      "Explain an unknown scientific phenomenon",
      detectScienceTopic("Explain an unknown scientific phenomenon"),
      [],
    );

    expect(result.explanation).toContain("outside the currently indexed science knowledge");
  });

  it("includes deterministic calculation results when values and formula match", async () => {
    const result = await buildScienceAnswer(
      "Calculate force for mass 5 kg and acceleration 3 m/s²",
      detectScienceTopic("Calculate force for mass 5 kg and acceleration 3 m/s²"),
      [],
    );

    expect(result.calculation).toEqual({
      name: "Force Calculation",
      result: "F = m × a = 5 × 3 = 15 N",
    });
    expect(result.explanation).toContain("F = m × a = 5 × 3 = 15 N");
  });
});
