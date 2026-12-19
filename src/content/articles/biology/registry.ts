export type BiologyArticle = {
  slug: string;
  calculatorSlug: string;
  title: string;
  category: string;
  level: string;
  readingMinutes: number;
  authorNote: string;
  summary: string;
  keyTakeaways: string[];
  workedExample: {
    scenario: string;
    steps: string[];
  };
  commonMistakes: string[];
  examTips: string[];
};

export const BIOLOGY_ARTICLES: BiologyArticle[] = [
  {
    "slug": "hardy-weinberg-equilibrium-guide",
    "calculatorSlug": "hardy-weinberg-equilibrium",
    "title": "HW Equilibrium: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Matric/FSc",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Hardy-Weinberg Equilibrium Calculator. Covers p + q = 1, p^2 + 2pq + q^2 = 1, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: p + q = 1, p^2 + 2pq + q^2 = 1 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Dominant allele frequency (p) (0.7 freq).",
      "steps": [
        "Step 1: Confirm units (freq) and record any dilution factor.",
        "Step 2: Apply p + q = 1, p^2 + 2pq + q^2 = 1 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive HW Equilibrium calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "recessive-allele-frequency-guide",
    "calculatorSlug": "recessive-allele-frequency",
    "title": "Recessive Allele q: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Matric/FSc",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Recessive Allele Frequency (q) Calculator. Covers q = 1 - p, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: q = 1 - p — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Dominant allele (p) (0.6 freq).",
      "steps": [
        "Step 1: Confirm units (freq) and record any dilution factor.",
        "Step 2: Apply q = 1 - p cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Recessive Allele q calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "carrier-frequency-2pq-guide",
    "calculatorSlug": "carrier-frequency-2pq",
    "title": "Carrier 2pq: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Undergrad",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Heterozygous Carrier Frequency (2pq) Calculator. Covers Carrier = 2pq, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Carrier = 2pq — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Normal allele (p) (0.95 freq).",
      "steps": [
        "Step 1: Confirm units (freq) and record any dilution factor.",
        "Step 2: Apply Carrier = 2pq cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Carrier 2pq calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "chi-square-monohybrid-guide",
    "calculatorSlug": "chi-square-monohybrid",
    "title": "Chi-Square 3:1: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Matric/FSc",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Chi-Square Monohybrid Cross (3:1) Calculator. Covers chi^2 = sum((O-E)^2/E), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: chi^2 = sum((O-E)^2/E) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Observed-Expected^2 (16 count).",
      "steps": [
        "Step 1: Confirm units (count, x, count) and record any dilution factor.",
        "Step 2: Apply chi^2 = sum((O-E)^2/E) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Chi-Square 3:1 calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "chi-square-dihybrid-guide",
    "calculatorSlug": "chi-square-dihybrid",
    "title": "Chi-Square 9:3:3:1: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Undergrad",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Chi-Square Dihybrid Cross (9:3:3:1) Calculator. Covers chi^2 = sum((O-E)^2/E), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: chi^2 = sum((O-E)^2/E) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Sum (O-E)^2 (25 count).",
      "steps": [
        "Step 1: Confirm units (count, x, count) and record any dilution factor.",
        "Step 2: Apply chi^2 = sum((O-E)^2/E) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Chi-Square 9:3:3:1 calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "recombination-frequency-cm-guide",
    "calculatorSlug": "recombination-frequency-cm",
    "title": "Recombination cM: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Undergrad",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Recombination Frequency (cM) Calculator. Covers RF = (Recombinant / Total) x 100, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: RF = (Recombinant / Total) x 100 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Recombinant offspring (18 count).",
      "steps": [
        "Step 1: Confirm units (count, %, count) and record any dilution factor.",
        "Step 2: Apply RF = (Recombinant / Total) x 100 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Recombination cM calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "map-distance-centimorgans-guide",
    "calculatorSlug": "map-distance-centimorgans",
    "title": "Map Distance: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Undergrad",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Genetic Map Distance (Centimorgans) Calculator. Covers d(cM) = RF%, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: d(cM) = RF% — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Crossover progeny (12 count).",
      "steps": [
        "Step 1: Confirm units (count, %, count) and record any dilution factor.",
        "Step 2: Apply d(cM) = RF% cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Map Distance calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "inbreeding-coefficient-f-guide",
    "calculatorSlug": "inbreeding-coefficient-f",
    "title": "Inbreeding F: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Undergrad",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Inbreeding Coefficient (F) Calculator. Covers F = (Ho - He) / He, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: F = (Ho - He) / He — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Expected Het (He) (0.48 freq).",
      "steps": [
        "Step 1: Confirm units (freq, x, freq) and record any dilution factor.",
        "Step 2: Apply F = (Ho - He) / He cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Inbreeding F calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "allele-count-frequency-guide",
    "calculatorSlug": "allele-count-frequency",
    "title": "Allele Freq: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Matric/FSc",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Allele Count to Frequency Calculator. Covers f(A) = (2AA + Aa) / 2N, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: f(A) = (2AA + Aa) / 2N — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Allele copies (2AA+Aa) (140 alleles).",
      "steps": [
        "Step 1: Confirm units (alleles, x, alleles) and record any dilution factor.",
        "Step 2: Apply f(A) = (2AA + Aa) / 2N cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Allele Freq calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "genetic-drift-variance-guide",
    "calculatorSlug": "genetic-drift-variance",
    "title": "Drift Variance: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Undergrad",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Genetic Drift Allele Variance Calculator. Covers Var(dp) = p(1-p)/(2N), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Var(dp) = p(1-p)/(2N) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using p(1-p) (0.21 freq).",
      "steps": [
        "Step 1: Confirm units (freq, gen, alleles) and record any dilution factor.",
        "Step 2: Apply Var(dp) = p(1-p)/(2N) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Drift Variance calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "effective-population-size-ne-guide",
    "calculatorSlug": "effective-population-size-ne",
    "title": "Effective Pop Ne: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Undergrad",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Effective Population Size (Ne) Calculator. Covers Ne = 4(Nm x Nf)/(Nm + Nf), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Ne = 4(Nm x Nf)/(Nm + Nf) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using 4 x Nm (80 ind).",
      "steps": [
        "Step 1: Confirm units (ind, ind, ind) and record any dilution factor.",
        "Step 2: Apply Ne = 4(Nm x Nf)/(Nm + Nf) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Effective Pop Ne calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "selection-coefficient-fitness-guide",
    "calculatorSlug": "selection-coefficient-fitness",
    "title": "Relative Fitness: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Undergrad",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Selection Coefficient & Relative Fitness Calculator. Covers s = 1 - w, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: s = 1 - w — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Survivor rate (0.85 freq).",
      "steps": [
        "Step 1: Confirm units (freq, x, freq) and record any dilution factor.",
        "Step 2: Apply s = 1 - w cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Relative Fitness calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "mutation-rate-per-generation-guide",
    "calculatorSlug": "mutation-rate-per-generation",
    "title": "Mutation Rate: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Undergrad",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Mutation Rate per Generation Calculator. Covers mu = Mutants / (N x G), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: mu = Mutants / (N x G) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Observed mutants (5 count).",
      "steps": [
        "Step 1: Confirm units (count, x, count) and record any dilution factor.",
        "Step 2: Apply mu = Mutants / (N x G) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Mutation Rate calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "heterozygosity-expected-he-guide",
    "calculatorSlug": "heterozygosity-expected-he",
    "title": "Expected He: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Undergrad",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Expected Heterozygosity (He) Calculator. Covers He = 2pq, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: He = 2pq — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Allele p (0.55 freq).",
      "steps": [
        "Step 1: Confirm units (freq) and record any dilution factor.",
        "Step 2: Apply He = 2pq cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Expected He calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "punnett-dominant-ratio-guide",
    "calculatorSlug": "punnett-dominant-ratio",
    "title": "Punnett Ratio: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Matric/FSc",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Punnett Square Dominant Ratio Estimator. Covers Dom = p^2 + 2pq, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Dom = p^2 + 2pq — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Dominant allele (p) (0.5 freq).",
      "steps": [
        "Step 1: Confirm units (freq) and record any dilution factor.",
        "Step 2: Apply Dom = p^2 + 2pq cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Punnett Ratio calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "linkage-disequilibrium-d-guide",
    "calculatorSlug": "linkage-disequilibrium-d",
    "title": "LD (D): Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Undergrad",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Linkage Disequilibrium (D) Estimator. Covers D = P(AB) - P(A)P(B), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: D = P(AB) - P(A)P(B) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Haplotype P(AB) (0.42 freq).",
      "steps": [
        "Step 1: Confirm units (freq, x, x) and record any dilution factor.",
        "Step 2: Apply D = P(AB) - P(A)P(B) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive LD (D) calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "fixation-probability-neutral-guide",
    "calculatorSlug": "fixation-probability-neutral",
    "title": "Fixation Prob: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Undergrad",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Neutral Mutation Fixation Probability Calculator. Covers P(fix) = 1 / (2N), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: P(fix) = 1 / (2N) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Copies (k) (1 count).",
      "steps": [
        "Step 1: Confirm units (count, x, alleles) and record any dilution factor.",
        "Step 2: Apply P(fix) = 1 / (2N) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Fixation Prob calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "molecular-clock-divergence-guide",
    "calculatorSlug": "molecular-clock-divergence",
    "title": "Molecular Clock: Formula, Worked Example & Exam Guide",
    "category": "genetics-evolution",
    "level": "Undergrad",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Molecular Clock Divergence Time Calculator. Covers t = d / (2r), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: t = d / (2r) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Sequence divergence (d) (0.04 subs/site).",
      "steps": [
        "Step 1: Confirm units (subs/site, Myr, subs/Myr) and record any dilution factor.",
        "Step 2: Apply t = d / (2r) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Molecular Clock calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "dna-concentration-a260-guide",
    "calculatorSlug": "dna-concentration-a260",
    "title": "DNA A260: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for DNA Concentration (A260) Calculator. Covers [DNA] = A260 x 50 x DF, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: [DNA] = A260 x 50 x DF — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Absorbance (A260) (0.42 OD).",
      "steps": [
        "Step 1: Confirm units (OD, ug/mL/OD, x, OD) and record any dilution factor.",
        "Step 2: Apply [DNA] = A260 x 50 x DF cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive DNA A260 calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "rna-concentration-a260-guide",
    "calculatorSlug": "rna-concentration-a260",
    "title": "RNA A260: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for RNA Concentration (A260) Calculator. Covers [RNA] = A260 x 40 x DF, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: [RNA] = A260 x 40 x DF — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Absorbance (A260) (0.35 OD).",
      "steps": [
        "Step 1: Confirm units (OD, ug/mL/OD, x, OD) and record any dilution factor.",
        "Step 2: Apply [RNA] = A260 x 40 x DF cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive RNA A260 calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "ssdna-concentration-a260-guide",
    "calculatorSlug": "ssdna-concentration-a260",
    "title": "ssDNA A260: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for ssDNA / Oligo Concentration (A260) Calculator. Covers [ssDNA] = A260 x 33 x DF, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: [ssDNA] = A260 x 33 x DF — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Absorbance (A260) (0.5 OD).",
      "steps": [
        "Step 1: Confirm units (OD, ug/mL/OD, x) and record any dilution factor.",
        "Step 2: Apply [ssDNA] = A260 x 33 x DF cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive ssDNA A260 calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "pcr-primer-tm-guide",
    "calculatorSlug": "pcr-primer-tm",
    "title": "PCR Tm/Ta: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for PCR Primer Melting & Annealing Temp (Tm/Ta). Covers Tm = 81.5 + 0.41(%GC) - 675/L + 16.6 log10([Na+]), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Tm = 81.5 + 0.41(%GC) - 675/L + 16.6 log10([Na+]) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Primer length (20 bp).",
      "steps": [
        "Step 1: Confirm units (bp, %, mM) and record any dilution factor.",
        "Step 2: Apply Tm = 81.5 + 0.41(%GC) - 675/L + 16.6 log10([Na+]) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive PCR Tm/Ta calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "c1v1-dilution-lab-guide",
    "calculatorSlug": "c1v1-dilution-lab",
    "title": "C1V1 Dilution: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Biology Stock Dilution (C1V1 = C2V2) Calculator. Covers V2 = (C1 x V1) / C2, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: V2 = (C1 x V1) / C2 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Stock concentration (C1) (100 mM).",
      "steps": [
        "Step 1: Confirm units (mM, uL, mM) and record any dilution factor.",
        "Step 2: Apply V2 = (C1 x V1) / C2 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive C1V1 Dilution calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "pcr-master-mix-scaler-guide",
    "calculatorSlug": "pcr-master-mix-scaler",
    "title": "PCR Master Mix: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for PCR Master Mix Scaler Calculator. Covers Total = Vol/rxn x (N + extra), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Total = Vol/rxn x (N + extra) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Volume per reaction (25 uL).",
      "steps": [
        "Step 1: Confirm units (uL, rxn, x) and record any dilution factor.",
        "Step 2: Apply Total = Vol/rxn x (N + extra) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive PCR Master Mix calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "dna-molarity-from-ngul-guide",
    "calculatorSlug": "dna-molarity-from-ngul",
    "title": "DNA Molarity: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for DNA Molarity (nM) from ng/uL Calculator. Covers nM = (ng/uL x 10^6) / (bp x 650), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: nM = (ng/uL x 10^6) / (bp x 650) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Concentration (50 ng/uL).",
      "steps": [
        "Step 1: Confirm units (ng/uL, x, bp) and record any dilution factor.",
        "Step 2: Apply nM = (ng/uL x 10^6) / (bp x 650) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive DNA Molarity calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "dsdna-copy-number-guide",
    "calculatorSlug": "dsdna-copy-number",
    "title": "DNA Copies: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for dsDNA Copy Number Calculator. Covers Copies = (ng x 6.022e23) / (bp x 1e9 x 650), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Copies = (ng x 6.022e23) / (bp x 1e9 x 650) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using DNA mass (10 ng).",
      "steps": [
        "Step 1: Confirm units (ng, x, bp) and record any dilution factor.",
        "Step 2: Apply Copies = (ng x 6.022e23) / (bp x 1e9 x 650) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive DNA Copies calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "ligation-insert-mass-guide",
    "calculatorSlug": "ligation-insert-mass",
    "title": "Ligation Ratio: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for DNA Ligation Insert-to-Vector Ratio Calculator. Covers Insert ng = (Vector ng x Insert bp / Vector bp) x ratio, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Insert ng = (Vector ng x Insert bp / Vector bp) x ratio — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Vector mass (ng) (50 ng).",
      "steps": [
        "Step 1: Confirm units (ng, bp, bp) and record any dilution factor.",
        "Step 2: Apply Insert ng = (Vector ng x Insert bp / Vector bp) x ratio cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Ligation Ratio calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "serial-dilution-factor-guide",
    "calculatorSlug": "serial-dilution-factor",
    "title": "Serial Dilution: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Serial Dilution Final Concentration Calculator. Covers Cf = Ci / DF^n, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Cf = Ci / DF^n — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Initial conc (100 mM).",
      "steps": [
        "Step 1: Confirm units (mM, x, x) and record any dilution factor.",
        "Step 2: Apply Cf = Ci / DF^n cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Serial Dilution calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "primer-resuspension-volume-guide",
    "calculatorSlug": "primer-resuspension-volume",
    "title": "Oligo 100 uM: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Oligo/Primer Resuspension Volume (100 uM). Covers V(uL) = nmol x 10, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: V(uL) = nmol x 10 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Oligo yield (25 nmol).",
      "steps": [
        "Step 1: Confirm units (nmol, uL/nmol, x) and record any dilution factor.",
        "Step 2: Apply V(uL) = nmol x 10 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Oligo 100 uM calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "agarose-gel-mass-guide",
    "calculatorSlug": "agarose-gel-mass",
    "title": "Agarose Mass: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Agarose Gel Mass Calculator. Covers Mass(g) = (% x Volume mL) / 100, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Mass(g) = (% x Volume mL) / 100 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Gel percentage (1.5 %).",
      "steps": [
        "Step 1: Confirm units (%, mL, x) and record any dilution factor.",
        "Step 2: Apply Mass(g) = (% x Volume mL) / 100 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Agarose Mass calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "tae-buffer-dilution-guide",
    "calculatorSlug": "tae-buffer-dilution",
    "title": "TAE/TBE 1x: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for 50x TAE/TBE Buffer to 1x Dilution Calculator. Covers V1 = (C2 x V2) / C1, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: V1 = (C2 x V2) / C1 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Stock (x) (50 x).",
      "steps": [
        "Step 1: Confirm units (x, mL, x) and record any dilution factor.",
        "Step 2: Apply V1 = (C2 x V2) / C1 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive TAE/TBE 1x calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "qpcr-fold-change-ddct-guide",
    "calculatorSlug": "qpcr-fold-change-ddct",
    "title": "qPCR 2^-ddCt: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for qPCR Fold Change (2^-ddCt) Estimator. Covers Fold = 2^(-ddCt), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Fold = 2^(-ddCt) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Reference qty (1 x).",
      "steps": [
        "Step 1: Confirm units (x, x, x) and record any dilution factor.",
        "Step 2: Apply Fold = 2^(-ddCt) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive qPCR 2^-ddCt calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "transformation-efficiency-guide",
    "calculatorSlug": "transformation-efficiency",
    "title": "Transf. Efficiency: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Bacterial Transformation Efficiency (cfu/ug). Covers Eff = (Colonies / ug DNA) x DF, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Eff = (Colonies / ug DNA) x DF — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Colonies counted (120 cfu).",
      "steps": [
        "Step 1: Confirm units (cfu, x, ug) and record any dilution factor.",
        "Step 2: Apply Eff = (Colonies / ug DNA) x DF cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Transf. Efficiency calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "nanodrop-a260-a280-purity-guide",
    "calculatorSlug": "nanodrop-a260-a280-purity",
    "title": "A260/A280 Purity: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for NanoDrop A260/A280 Purity Ratio Calculator. Covers Purity = A260 / A280, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Purity = A260 / A280 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using A260 (0.9 OD).",
      "steps": [
        "Step 1: Confirm units (OD, ug/mL/OD, x, OD) and record any dilution factor.",
        "Step 2: Apply Purity = A260 / A280 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive A260/A280 Purity calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "pcr-amplicon-yield-guide",
    "calculatorSlug": "pcr-amplicon-yield",
    "title": "PCR 2^n Yield: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Undergrad",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for PCR Amplicon Theoretical Yield (2^n) Calculator. Covers Copies = N0 x 2^cycles, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Copies = N0 x 2^cycles — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Initial copies (100 copies).",
      "steps": [
        "Step 1: Confirm units (copies, x, x) and record any dilution factor.",
        "Step 2: Apply Copies = N0 x 2^cycles cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive PCR 2^n Yield calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "protein-concentration-bradford-guide",
    "calculatorSlug": "protein-concentration-bradford",
    "title": "Bradford Protein: Formula, Worked Example & Exam Guide",
    "category": "molecular-biology-lab-prep",
    "level": "Lab Bench",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Protein Concentration (Bradford Standard) Calculator. Covers Conc = (A595 - b) / m x DF, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Conc = (A595 - b) / m x DF — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using A595 reading (0.45 OD).",
      "steps": [
        "Step 1: Confirm units (OD, ug/mL/OD, x) and record any dilution factor.",
        "Step 2: Apply Conc = (A595 - b) / m x DF cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Bradford Protein calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "hemocytometer-cell-density-guide",
    "calculatorSlug": "hemocytometer-cell-density",
    "title": "Hemocytometer: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Lab Bench",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Hemocytometer Cell Density Calculator. Covers cells/mL = (Cells / Squares) x DF x 10^4, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: cells/mL = (Cells / Squares) x DF x 10^4 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Total cells counted (160 cells).",
      "steps": [
        "Step 1: Confirm units (cells, squares, x) and record any dilution factor.",
        "Step 2: Apply cells/mL = (Cells / Squares) x DF x 10^4 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Hemocytometer calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "cell-viability-percent-guide",
    "calculatorSlug": "cell-viability-percent",
    "title": "Cell Viability: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Lab Bench",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Cell Viability (%) Trypan Blue Calculator. Covers Viability = (Live / Total) x 100, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Viability = (Live / Total) x 100 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Live cells (145 cells).",
      "steps": [
        "Step 1: Confirm units (cells, cells, %) and record any dilution factor.",
        "Step 2: Apply Viability = (Live / Total) x 100 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Cell Viability calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "microscopy-total-magnification-guide",
    "calculatorSlug": "microscopy-total-magnification",
    "title": "Total Mag: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Matric/FSc",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Microscope Total Magnification Calculator. Covers M_total = M_ocular x M_objective, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: M_total = M_ocular x M_objective — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Ocular lens (eyepiece) (10 x).",
      "steps": [
        "Step 1: Confirm units (x, x) and record any dilution factor.",
        "Step 2: Apply M_total = M_ocular x M_objective cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Total Mag calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "microscope-field-of-view-guide",
    "calculatorSlug": "microscope-field-of-view",
    "title": "FOV Diameter: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Matric/FSc",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Microscope Field of View (FOV) Calculator. Covers FOV2 = (FOV1 x M1) / M2, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: FOV2 = (FOV1 x M1) / M2 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Known FOV1 (mm) (4.5 mm).",
      "steps": [
        "Step 1: Confirm units (mm, x, x) and record any dilution factor.",
        "Step 2: Apply FOV2 = (FOV1 x M1) / M2 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive FOV Diameter calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "specimen-actual-size-guide",
    "calculatorSlug": "specimen-actual-size",
    "title": "Actual Size: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Matric/FSc",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Specimen Actual Size from Image Calculator. Covers Actual = Image Size / Magnification, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Actual = Image Size / Magnification — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Image size (mm) (20 mm).",
      "steps": [
        "Step 1: Confirm units (mm, um/mm, x) and record any dilution factor.",
        "Step 2: Apply Actual = Image Size / Magnification cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Actual Size calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "bacterial-doubling-time-guide",
    "calculatorSlug": "bacterial-doubling-time",
    "title": "Doubling Time: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Undergrad",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Bacterial Doubling Time (Td) Calculator. Covers Td = t / log2(N/N0), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Td = t / log2(N/N0) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Elapsed time (min) (120 min).",
      "steps": [
        "Step 1: Confirm units (min, x, min^-1) and record any dilution factor.",
        "Step 2: Apply Td = t / log2(N/N0) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Doubling Time calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "specific-growth-rate-mu-guide",
    "calculatorSlug": "specific-growth-rate-mu",
    "title": "Growth Rate mu: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Undergrad",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Specific Growth Rate (mu) Calculator. Covers mu = (ln N - ln N0) / t, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: mu = (ln N - ln N0) / t — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using ln(N/N0) (1.386 nat).",
      "steps": [
        "Step 1: Confirm units (nat, x, h) and record any dilution factor.",
        "Step 2: Apply mu = (ln N - ln N0) / t cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Growth Rate mu calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "cell-surface-area-volume-guide",
    "calculatorSlug": "cell-surface-area-volume",
    "title": "SA:V Ratio: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Matric/FSc",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Cell Surface-Area-to-Volume Ratio (Cube). Covers SA:V = 6 / s, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: SA:V = 6 / s — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Constant (6) (6 x).",
      "steps": [
        "Step 1: Confirm units (x, x, um) and record any dilution factor.",
        "Step 2: Apply SA:V = 6 / s cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive SA:V Ratio calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "mitotic-index-calculator-guide",
    "calculatorSlug": "mitotic-index-calculator",
    "title": "Mitotic Index: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Matric/FSc",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Mitotic Index (%) Calculator. Covers MI = (Dividing / Total) x 100, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: MI = (Dividing / Total) x 100 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Dividing cells (24 cells).",
      "steps": [
        "Step 1: Confirm units (cells, %, cells) and record any dilution factor.",
        "Step 2: Apply MI = (Dividing / Total) x 100 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Mitotic Index calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "osmolarity-biology-guide",
    "calculatorSlug": "osmolarity-biology",
    "title": "Osmolarity: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Undergrad",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Solution Osmolarity (mOsm/L) Calculator. Covers Osm = i x M x 1000, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Osm = i x M x 1000 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using van t Hoff factor (i) (2 ions).",
      "steps": [
        "Step 1: Confirm units (ions, M, x) and record any dilution factor.",
        "Step 2: Apply Osm = i x M x 1000 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Osmolarity calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "cell-seeding-volume-guide",
    "calculatorSlug": "cell-seeding-volume",
    "title": "Seeding Volume: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Lab Bench",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Cell Seeding Volume Calculator. Covers V = Target cells / Stock density, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: V = Target cells / Stock density — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Target cells (500000 cells).",
      "steps": [
        "Step 1: Confirm units (cells, mL, cells/mL) and record any dilution factor.",
        "Step 2: Apply V = Target cells / Stock density cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Seeding Volume calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "od600-to-cells-guide",
    "calculatorSlug": "od600-to-cells",
    "title": "OD600 Cells: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Lab Bench",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for OD600 to E. coli Cells/mL Estimator. Covers cells/mL approx OD600 x 8 x 10^8, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: cells/mL approx OD600 x 8 x 10^8 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using OD600 reading (0.6 OD).",
      "steps": [
        "Step 1: Confirm units (OD, x, x) and record any dilution factor.",
        "Step 2: Apply cells/mL approx OD600 x 8 x 10^8 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive OD600 Cells calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "microscopy-resolution-abbe-guide",
    "calculatorSlug": "microscopy-resolution-abbe",
    "title": "Abbe Limit: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Undergrad",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Abbe Diffraction Limit Resolution Calculator. Covers d = lambda / (2 x NA), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: d = lambda / (2 x NA) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Wavelength (nm) (550 nm).",
      "steps": [
        "Step 1: Confirm units (nm, x, NA) and record any dilution factor.",
        "Step 2: Apply d = lambda / (2 x NA) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Abbe Limit calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "numerical-aperture-estimate-guide",
    "calculatorSlug": "numerical-aperture-estimate",
    "title": "Objective NA: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Undergrad",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Objective Numerical Aperture (NA) Estimator. Covers NA = n x sin(theta), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: NA = n x sin(theta) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Refractive index (n) (1.51 n).",
      "steps": [
        "Step 1: Confirm units (n, ratio, x) and record any dilution factor.",
        "Step 2: Apply NA = n x sin(theta) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Objective NA calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "generation-count-n-guide",
    "calculatorSlug": "generation-count-n",
    "title": "Generations n: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Undergrad",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Number of Cell Generations (n) Calculator. Covers n = log2(N/N0), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: n = log2(N/N0) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using log10(N/N0) (2 log).",
      "steps": [
        "Step 1: Confirm units (log, x, x) and record any dilution factor.",
        "Step 2: Apply n = log2(N/N0) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Generations n calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "diffusion-time-cell-guide",
    "calculatorSlug": "diffusion-time-cell",
    "title": "Diffusion Time: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Undergrad",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Diffusion Time Across Cell (t = x^2/2D). Covers t = x^2 / (2D), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: t = x^2 / (2D) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Distance squared (x^2) (100 um^2).",
      "steps": [
        "Step 1: Confirm units (um^2, x, um^2/s) and record any dilution factor.",
        "Step 2: Apply t = x^2 / (2D) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Diffusion Time calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "water-potential-plant-guide",
    "calculatorSlug": "water-potential-plant",
    "title": "Water Potential: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Matric/FSc",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Plant Cell Water Potential (Psi = Psi_s + Psi_p). Covers Psi = Psi_s + Psi_p, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Psi = Psi_s + Psi_p — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Solute potential (-0.8 MPa).",
      "steps": [
        "Step 1: Confirm units (MPa, x, x) and record any dilution factor.",
        "Step 2: Apply Psi = Psi_s + Psi_p cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Water Potential calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "confluency-area-ratio-guide",
    "calculatorSlug": "confluency-area-ratio",
    "title": "Confluency %: Formula, Worked Example & Exam Guide",
    "category": "cell-biology-microscopy",
    "level": "Lab Bench",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Culture Dish Confluency Estimator. Covers Confluency = (Covered / Total) x 100, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Confluency = (Covered / Total) x 100 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Covered area (cm^2) (7.2 cm^2).",
      "steps": [
        "Step 1: Confirm units (cm^2, %, cm^2) and record any dilution factor.",
        "Step 2: Apply Confluency = (Covered / Total) x 100 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Confluency % calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "cardiac-output-hr-sv-guide",
    "calculatorSlug": "cardiac-output-hr-sv",
    "title": "Cardiac Output: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Matric/FSc",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Cardiac Output (CO = HR x SV) Calculator. Covers CO = (HR x SV) / 1000, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: CO = (HR x SV) / 1000 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Heart rate (HR) (72 bpm).",
      "steps": [
        "Step 1: Confirm units (bpm, mL/beat) and record any dilution factor.",
        "Step 2: Apply CO = (HR x SV) / 1000 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Cardiac Output calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "stroke-volume-edv-esv-guide",
    "calculatorSlug": "stroke-volume-edv-esv",
    "title": "Stroke Volume: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Undergrad",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Stroke Volume (SV = EDV - ESV) Reference. Covers SV = EDV - ESV, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: SV = EDV - ESV — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using CO (mL/min) (5040 mL/min).",
      "steps": [
        "Step 1: Confirm units (mL/min, min) and record any dilution factor.",
        "Step 2: Apply SV = EDV - ESV cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Stroke Volume calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "mean-arterial-pressure-guide",
    "calculatorSlug": "mean-arterial-pressure",
    "title": "MAP Reference: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Undergrad",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Mean Arterial Pressure (MAP) Reference. Covers MAP = (SBP + 2xDBP) / 3, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: MAP = (SBP + 2xDBP) / 3 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using SBP + 2xDBP (280 mmHg).",
      "steps": [
        "Step 1: Confirm units (mmHg, x, x) and record any dilution factor.",
        "Step 2: Apply MAP = (SBP + 2xDBP) / 3 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive MAP Reference calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "pulse-pressure-reference-guide",
    "calculatorSlug": "pulse-pressure-reference",
    "title": "Pulse Pressure: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Matric/FSc",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Pulse Pressure (SBP - DBP) Reference. Covers PP = SBP - DBP, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: PP = SBP - DBP — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using PP value (40 mmHg).",
      "steps": [
        "Step 1: Confirm units (mmHg, x, x) and record any dilution factor.",
        "Step 2: Apply PP = SBP - DBP cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Pulse Pressure calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "bmi-educational-reference-guide",
    "calculatorSlug": "bmi-educational-reference",
    "title": "BMI Reference: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Matric/FSc",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for BMI Educational Reference Calculator. Covers BMI = mass(kg) / height(m)^2, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: BMI = mass(kg) / height(m)^2 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Mass (70 kg).",
      "steps": [
        "Step 1: Confirm units (kg, x, m^2) and record any dilution factor.",
        "Step 2: Apply BMI = mass(kg) / height(m)^2 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive BMI Reference calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "bmr-educational-reference-guide",
    "calculatorSlug": "bmr-educational-reference",
    "title": "BMR Reference: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Undergrad",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for BMR (Resting Energy) Educational Reference. Covers BMR = 10W + 6.25H - 5A + s, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: BMR = 10W + 6.25H - 5A + s — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Energy base (1650 kcal/day).",
      "steps": [
        "Step 1: Confirm units (kcal/day, x, x) and record any dilution factor.",
        "Step 2: Apply BMR = 10W + 6.25H - 5A + s cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive BMR Reference calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "ejection-fraction-reference-guide",
    "calculatorSlug": "ejection-fraction-reference",
    "title": "Ejection Fraction: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Undergrad",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Cardiac Ejection Fraction (%) Reference. Covers EF = (SV / EDV) x 100, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: EF = (SV / EDV) x 100 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Stroke volume (70 mL).",
      "steps": [
        "Step 1: Confirm units (mL, %/mL) and record any dilution factor.",
        "Step 2: Apply EF = (SV / EDV) x 100 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Ejection Fraction calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "minute-ventilation-ve-guide",
    "calculatorSlug": "minute-ventilation-ve",
    "title": "Minute Vent.: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Matric/FSc",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Minute Ventilation (VE = RR x VT) Calculator. Covers VE = RR x VT / 1000, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: VE = RR x VT / 1000 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Respiratory rate (14 breaths/min).",
      "steps": [
        "Step 1: Confirm units (breaths/min, mL) and record any dilution factor.",
        "Step 2: Apply VE = RR x VT / 1000 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Minute Vent. calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "alveolar-ventilation-va-guide",
    "calculatorSlug": "alveolar-ventilation-va",
    "title": "Alveolar Vent.: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Undergrad",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Alveolar Ventilation (VA) Calculator. Covers VA = RR x (VT - VD) / 1000, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: VA = RR x (VT - VD) / 1000 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Resp. rate (14 breaths/min).",
      "steps": [
        "Step 1: Confirm units (breaths/min, mL) and record any dilution factor.",
        "Step 2: Apply VA = RR x (VT - VD) / 1000 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Alveolar Vent. calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "creatinine-clearance-edu-guide",
    "calculatorSlug": "creatinine-clearance-edu",
    "title": "CrCl Reference: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Undergrad",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Creatinine Clearance (Educational Equation). Covers CrCl = ((140-age)xwt) / (72xSCr), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: CrCl = ((140-age)xwt) / (72xSCr) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using (140-age)xwt (7000 kg.y).",
      "steps": [
        "Step 1: Confirm units (kg.y, x, mg/dL) and record any dilution factor.",
        "Step 2: Apply CrCl = ((140-age)xwt) / (72xSCr) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive CrCl Reference calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "total-peripheral-resistance-guide",
    "calculatorSlug": "total-peripheral-resistance",
    "title": "TPR Reference: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Undergrad",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Total Peripheral Resistance (TPR = MAP/CO). Covers TPR = MAP / CO, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: TPR = MAP / CO — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using MAP (93 mmHg).",
      "steps": [
        "Step 1: Confirm units (mmHg, x, L/min) and record any dilution factor.",
        "Step 2: Apply TPR = MAP / CO cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive TPR Reference calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "blood-volume-estimate-guide",
    "calculatorSlug": "blood-volume-estimate",
    "title": "Blood Volume: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Matric/FSc",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Estimated Blood Volume (70 mL/kg) Reference. Covers BV = Mass(kg) x 70 / 1000, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: BV = Mass(kg) x 70 / 1000 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Mass (70 kg).",
      "steps": [
        "Step 1: Confirm units (kg, mL/kg) and record any dilution factor.",
        "Step 2: Apply BV = Mass(kg) x 70 / 1000 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Blood Volume calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "vo2-fick-equation-guide",
    "calculatorSlug": "vo2-fick-equation",
    "title": "Fick VO2: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Undergrad",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for VO2 Estimate (Fick Principle) Calculator. Covers VO2 = CO x (a-v O2 diff), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: VO2 = CO x (a-v O2 diff) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using CO (L/min) (5 L/min).",
      "steps": [
        "Step 1: Confirm units (L/min, mL/L) and record any dilution factor.",
        "Step 2: Apply VO2 = CO x (a-v O2 diff) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Fick VO2 calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "oxygen-content-blood-guide",
    "calculatorSlug": "oxygen-content-blood",
    "title": "CaO2 Reference: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Undergrad",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Arterial Oxygen Content (CaO2) Reference. Covers CaO2 approx 1.34 x Hb x SaO2, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: CaO2 approx 1.34 x Hb x SaO2 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using 1.34 x Hb (20.1 mL/dL).",
      "steps": [
        "Step 1: Confirm units (mL/dL, ratio, x) and record any dilution factor.",
        "Step 2: Apply CaO2 approx 1.34 x Hb x SaO2 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive CaO2 Reference calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "glomerular-filtration-edu-guide",
    "calculatorSlug": "glomerular-filtration-edu",
    "title": "Glomerular NFP: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Undergrad",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Net Filtration Pressure (NFP) Reference. Covers NFP = PG - PB - pi_G, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: NFP = PG - PB - pi_G — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Net pressure (10 mmHg).",
      "steps": [
        "Step 1: Confirm units (mmHg, x, x) and record any dilution factor.",
        "Step 2: Apply NFP = PG - PB - pi_G cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Glomerular NFP calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "nernst-membrane-potassium-guide",
    "calculatorSlug": "nernst-membrane-potassium",
    "title": "Nernst K+: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Undergrad",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Resting Membrane Potential (Nernst K+) Reference. Covers Ek approx 61.5 log10([Ko]/[Ki]), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Ek approx 61.5 log10([Ko]/[Ki]) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using -90 mV ref (-90 mV).",
      "steps": [
        "Step 1: Confirm units (mV, x, x) and record any dilution factor.",
        "Step 2: Apply Ek approx 61.5 log10([Ko]/[Ki]) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Nernst K+ calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "body-surface-area-edu-guide",
    "calculatorSlug": "body-surface-area-edu",
    "title": "BSA Reference: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Undergrad",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Body Surface Area (Mosteller) Reference. Covers BSA = sqrt((H cm x W kg)/3600), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: BSA = sqrt((H cm x W kg)/3600) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using HxW/3600 (3.3 m^4).",
      "steps": [
        "Step 1: Confirm units (m^4, x, x) and record any dilution factor.",
        "Step 2: Apply BSA = sqrt((H cm x W kg)/3600) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive BSA Reference calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "max-heart-rate-edu-guide",
    "calculatorSlug": "max-heart-rate-edu",
    "title": "Max HR Ref: Formula, Worked Example & Exam Guide",
    "category": "human-physiology-health",
    "level": "Matric/FSc",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Age-Predicted Max Heart Rate (220 - age). Covers HRmax = 220 - age, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: HRmax = 220 - age — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using 220 - age (195 bpm).",
      "steps": [
        "Step 1: Confirm units (bpm, x, x) and record any dilution factor.",
        "Step 2: Apply HRmax = 220 - age cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Max HR Ref calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "logistic-population-growth-guide",
    "calculatorSlug": "logistic-population-growth",
    "title": "Logistic Growth: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Matric/FSc",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Logistic Population Growth (dN/dt) Calculator. Covers dN/dt = rN((K-N)/K), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: dN/dt = rN((K-N)/K) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Intrinsic growth rate (r) (0.2 time^-1).",
      "steps": [
        "Step 1: Confirm units (time^-1, ind, ind) and record any dilution factor.",
        "Step 2: Apply dN/dt = rN((K-N)/K) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Logistic Growth calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "exponential-growth-rate-guide",
    "calculatorSlug": "exponential-growth-rate",
    "title": "Exp. Growth: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Matric/FSc",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Exponential Growth (dN/dt = rN) Calculator. Covers dN/dt = r x N, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: dN/dt = r x N — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Growth rate (r) (0.15 time^-1).",
      "steps": [
        "Step 1: Confirm units (time^-1, ind, x) and record any dilution factor.",
        "Step 2: Apply dN/dt = r x N cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Exp. Growth calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "shannon-wiener-diversity-guide",
    "calculatorSlug": "shannon-wiener-diversity",
    "title": "Shannon H: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Undergrad",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Shannon-Wiener Diversity Index (H) Calculator. Covers H = -sum pi ln(pi), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: H = -sum pi ln(pi) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Species 1 proportion (0.5 ratio).",
      "steps": [
        "Step 1: Confirm units (ratio, ratio, ratio) and record any dilution factor.",
        "Step 2: Apply H = -sum pi ln(pi) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Shannon H calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "simpson-diversity-index-guide",
    "calculatorSlug": "simpson-diversity-index",
    "title": "Simpson D: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Undergrad",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Simpson Diversity Index (D) Calculator. Covers D = sum n(n-1) / N(N-1), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: D = sum n(n-1) / N(N-1) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using sum n(n-1) (120 pairs).",
      "steps": [
        "Step 1: Confirm units (pairs, x, pairs) and record any dilution factor.",
        "Step 2: Apply D = sum n(n-1) / N(N-1) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Simpson D calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "lincoln-petersen-capture-guide",
    "calculatorSlug": "lincoln-petersen-capture",
    "title": "Lincoln-Petersen: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Undergrad",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Lincoln-Petersen Capture-Recapture Estimator. Covers N = (M x C) / R, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: N = (M x C) / R — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Marked first (M) (50 ind).",
      "steps": [
        "Step 1: Confirm units (ind, ind, ind) and record any dilution factor.",
        "Step 2: Apply N = (M x C) / R cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Lincoln-Petersen calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "carrying-capacity-msy-guide",
    "calculatorSlug": "carrying-capacity-msy",
    "title": "MSY (K/2): Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Undergrad",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Maximum Sustainable Yield (K/2) Calculator. Covers MSY = rK / 4, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: MSY = rK / 4 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Intrinsic rate (r) (0.4 yr^-1).",
      "steps": [
        "Step 1: Confirm units (yr^-1, ind, x) and record any dilution factor.",
        "Step 2: Apply MSY = rK / 4 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive MSY (K/2) calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "population-density-area-guide",
    "calculatorSlug": "population-density-area",
    "title": "Pop Density: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Matric/FSc",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Population Density (N / Area) Calculator. Covers D = N / A, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: D = N / A — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Individuals (N) (320 ind).",
      "steps": [
        "Step 1: Confirm units (ind, x, km^2) and record any dilution factor.",
        "Step 2: Apply D = N / A cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Pop Density calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "birth-death-net-rate-guide",
    "calculatorSlug": "birth-death-net-rate",
    "title": "Per Capita r: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Matric/FSc",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Per Capita Growth (r = b - d) Calculator. Covers r = (B - D) / N, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: r = (B - D) / N — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Births - Deaths (45 ind).",
      "steps": [
        "Step 1: Confirm units (ind, x, ind) and record any dilution factor.",
        "Step 2: Apply r = (B - D) / N cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Per Capita r calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "trophic-energy-10-percent-guide",
    "calculatorSlug": "trophic-energy-10-percent",
    "title": "10% Rule: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Matric/FSc",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Trophic Energy Transfer (10% Rule) Calculator. Covers E_next = E_prev x 0.1, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: E_next = E_prev x 0.1 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Producer energy (J) (10000 J).",
      "steps": [
        "Step 1: Confirm units (J, ratio, x) and record any dilution factor.",
        "Step 2: Apply E_next = E_prev x 0.1 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive 10% Rule calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "net-primary-productivity-guide",
    "calculatorSlug": "net-primary-productivity",
    "title": "NPP Calculator: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Matric/FSc",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Net Primary Productivity (NPP = GPP - R). Covers NPP = GPP - R, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: NPP = GPP - R — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using GPP - R (850 g/m^2/yr).",
      "steps": [
        "Step 1: Confirm units (g/m^2/yr, m^2, x) and record any dilution factor.",
        "Step 2: Apply NPP = GPP - R cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive NPP Calculator calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "species-evenness-pielou-guide",
    "calculatorSlug": "species-evenness-pielou",
    "title": "Evenness J: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Undergrad",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Pielou Species Evenness (J = H/ln S). Covers J = H / ln(S), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: J = H / ln(S) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Shannon H (1.4 nats).",
      "steps": [
        "Step 1: Confirm units (nats, x, nats) and record any dilution factor.",
        "Step 2: Apply J = H / ln(S) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Evenness J calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "jaccard-similarity-index-guide",
    "calculatorSlug": "jaccard-similarity-index",
    "title": "Jaccard Index: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Undergrad",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Jaccard Similarity Index Calculator. Covers J = A / (A + B + C), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: J = A / (A + B + C) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Shared species (8 count).",
      "steps": [
        "Step 1: Confirm units (count, x, count) and record any dilution factor.",
        "Step 2: Apply J = A / (A + B + C) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Jaccard Index calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "sorensen-dice-similarity-guide",
    "calculatorSlug": "sorensen-dice-similarity",
    "title": "Sorensen Index: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Undergrad",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Sorensen Similarity Coefficient Calculator. Covers QS = 2C / (A + B), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: QS = 2C / (A + B) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using 2 x Shared (16 count).",
      "steps": [
        "Step 1: Confirm units (count, x, count) and record any dilution factor.",
        "Step 2: Apply QS = 2C / (A + B) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Sorensen Index calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "quadrat-population-estimate-guide",
    "calculatorSlug": "quadrat-population-estimate",
    "title": "Quadrat Est.: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Matric/FSc",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Quadrat Sampling Population Estimator. Covers N = Mean/quadrat x (Total area / Quadrat area), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: N = Mean/quadrat x (Total area / Quadrat area) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Mean per quadrat (6.5 ind).",
      "steps": [
        "Step 1: Confirm units (ind, m^2, m^2) and record any dilution factor.",
        "Step 2: Apply N = Mean/quadrat x (Total area / Quadrat area) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Quadrat Est. calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "ecological-footprint-ratio-guide",
    "calculatorSlug": "ecological-footprint-ratio",
    "title": "Biocapacity: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Undergrad",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Biocapacity Ratio Estimator. Covers Ratio = Biocapacity / Footprint, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Ratio = Biocapacity / Footprint — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Biocapacity (1.6 gha).",
      "steps": [
        "Step 1: Confirm units (gha, x, gha) and record any dilution factor.",
        "Step 2: Apply Ratio = Biocapacity / Footprint cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Biocapacity calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "predator-prey-growth-guide",
    "calculatorSlug": "predator-prey-growth",
    "title": "Prey Growth: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Undergrad",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Lotka-Volterra Prey Growth Estimator. Covers dN/dt = rN - aNP, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: dN/dt = rN - aNP — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Net rate (0.08 yr^-1).",
      "steps": [
        "Step 1: Confirm units (yr^-1, ind, x) and record any dilution factor.",
        "Step 2: Apply dN/dt = rN - aNP cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Prey Growth calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "biomass-density-ratio-guide",
    "calculatorSlug": "biomass-density-ratio",
    "title": "Biomass Density: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Matric/FSc",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Biomass Density (kg/m^2) Calculator. Covers B = Total mass / Area, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: B = Total mass / Area — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Total dry mass (240 kg).",
      "steps": [
        "Step 1: Confirm units (kg, x, m^2) and record any dilution factor.",
        "Step 2: Apply B = Total mass / Area cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Biomass Density calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "doubling-time-rule-70-guide",
    "calculatorSlug": "doubling-time-rule-70",
    "title": "Rule of 70: Formula, Worked Example & Exam Guide",
    "category": "ecology-population-dynamics",
    "level": "Matric/FSc",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Population Doubling Time (Rule of 70). Covers Td = 70 / r%, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Td = 70 / r% — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using 70 (70 yr.%).",
      "steps": [
        "Step 1: Confirm units (yr.%, x, %) and record any dilution factor.",
        "Step 2: Apply Td = 70 / r% cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Rule of 70 calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "michaelis-menten-velocity-guide",
    "calculatorSlug": "michaelis-menten-velocity",
    "title": "Michaelis-Menten: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Undergrad",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Michaelis-Menten Enzyme Velocity Calculator. Covers v = (Vmax x [S]) / (Km + [S]), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: v = (Vmax x [S]) / (Km + [S]) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Vmax (120 umol/min).",
      "steps": [
        "Step 1: Confirm units (umol/min, mM, mM) and record any dilution factor.",
        "Step 2: Apply v = (Vmax x [S]) / (Km + [S]) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Michaelis-Menten calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "q10-temperature-coefficient-guide",
    "calculatorSlug": "q10-temperature-coefficient",
    "title": "Q10 Coefficient: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Undergrad",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Q10 Temperature Coefficient Calculator. Covers Q10 = (R2 / R1)^(10 / (T2 - T1)), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Q10 = (R2 / R1)^(10 / (T2 - T1)) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Rate at T1 (R1) (12 units).",
      "steps": [
        "Step 1: Confirm units (units, units, C, C) and record any dilution factor.",
        "Step 2: Apply Q10 = (R2 / R1)^(10 / (T2 - T1)) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Q10 Coefficient calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "turnover-number-kcat-guide",
    "calculatorSlug": "turnover-number-kcat",
    "title": "kcat Turnover: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Undergrad",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Enzyme Turnover Number (kcat) Calculator. Covers kcat = Vmax / [E]total, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: kcat = Vmax / [E]total — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Vmax (uM/s) (50 uM/s).",
      "steps": [
        "Step 1: Confirm units (uM/s, x, uM) and record any dilution factor.",
        "Step 2: Apply kcat = Vmax / [E]total cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive kcat Turnover calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "catalytic-efficiency-ratio-guide",
    "calculatorSlug": "catalytic-efficiency-ratio",
    "title": "kcat/Km: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Undergrad",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Catalytic Efficiency (kcat/Km) Calculator. Covers Eff = kcat / Km, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Eff = kcat / Km — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using kcat (s^-1) (1000 s^-1).",
      "steps": [
        "Step 1: Confirm units (s^-1, x, M) and record any dilution factor.",
        "Step 2: Apply Eff = kcat / Km cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive kcat/Km calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "enzyme-specific-activity-guide",
    "calculatorSlug": "enzyme-specific-activity",
    "title": "Specific Activity: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Lab Bench",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Enzyme Specific Activity (U/mg) Calculator. Covers SA = Units / Total protein (mg), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: SA = Units / Total protein (mg) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Total activity (U) (250 U).",
      "steps": [
        "Step 1: Confirm units (U, x, mg) and record any dilution factor.",
        "Step 2: Apply SA = Units / Total protein (mg) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Specific Activity calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "lineweaver-burk-vmax-guide",
    "calculatorSlug": "lineweaver-burk-vmax",
    "title": "LB 1/Vmax: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Undergrad",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Lineweaver-Burk Intercept (1/Vmax) Calculator. Covers 1/v = (Km/Vmax)(1/[S]) + 1/Vmax, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: 1/v = (Km/Vmax)(1/[S]) + 1/Vmax — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using 1 (1 x).",
      "steps": [
        "Step 1: Confirm units (x, x, min/umol) and record any dilution factor.",
        "Step 2: Apply 1/v = (Km/Vmax)(1/[S]) + 1/Vmax cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive LB 1/Vmax calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "competitive-inhibition-km-guide",
    "calculatorSlug": "competitive-inhibition-km",
    "title": "Apparent Km: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Undergrad",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Competitive Inhibition Apparent Km Calculator. Covers Km_app = Km x (1 + [I]/Ki), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Km_app = Km x (1 + [I]/Ki) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Km_app (10 mM).",
      "steps": [
        "Step 1: Confirm units (mM, mM, mM) and record any dilution factor.",
        "Step 2: Apply Km_app = Km x (1 + [I]/Ki) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Apparent Km calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "hill-equation-occupancy-guide",
    "calculatorSlug": "hill-equation-occupancy",
    "title": "Hill Equation: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Undergrad",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Hill Equation Fractional Occupancy Calculator. Covers Y = [L]^n / (Kd^n + [L]^n), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Y = [L]^n / (Kd^n + [L]^n) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using [L]^n (16 mM^n).",
      "steps": [
        "Step 1: Confirm units (mM^n, x, mM^n) and record any dilution factor.",
        "Step 2: Apply Y = [L]^n / (Kd^n + [L]^n) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Hill Equation calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "atp-energy-yield-glucose-guide",
    "calculatorSlug": "atp-energy-yield-glucose",
    "title": "ATP Yield: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Matric/FSc",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for ATP Yield from Glucose Oxidation Estimator. Covers ATP approx 30-32 per glucose, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: ATP approx 30-32 per glucose — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using Glucose moles (2 mol).",
      "steps": [
        "Step 1: Confirm units (mol, mol, x) and record any dilution factor.",
        "Step 2: Apply ATP approx 30-32 per glucose cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive ATP Yield calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "respiratory-quotient-rq-guide",
    "calculatorSlug": "respiratory-quotient-rq",
    "title": "RQ Ratio: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Matric/FSc",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Respiratory Quotient (RQ = CO2/O2) Calculator. Covers RQ = CO2 produced / O2 consumed, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: RQ = CO2 produced / O2 consumed — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Matric/FSc lab/exam problem using CO2 produced (mL) (600 mL).",
      "steps": [
        "Step 1: Confirm units (mL, x, mL) and record any dilution factor.",
        "Step 2: Apply RQ = CO2 produced / O2 consumed cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive RQ Ratio calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "henderson-hasselbalch-bio-guide",
    "calculatorSlug": "henderson-hasselbalch-bio",
    "title": "Bio Buffer pH: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Undergrad",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Biological Buffer pH Ratio Estimator. Covers Ratio = [A-]/[HA], real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Ratio = [A-]/[HA] — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using [A-] (mM) (24 mM).",
      "steps": [
        "Step 1: Confirm units (mM, x, mM) and record any dilution factor.",
        "Step 2: Apply Ratio = [A-]/[HA] cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Bio Buffer pH calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "isoelectric-point-pi-guide",
    "calculatorSlug": "isoelectric-point-pi",
    "title": "Amino Acid pI: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Undergrad",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Amino Acid Isoelectric Point (pI) Calculator. Covers pI = (pK1 + pK2) / 2, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: pI = (pK1 + pK2) / 2 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using pK1 + pK2 (11.9 pH).",
      "steps": [
        "Step 1: Confirm units (pH, x, x) and record any dilution factor.",
        "Step 2: Apply pI = (pK1 + pK2) / 2 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Amino Acid pI calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "protein-molecular-weight-guide",
    "calculatorSlug": "protein-molecular-weight",
    "title": "Protein MW: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Lab Bench",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Protein Molecular Weight from Residues. Covers MW(kDa) approx residues x 0.11, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: MW(kDa) approx residues x 0.11 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Amino acid count (350 aa).",
      "steps": [
        "Step 1: Confirm units (aa, kDa, x) and record any dilution factor.",
        "Step 2: Apply MW(kDa) approx residues x 0.11 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Protein MW calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "purification-fold-enzyme-guide",
    "calculatorSlug": "purification-fold-enzyme",
    "title": "Purification Fold: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Lab Bench",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Enzyme Purification Fold Calculator. Covers Fold = SA_step / SA_crude, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Fold = SA_step / SA_crude — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Step SA (U/mg) (180 U/mg).",
      "steps": [
        "Step 1: Confirm units (U/mg, x, U/mg) and record any dilution factor.",
        "Step 2: Apply Fold = SA_step / SA_crude cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Purification Fold calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "percent-enzyme-yield-guide",
    "calculatorSlug": "percent-enzyme-yield",
    "title": "Enzyme % Yield: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Lab Bench",
    "readingMinutes": 4,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Enzyme Activity Percent Yield Calculator. Covers Yield = (U_step / U_crude) x 100, real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Yield = (U_step / U_crude) x 100 — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using Step Units (140 U).",
      "steps": [
        "Step 1: Confirm units (U, %, U) and record any dilution factor.",
        "Step 2: Apply Yield = (U_step / U_crude) x 100 cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Enzyme % Yield calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "gibbs-bio-delta-g-guide",
    "calculatorSlug": "gibbs-bio-delta-g",
    "title": "Bio dG0: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Undergrad",
    "readingMinutes": 5,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Biochemical dG0 from Keq Estimator. Covers dG0 = -RT ln(Keq), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: dG0 = -RT ln(Keq) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using Temp (K) (298.15 K).",
      "steps": [
        "Step 1: Confirm units (K, J/mol/K, J/kJ) and record any dilution factor.",
        "Step 2: Apply dG0 = -RT ln(Keq) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Bio dG0 calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "ic50-to-ki-cheng-prusoff-guide",
    "calculatorSlug": "ic50-to-ki-cheng-prusoff",
    "title": "Cheng-Prusoff Ki: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Lab Bench",
    "readingMinutes": 6,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Cheng-Prusoff Ki from IC50 Calculator. Covers Ki = IC50 / (1 + [S]/Km), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: Ki = IC50 / (1 + [S]/Km) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Lab Bench lab/exam problem using IC50 (12 uM).",
      "steps": [
        "Step 1: Confirm units (uM, uM, uM) and record any dilution factor.",
        "Step 2: Apply Ki = IC50 / (1 + [S]/Km) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Cheng-Prusoff Ki calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  },
  {
    "slug": "substrate-saturation-ratio-guide",
    "calculatorSlug": "substrate-saturation-ratio",
    "title": "Saturation [S]/Km: Formula, Worked Example & Exam Guide",
    "category": "biochemistry-enzymes",
    "level": "Undergrad",
    "readingMinutes": 7,
    "authorNote": "ScienceCalcHub Editorial Biology Desk (Matric/FSc, Undergrad & Bench Review)",
    "summary": "Practical study guide for Substrate Saturation ([S]/Km) Ratio. Covers v/Vmax = [S] / (Km + [S]), real-world lab intuition, common student mistakes, and step-by-step worked examples.",
    "keyTakeaways": [
      "Core equation: v/Vmax = [S] / (Km + [S]) — always lock units before substituting numbers.",
      "Primary bench/exam check: Inputs are entered in the exact units displayed beside each field.",
      "Avoid silent errors: Zero or negative denominators are rejected before computation."
    ],
    "workedExample": {
      "scenario": "A Undergrad lab/exam problem using 100 (100 %).",
      "steps": [
        "Step 1: Confirm units (%, mM, mM) and record any dilution factor.",
        "Step 2: Apply v/Vmax = [S] / (Km + [S]) cleanly without rounding intermediate values prematurely.",
        "Step 3: Cross-check the output in the interactive Saturation [S]/Km calculator and note biological plausibility."
      ]
    },
    "commonMistakes": [
      "Mixing microliters (uL), milliliters (mL), or molar vs millimolar concentrations in the same equation.",
      "Forgetting to multiply back by the dilution factor (DF) after spectrophotometer or hemocytometer readings.",
      "Treating educational physiology reference formulas as clinical diagnoses."
    ],
    "examTips": [
      "Always write the formula line first in board/university exams to secure method marks even if arithmetic slips.",
      "Include units on both intermediate substitutions and the final answer."
    ]
  }
];

export const BIOLOGY_ARTICLE_COUNT = BIOLOGY_ARTICLES.length;

export function getBiologyArticleBySlug(slug: string): BiologyArticle | undefined {
  return BIOLOGY_ARTICLES.find((a) => a.slug === slug);
}
