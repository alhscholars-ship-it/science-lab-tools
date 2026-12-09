import { allScienceKnowledge } from "./knowledge";

export type TopicMatch = {
  title: string;
  category: string;
  confidence: number;
  matchedKeywords?: string[];
};

export function matchScienceTopic(
  question: string,
): TopicMatch | null {
  const text = question.toLowerCase();

  let bestMatch: TopicMatch | null = null;
  let highestWeightedScore = 0;

  for (const item of allScienceKnowledge) {
    let weightedScore = 0;
    const matchedKeywords: string[] = [];

    for (const keyword of item.keywords) {
      const normalizedKeyword = keyword.trim().toLowerCase();
      if (!normalizedKeyword) continue;

      const escapedKeyword = normalizedKeyword.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&",
      );
      const keywordPattern = new RegExp(
        `(^|[^\\p{L}\\p{N}])${escapedKeyword}(?=$|[^\\p{L}\\p{N}])`,
        "u",
      );

      if (keywordPattern.test(text)) {
        matchedKeywords.push(keyword);
        weightedScore += normalizedKeyword.includes(" ") ? 2 : 1;
      }
    }

    if (weightedScore > highestWeightedScore) {
      highestWeightedScore = weightedScore;

      const ratioComponent =
        item.keywords.length > 0
          ? matchedKeywords.length / item.keywords.length
          : 0;
      const strengthComponent = Math.min(weightedScore / 3, 1);
      const confidence = Math.min(
        Number((strengthComponent * 0.75 + ratioComponent * 0.25).toFixed(4)),
        1,
      );

      bestMatch = {
        title: item.title,
        category: item.category ?? "Science",
        confidence,
        matchedKeywords,
      };
    }
  }

  return bestMatch;
}
