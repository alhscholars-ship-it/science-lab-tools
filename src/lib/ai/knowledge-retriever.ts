import { allScienceKnowledge, type ScienceTopicKnowledge } from "./knowledge";
import { matchScienceTopic, type TopicMatch } from "./topic-matcher";

export type RelatedKnowledgeMatch = {
  knowledge: ScienceTopicKnowledge;
  score: number;
};

export type KnowledgeRetrievalResult = {
  knowledge: ScienceTopicKnowledge | null;
  topic: TopicMatch | null;
  related: RelatedKnowledgeMatch[];
};

export function retrieveScienceKnowledge(
  question: string,
): KnowledgeRetrievalResult {
  const topic = matchScienceTopic(question);

  if (!topic) {
    return {
      knowledge: null,
      topic: null,
      related: [],
    };
  }

  const primaryKnowledge =
    allScienceKnowledge.find((item) => item.title === topic.title) ?? null;

  const relatedTokens = new Set<string>([
    ...(topic.matchedKeywords ?? []).map((k) => k.toLowerCase()),
    ...(primaryKnowledge?.relatedConcepts ?? []).map((c) => c.toLowerCase()),
  ]);

  const related: RelatedKnowledgeMatch[] = allScienceKnowledge
    .filter((item) => item.title !== topic.title)
    .map((item) => {
      let score = 0;
      const haystack = `${item.title} ${item.keywords.join(" ")}`.toLowerCase();
      for (const token of relatedTokens) {
        if (token.length >= 2 && haystack.includes(token)) {
          score += 1;
        }
      }
      return { knowledge: item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return {
    knowledge: primaryKnowledge,
    topic,
    related,
  };
}
