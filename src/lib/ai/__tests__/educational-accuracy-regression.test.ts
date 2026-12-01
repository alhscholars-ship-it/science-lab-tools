import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../providers/cloud", () => ({
  generateWithCloudAI: vi.fn(),
}));

vi.mock("../providers/ollama", () => ({
  generateWithOllama: vi.fn(),
}));

import { generateWithOllama } from "../providers/ollama";
import { generateWithCloudAI } from "../providers/cloud";
import { buildScienceAnswer } from "../answer-builder";
import { matchScienceTopic } from "../topic-matcher";
import { detectCalculator } from "../calculator-detector";
import { detectScienceTopic } from "../science-router";

const cases = [
  {
    question:
      "Calculate the density of an object with a mass of 200 grams and volume of 50 cubic centimeters.",
    title: "Density",
    formula: "ρ = m / V",
    calculator: "/calculators/density-calculator",
    answer: "The density is 4 g/cm³.",
  },
  {
    question:
      "Calculate the speed of a car travelling 150 km in 3 hours. Explain the formula.",
    title: "Speed",
    formula: "Average speed = total distance / total time",
    calculator: "/calculators/average-speed-calculator",
    answer: "The average speed is 50 km/h.",
  },
  {
    question:
      "Calculate the velocity of an object with displacement of 100 meters east in 10 seconds.",
    title: "Velocity",
    formula: "v = displacement / time",
    calculator: "/calculators/average-velocity-calculator",
    answer: "The average velocity is 10 m/s east.",
  },
  {
    question:
      "Calculate the force on a 5 kg object with acceleration of 2 m/s².",
    title: "Newton's Second Law",
    formula: "F = m × a",
    calculator: "/calculators/force-calculator",
    answer: "The force is 10 N.",
  },
];

describe("Educational accuracy regression", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv("AI_PROVIDER", "ollama");
  });

  for (const item of cases) {
    it(`matches the correct topic: ${item.title}`, () => {
      expect(matchScienceTopic(item.question)?.title)
        .toBe(item.title);
    });

    it(`selects the correct calculator: ${item.title}`, () => {
      expect(detectCalculator(item.question)?.href)
        .toBe(item.calculator);
    });

    it(`builds accurate metadata: ${item.title}`, async () => {
      vi.mocked(generateWithOllama)
        .mockResolvedValue(item.answer);

      const result = await buildScienceAnswer(
        item.question,
        detectScienceTopic(item.question),
      );

      expect(result.introduction)
        .toBe(`Topic: ${item.title}`);

      expect(result.explanation).toBe(item.answer);
      expect(result.formula).toBe(item.formula);
      expect(result.calculators).toContain(item.calculator);

      if (item.title !== "Newton's Second Law") {
        expect(result.calculators)
          .not.toContain("/calculators/force-calculator");

        expect(result.guides)
          .not.toContain("/guides/newtons-second-law-explained");
      }

      expect(generateWithCloudAI).not.toHaveBeenCalled();
    });
  }

  it("does not confuse mass alone with force", () => {
    const question = "What is the mass of Earth?";

    expect(matchScienceTopic(question)?.title)
      .not.toBe("Newton's Second Law");

    expect(detectCalculator(question)?.href)
      .not.toBe("/calculators/force-calculator");
  });

  it("rejects misleading speed and velocity comparison metadata", async () => {
    const question =
      "Explain the difference between speed and velocity with formulas and examples.";

    vi.mocked(generateWithOllama).mockResolvedValue(
      "Speed is scalar while velocity is vector.",
    );

    const result = await buildScienceAnswer(
      question,
      detectScienceTopic(question),
    );

    expect(result.topicMatch).toBeNull();
    expect(result.formula).toBeNull();
    expect(result.calculators).toEqual([]);
    expect(result.guides).toEqual([]);
  });

  it("recognizes density as physics", () => {
    expect(detectScienceTopic("What is density?").topic)
      .toBe("physics");
  });

  it("does not match speed inside an unrelated word", () => {
    expect(matchScienceTopic("What is a speedboat?")?.title)
      .not.toBe("Speed");
  });

  it("keeps general knowledge free of unrelated resources", async () => {
    const question = "Who built the Taj Mahal?";

    vi.mocked(generateWithOllama)
      .mockResolvedValue("Shah Jahan commissioned it.");

    const result = await buildScienceAnswer(
      question,
      detectScienceTopic(question),
    );

    expect(result.topicMatch).toBeNull();
    expect(result.formula).toBeNull();
    expect(result.calculators).toEqual([]);
    expect(result.guides).toEqual([]);
  });

  it("does not attach force resources to photosynthesis", async () => {
    const question = "Explain photosynthesis.";

    vi.mocked(generateWithOllama).mockResolvedValue(
      "Plants use light energy to produce sugars.",
    );

    const result = await buildScienceAnswer(
      question,
      detectScienceTopic(question),
    );

    expect(result.formula).not.toBe("F = m × a");

    expect(result.calculators)
      .not.toContain("/calculators/force-calculator");

    expect(result.guides)
      .not.toContain("/guides/newtons-second-law-explained");
  });

  it("does not attach ordinary speed resources to wave speed", () => {
    expect(matchScienceTopic("Explain wave speed")?.title)
      .not.toBe("Speed");
  });

  it("does not attach ordinary density resources to probability density", () => {
    expect(matchScienceTopic("Explain probability density")?.title)
      .not.toBe("Density");
  });
});
