import { describe, expect, it } from "vitest";
import {
  normalizeAnswerMath,
  formatAnswerExplanation,
} from "../answer-presentation";
import {
  detectConversationResponseLanguage,
} from "../language-detector";
import { physicsKnowledge } from "../knowledge/physics";

describe("Final educational quality regression", () => {
  const history = [
    {
      role: "user" as const,
      content: "Photosynthesis ko Roman Urdu mein samjhao.",
    },
    {
      role: "assistant" as const,
      content: "Photosynthesis aik qudrati amal hai.",
    },
  ];

  it("uses English for a substantive new English question", () => {
    expect(
      detectConversationResponseLanguage(
        "Explain Newton's Second Law with formula and example.",
        history,
      ),
    ).toBe("English");
  });

  it("uses Roman Urdu when requested in the current question", () => {
    expect(
      detectConversationResponseLanguage(
        "Gravity ko Roman Urdu mein samjhao.",
        [],
      ),
    ).toBe("Roman Urdu");
  });

  it("retains explicit English switching", () => {
    expect(
      detectConversationResponseLanguage(
        "english ma btao",
        history,
      ),
    ).toBe("English");
  });

  it("retains contextual follow-up language", () => {
    expect(
      detectConversationResponseLanguage(
        "Give another example.",
        history,
      ),
    ).toBe("Roman Urdu");
  });

  it("preserves a standalone Roman Urdu conversation preference", () => {
    expect(
      detectConversationResponseLanguage("Explain gravity", [
        { role: "user", content: "roman urdu ma bolo" },
        { role: "assistant", content: "Force aik push ya pull hai." },
      ]),
    ).toBe("Roman Urdu");
  });

  it("uses the latest standalone English preference", () => {
    expect(
      detectConversationResponseLanguage("Explain gravity", [
        { role: "user", content: "roman urdu ma bolo" },
        { role: "user", content: "Please answer in English" },
      ]),
    ).toBe("English");
  });

  it("uses the latest standalone Roman Urdu preference", () => {
    expect(
      detectConversationResponseLanguage("Explain gravity", [
        { role: "user", content: "Please answer in English" },
        { role: "user", content: "roman urdu ma bolo" },
      ]),
    ).toBe("Roman Urdu");
  });

  it("honors explicit English despite a standalone Roman Urdu preference", () => {
    expect(
      detectConversationResponseLanguage(
        "Explain gravity in English",
        [{ role: "user", content: "roman urdu ma bolo" }],
      ),
    ).toBe("English");
  });

  it("normalizes wave speed notation", () => {
    expect(
      normalizeAnswerMath(String.raw`Use $v = \lambda / T$.`),
    ).toBe("Use v = λ / T.");
  });

  it("normalizes Newton's formula", () => {
    expect(
      normalizeAnswerMath(String.raw`$F = m \times a$`),
    ).toBe("F = m × a");
  });

  it("normalizes simple exponents", () => {
    expect(
      normalizeAnswerMath("$m/s^2$"),
    ).toBe("m/s²");
  });

  it("normalizes grouped exponents", () => {
    expect(
      normalizeAnswerMath("$x^{-2}$"),
    ).toBe("x⁻²");
  });

  it("normalizes simple fractions with grouping", () => {
    expect(
      normalizeAnswerMath(String.raw`\(\frac{a+b}{c+d}\)`),
    ).toBe("(a+b) / (c+d)");
  });

  it("preserves unsupported mathematical expressions", () => {
    const value = String.raw`$\sqrt{x+1}$`;

    expect(normalizeAnswerMath(value)).toBe(value);
  });

  it("preserves ordinary currency text", () => {
    const value = "The price is $10 and the fee is $5.";

    expect(normalizeAnswerMath(value)).toBe(value);
  });

  it("preserves ordinary non-mathematical text", () => {
    const value = "Speed is a scalar quantity.";

    expect(normalizeAnswerMath(value)).toBe(value);
  });

  it("removes redundant leading topic headings", () => {
    expect(
      formatAnswerExplanation(
        "Topic: Force\nThe net force is 10 N.",
        true,
      ),
    ).toBe("The net force is 10 N.");
  });

  it("removes an inline redundant topic heading", () => {
    expect(
      formatAnswerExplanation(
        "Topic: Force  The net force is 10 N.",
        true,
      ),
    ).toBe("The net force is 10 N.");
  });

  it("retains headings when no structured topic exists", () => {
    const value = "Topic: Wave Speed\nThe speed is 0.5 m/s.";

    expect(
      formatAnswerExplanation(value, false),
    ).toBe(value);
  });

  it("retains substantive topic references", () => {
    const value = "The topic: force is important.";

    expect(
      formatAnswerExplanation(value, true),
    ).toBe(value);
  });

  it("preserves HTML as text without interpreting it", () => {
    const value = "<script>alert(1)</script>";

    expect(
      formatAnswerExplanation(value, false),
    ).toBe(value);
  });

  it("defines average velocity using displacement", () => {
    const velocity = physicsKnowledge.find(
      (item) => item.title === "Velocity",
    );

    expect(velocity?.explanation).toContain(
      "displacement divided by elapsed time",
    );

    expect(velocity?.explanation).toContain(
      "independent of the path travelled",
    );

    expect(velocity?.formula).toBe(
      "v = displacement / time",
    );
  });
});
