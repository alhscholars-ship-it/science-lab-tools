import type { ScienceTopicKnowledge } from "./types";

export const mathematicsKnowledge: ScienceTopicKnowledge[] = [
  {
    keywords: [
      "algebra",
      "equation",
      "variable",
      "solve",
    ],

    title: "Algebra",

    category: "Mathematics",

    definition:
      "The branch of mathematics using symbols and variables to represent quantities, express general relationships, and solve equations.",

    explanation:
      "Algebra is a branch of mathematics that uses symbols and variables to represent unknown values and solve relationships between quantities.",

    formula: "x + a = b",

    example:
      "If x + 5 = 10, then x = 5.",

    units: [
      "variable",
    ],

    variables: [
      {
        symbol: "x",
        name: "Unknown variable",
        unit: "dimensionless",
        description: "Quantity solved for using inverse algebraic operations.",
      },
      {
        symbol: "a, b",
        name: "Known constants/parameters",
        unit: "dimensionless",
        description: "Given numerical values in the linear relation.",
      },
    ],

    applications: [
      "Rearranging physical and chemical formulas for an unknown quantity",
      "Modeling linear relationships and constraints in science and engineering",
    ],

    commonMisconceptions: [
      "A variable represents a changing or unknown quantity, not a fixed mystery letter with only one meaning across all problems.",
      "Any operation applied to one side of an equation must be applied to both sides to preserve equality.",
    ],

    relatedConcepts: [
      "Scientific Notation",
      "Statistics",
    ],

    source: {
      name: "ScienceCalcHub Mathematics Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },

  {
    keywords: [
      "statistics",
      "mean",
      "average",
      "standard deviation",
    ],

    title: "Statistics",

    category: "Mathematics",

    definition:
      "The mathematical discipline of collecting, summarizing, analyzing, and drawing conclusions from quantitative data.",

    explanation:
      "Statistics is the study of collecting, analyzing, interpreting, and presenting data.",

    formula: "Mean = sum of values / number of values",

    example:
      "The average of 2, 4, and 6 is 4.",

    units: [
      "data values",
    ],

    variables: [
      {
        symbol: "x̄",
        name: "Arithmetic mean",
        unit: "same as data",
        description: "Sum of observations divided by sample count n.",
      },
      {
        symbol: "n",
        name: "Sample size",
        unit: "count",
        description: "Total number of recorded observations.",
      },
    ],

    applications: [
      "Evaluating experimental repeatability, error, and spread in lab data",
      "Summarizing measurement series in science and quality control",
    ],

    commonMisconceptions: [
      "The mean can be strongly pulled by extreme outliers, whereas the median resists skew.",
      "High average precision does not automatically guarantee zero systematic bias.",
    ],

    relatedConcepts: [
      "Probability",
      "Algebra",
    ],

    source: {
      name: "ScienceCalcHub Mathematics Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },

  {
    keywords: [
      "scientific notation",
      "exponent",
      "powers of ten",
    ],

    title: "Scientific Notation",

    category: "Mathematics",

    definition:
      "A compact numerical form writing a number as a coefficient a (typically 1 ≤ |a| < 10) multiplied by an integer power of ten, 10^n.",

    explanation:
      "Scientific notation expresses very large or very small numbers using powers of ten.",

    formula: "a × 10ⁿ",

    example:
      "300000 can be written as 3 × 10⁵.",

    units: [
      "number",
    ],

    variables: [
      {
        symbol: "a",
        name: "Significand / mantissa",
        unit: "dimensionless",
        description: "Scaled decimal value preceding the power of ten.",
      },
      {
        symbol: "n",
        name: "Exponent",
        unit: "integer",
        description: "Power of ten indicating decimal shift direction and magnitude.",
      },
    ],

    applications: [
      "Writing astronomical distances, atomic scales, and Avogadro-scale counts cleanly",
      "Avoiding rounding and decimal-place errors in multi-step scientific math",
    ],

    commonMisconceptions: [
      "A negative exponent in 10^-n indicates a small number between 0 and 1 (or reciprocal), not a negative value.",
      "Significant figures are preserved in the coefficient a, not in the exponent 10^n.",
    ],

    relatedConcepts: [
      "Algebra",
      "Statistics",
    ],

    source: {
      name: "ScienceCalcHub Mathematics Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },

  {
    keywords: [
      "probability",
      "chance",
    ],

    title: "Probability",

    category: "Mathematics",

    definition:
      "A numerical measure from 0 to 1 quantifying how likely an outcome or event is to occur under a given sample space.",

    explanation:
      "Probability measures the likelihood that an event will occur.",

    formula: "Probability = favorable outcomes / total outcomes",

    example:
      "The probability of getting heads from a fair coin is 1/2.",

    units: [
      "ratio",
    ],

    variables: [
      {
        symbol: "P(E)",
        name: "Event probability",
        unit: "ratio (0 to 1)",
        description: "Likelihood of event E occurring across equally likely outcomes.",
      },
    ],

    applications: [
      "Predicting Mendelian inheritance ratios and experimental outcome likelihoods",
      "Risk modeling and statistical inference",
    ],

    commonMisconceptions: [
      "Independent events have no memory; a fair coin does not become 'due' for tails after several heads.",
      "Probabilities always lie between 0 (impossible) and 1 (certain).",
    ],

    relatedConcepts: [
      "Statistics",
      "Algebra",
    ],

    source: {
      name: "ScienceCalcHub Mathematics Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },
];
