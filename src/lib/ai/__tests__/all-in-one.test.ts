import { describe, expect, it } from "vitest";
import { buildScienceAnswer } from "../answer-builder";
import type { ScienceRoute } from "../science-router";

const defaultRoute: ScienceRoute = {
  topic: "general",
  keywords: [],
  calculators: [],
  formulas: [],
  guides: [],
};

async function ask(
  question: string,
  conversation: Array<{ role: "user" | "assistant"; content: string }> = [],
) {
  return buildScienceAnswer(question, defaultRoute, conversation);
}

describe("All-in-One Deterministic Assistant", () => {
  it("handles greetings, identity, capabilities, and casual replies naturally", async () => {
    const hi = await ask("Hello");
    expect(hi.explanation.toLowerCase()).toContain("hello");

    const name = await ask("ap ka name kia hai");
    expect(name.explanation).toContain("Science AI Assistant");

    const cap = await ask("boss ap kia kia jante ho");
    expect(cap.explanation.toLowerCase()).toContain("science");

    const ok = await ask("ok");
    expect(ok.explanation).toContain("Sounds good!");

    const acha = await ask("acha");
    expect(acha.explanation).toContain("Bilkul!");
  });

  it("generates Islamic story and follow-up image prompt without repeating prior topics", async () => {
    const story = await ask("ek islamic story likh k do");
    expect(story.introduction).toBe("Story");
    expect(story.explanation).toContain("Bilal");

    const prompt = await ask("iss ki photo k liye ek promp bhi do", [
      { role: "user", content: "ek islamic story likh k do" },
      { role: "assistant", content: story.explanation },
    ]);
    expect(prompt.introduction).toBe("Image Prompt");
    expect(prompt.explanation).toContain("shopkeeper");
  });

  it("answers figures, typos, history, and ohm law cleanly", async () => {
    const bruce = await ask("bruce lee kon tha");
    expect(bruce.explanation).toContain("Bruce Lee");

    const changez = await ask("changez khan kon hi");
    expect(changez.explanation).toContain("Changez Khan");

    const pkTypo = await ask("pakintan k baare me kia jante ho");
    expect(pkTypo.explanation).toContain("14 August 1947");

    const ohm = await ask("what is ohm law in physics");
    expect(ohm.explanation).toContain("Ohm");
  });

  it("solves cramer rule with example and handles follow-up example request", async () => {
    const cramer = await ask("math ka cramer rule kia hai koi misal do");
    expect(cramer.explanation).toContain("Cramer");
    expect(cramer.explanation).toContain("x = −28 / −14 = 2");

    const followUp = await ask("koi misal do", [
      { role: "user", content: "math ka cramer rule kia hai koi misal do" },
      { role: "assistant", content: cramer.explanation },
    ]);
    expect(followUp.explanation).toContain("x = 4, y = 2");
  });
});
