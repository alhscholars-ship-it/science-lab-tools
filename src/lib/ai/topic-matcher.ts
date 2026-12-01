import { allScienceKnowledge } from "./knowledge";

export type TopicMatch = {
  title: string;
  category: string;
  confidence: number;
};

export function containsTopicTerm(
  question: string,
  keyword: string,
): boolean {
  const normalized = keyword.trim().toLowerCase();

  if (!normalized) return false;

  const escaped = normalized.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&",
  );

  return new RegExp(
    `(^|[^\\p{L}\\p{N}])${escaped}(?=$|[^\\p{L}\\p{N}])`,
    "u",
  ).test(question.toLowerCase());
}

export function matchScienceTopic(
  question: string,
): TopicMatch | null {
  const text = question.toLowerCase();

  const genericTerms = new Set([
    "mass",
    "motion",
    "distance",
    "time",
    "volume",
    "calculate",
    "formula",
  ]);

  const has = (term: string) =>
    containsTopicTerm(text, term);

  // Specialized concepts must not inherit unrelated
  // elementary formulas or calculator suggestions.
  const specializedTerms = [
    "wave speed",
    "speed of light",
    "speed of sound",
    "escape velocity",
    "angular velocity",
    "terminal velocity",
    "phase velocity",
    "group velocity",
    "probability density",
    "charge density",
    "current density",
    "energy density",
    "population density",
    "optical density",
    "relative density",
    "specific gravity",
  ];

  if (specializedTerms.some(term => has(term))) {
    return null;
  }

  const hasDensity = has("density") ||
    has("mass per unit volume");

  const hasSpeed = has("speed");
  const hasVelocity = has("velocity");

  // Comparisons must not receive a misleading single-topic card.
  if (hasSpeed && hasVelocity) return null;

  const explicitTopics = [
    hasDensity ? "Density" : null,
    hasSpeed ? "Speed" : null,
    hasVelocity ? "Velocity" : null,
  ].filter((title): title is string => title !== null);

  if (explicitTopics.length > 1) return null;

  if (explicitTopics.length === 1) {
    const title = explicitTopics[0];

    if (allScienceKnowledge.some(item => item.title === title)) {
      return {
        title,
        category: "Science",
        confidence: 0.85,
      };
    }
  }

  const matches = allScienceKnowledge.flatMap(item => {
    const keywords = [...new Set(
      item.keywords.map(keyword =>
        keyword.trim().toLowerCase()
      )
    )].filter(Boolean);

    const specificMatches = keywords.filter(keyword =>
      !genericTerms.has(keyword) && has(keyword)
    );

    if (specificMatches.length === 0) return [];

    const score = specificMatches.reduce(
      (total, keyword) =>
        total + (keyword.includes(" ") ? 3 : 2),
      0,
    );

    return [{
      title: item.title,
      score,
      confidence: Math.min(
        1,
        Math.max(
          0.3,
          specificMatches.length /
            Math.max(keywords.length, 1),
        ),
      ),
    }];
  }).sort((a, b) => b.score - a.score);

  const best = matches[0];

  if (!best) return null;

  if (matches[1]?.score === best.score) return null;

  return {
    title: best.title,
    category: "Science",
    confidence: best.confidence,
  };
}
