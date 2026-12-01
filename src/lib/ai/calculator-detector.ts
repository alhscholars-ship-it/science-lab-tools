import { allScienceKnowledge } from "./knowledge";
import { matchScienceTopic } from "./topic-matcher";

export type CalculatorSuggestion = {
  name: string;
  href: string;
};

export function detectCalculator(
  question: string,
): CalculatorSuggestion | null {
  const topic = matchScienceTopic(question);

  if (!topic) return null;

  const knowledge = allScienceKnowledge.find(
    item => item.title === topic.title,
  );

  const href = knowledge?.calculators?.[0];

  if (!href) return null;

  const names: Record<string, string> = {
    "/calculators/force-calculator": "Force Calculator",
    "/calculators/density-calculator": "Density Calculator",
    "/calculators/average-speed-calculator": "Average Speed Calculator",
    "/calculators/average-velocity-calculator": "Velocity Calculator",
    "/calculators/molarity-calculator": "Molarity Calculator",
  };

  return {
    name: names[href] ?? `${topic.title} Calculator`,
    href,
  };
}
