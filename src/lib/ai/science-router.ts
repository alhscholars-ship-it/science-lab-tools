export type ScienceTopic =
  | "physics"
  | "chemistry"
  | "biology"
  | "mathematics"
  | "astronomy"
  | "earth-science"
  | "general";

export type ScienceRoute = {
  topic: ScienceTopic;
  keywords: string[];
  formulas: string[];
  calculators: string[];
  guides: string[];
};

const scienceRoutes: ScienceRoute[] = [
  {
    topic: "physics",
    keywords: [
      "force",
      "mass",
      "acceleration",
      "velocity",
      "speed",
      "energy",
      "momentum",
      "gravity",
      "motion",
      "newton",
      "work",
      "power",
    ],
    formulas: [
      "newtons-second-law",
      "kinetic-energy",
      "momentum",
    ],
    calculators: [
      "/calculators/force-calculator",
      "/calculators/kinetic-energy-calculator",
      "/calculators/momentum-calculator",
    ],
    guides: [
      "/guides/newtons-law-explained",
    ],
  },

  {
    topic: "chemistry",
    keywords: [
      "molarity",
      "molality",
      "mole",
      "solution",
      "concentration",
      "reaction",
      "atom",
      "molecule",
      "ph",
      "acid",
      "base",
      "element",
    ],
    formulas: [
      "molarity-formula",
      "molality-formula",
      "molecular-weight-formula",
    ],
    calculators: [
      "/calculators/molarity-calculator",
      "/calculators/molality-calculator",
      "/calculators/molecular-weight-calculator",
    ],
    guides: [
      "/guides/molarity-explained",
      "/guides/molality-explained",
    ],
  },

  {
    topic: "biology",
    keywords: [
      "biology",
      "dna",
      "dna replication",
      "genetic material",
      "genes",
      "genetics",
      "cell",
      "cells",
      "microbiology",
      "bacteria",
      "virus",
      "viruses",
      "photosynthesis",
      "protein",
      "evolution",
      "heredity",
      "dna ki naqal",
      "dna ki nakal",
      "dna ki replication",
      "kaise banti hai",
      "ڈی این اے",
      "جینیات",
      "خلیہ",
      "خلیات",
      "بیکٹیریا",
    ],
    formulas: [],
    calculators: [],
    guides: [],
  },

  {
    topic: "mathematics",
    keywords: [
      "equation",
      "calculate",
      "percentage",
      "average",
      "formula",
      "mean",
      "median",
      "mode",
      "regression",
      "probability",
    ],
    formulas: [],
    calculators: [
      "/calculators/mean-median-mode-calculator",
      "/calculators/linear-regression-calculator",
    ],
    guides: [],
  },

  {
    topic: "astronomy",
    keywords: [
      "astronomy",
      "planet",
      "planets",
      "star",
      "stars",
      "galaxy",
      "orbit",
      "solar system",
      "moon",
      "eclipse",
      "light year",
    ],
    formulas: [],
    calculators: [],
    guides: [],
  },

  {
    topic: "earth-science",
    keywords: [
      "earth science",
      "geology",
      "earthquake",
      "volcano",
      "rock",
      "rocks",
      "tectonic",
      "atmosphere",
      "climate",
      "weather",
      "ocean",
    ],
    formulas: [],
    calculators: [],
    guides: [],
  },
];

function hasKeywordMatch(text: string, keyword: string): boolean {
  const normalized = keyword.trim().toLowerCase();
  if (!normalized) return false;
  const escaped = normalized.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `(^|[^\\p{L}\\p{N}])${escaped}(?=$|[^\\p{L}\\p{N}])`,
    "u",
  );
  return pattern.test(text);
}

export function detectScienceTopic(
  question: string,
): ScienceRoute {
  const text = question.toLowerCase();

  let bestRoute: ScienceRoute | null = null;
  let highestScore = 0;

  for (const route of scienceRoutes) {
    let score = 0;
    for (const keyword of route.keywords) {
      if (hasKeywordMatch(text, keyword)) {
        score += keyword.includes(" ") ? 2 : 1;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestRoute = route;
    }
  }

  return (
    bestRoute ?? {
      topic: "general",
      keywords: [],
      formulas: [],
      calculators: [],
      guides: [],
    }
  );
}
