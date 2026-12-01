import { describe, expect, it } from "vitest";
import { calculateScience } from "../calculation-engine";
import { extractValues } from "../value-extractor";

function calculate(question: string) {
  return calculateScience(
    "physics",
    extractValues(question),
    question,
  );
}

describe("Calculation intent safety", () => {
  const suppressedQuestions = [
    "Explain the difference between speed and velocity using 100 m and 10 s.",
    "Compare speed and velocity using 100 m and 10 s.",
    "Speed versus velocity using 100 m and 10 s.",
    "Explain wave speed using wavelength 2 m and period 4 s.",
    "Explain speed of light using 100 m and 10 s.",
    "Explain speed of sound using 100 m and 10 s.",
    "Explain phase speed using 100 m and 10 s.",
    "Explain group speed using 100 m and 10 s.",
    "Explain escape speed using 100 m and 10 s.",
    "Explain angular speed using 100 m and 10 s.",
    "Explain terminal speed using 100 m and 10 s.",
    "Do not calculate speed for distance 100 m and time 10 s.",
    "Don't calculate speed for distance 100 m and time 10 s.",
    "Explain speed without calculating for 100 m and 10 s.",
    "Do not calculate kinetic energy for mass 2 kg and velocity 3 m/s.",
    "Explain force without calculating for mass 5 kg and acceleration 2 m/s².",
    "Calculate speed for distance 100 m and time 0 s.",
    "Calculate density for mass 200 g and volume 50 cm³.",
    "Calculate velocity for displacement 100 m east in 10 s.",
    "What is the mass of Earth?",
  ];

  it.each(suppressedQuestions)(
    "Suppresses unsupported or unwanted calculation: %s",
    (question) => {
      expect(calculate(question)).toBeNull();
    },
  );

  it("preserves ordinary speed calculation", () => {
    expect(
      calculate("Calculate speed for distance 100 m and time 10 s."),
    ).toEqual({
      name: "Speed Calculation",
      result: "v = d / t = 100 / 10 = 10 m/s",
    });
  });

  it("preserves ordinary force calculation", () => {
    expect(
      calculate("Calculate force for mass 5 kg and acceleration 2 m/s²."),
    ).toEqual({
      name: "Force Calculation",
      result: "F = m × a = 5 × 2 = 10 N",
    });
  });

  it("preserves kinetic energy calculation", () => {
    expect(
      calculate("Calculate kinetic energy for mass 2 kg and velocity 3 m/s."),
    ).toEqual({
      name: "Kinetic Energy Calculation",
      result: "KE = 0.5 × m × v² = 0.5 × 2 × 3² = 9 J",
    });
  });
});
