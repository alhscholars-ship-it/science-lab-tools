export type ScienceKnowledgeVariable = {
  symbol: string;
  name: string;
  unit?: string;
  description?: string;
};

export type ScienceKnowledgeSource = {
  name: string;
  level?: string;
  verified?: boolean;
};

export type ScienceTopicKnowledge = {
  keywords: string[];
  title: string;
  explanation: string;
  romanUrduExplanation?: string;
  definition?: string;
  formula?: string;
  formulas?: string[];
  variables?: ScienceKnowledgeVariable[];
  example?: string;
  examples?: string[];
  units?: string[];
  applications?: string[];
  commonMisconceptions?: string[];
  relatedConcepts?: string[];
  category?: string;
  source?: ScienceKnowledgeSource;
};
