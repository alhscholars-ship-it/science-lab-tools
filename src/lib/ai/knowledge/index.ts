import type { ScienceTopicKnowledge } from "./types";

import { physicsKnowledge } from "./physics";
import { chemistryKnowledge } from "./chemistry";
import { astronomyKnowledge } from "./astronomy";
import { biologyKnowledge } from "./biology";
import { earthScienceKnowledge } from "./earth-science";
import { mathematicsKnowledge } from "./mathematics";

export type {
  ScienceTopicKnowledge,
  ScienceKnowledgeVariable,
  ScienceKnowledgeSource,
} from "./types";

export const allScienceKnowledge: ScienceTopicKnowledge[] = [
  ...physicsKnowledge,
  ...chemistryKnowledge,
  ...astronomyKnowledge,
  ...biologyKnowledge,
  ...earthScienceKnowledge,
  ...mathematicsKnowledge,
];
