import type { BiologyCalculatorSpec } from "@/lib/biology/types";

export const BIOLOGY_CALCULATORS: BiologyCalculatorSpec[] = [
  {
    "slug": "hardy-weinberg-equilibrium",
    "name": "Hardy-Weinberg Equilibrium Calculator",
    "shortName": "HW Equilibrium",
    "category": "genetics-evolution",
    "formulaKind": "hardy-weinberg-q",
    "formulaDisplay": "p + q = 1, p^2 + 2pq + q^2 = 1",
    "summary": "Hardy-Weinberg Equilibrium Calculator - p + q = 1, p^2 + 2pq + q^2 = 1 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "p",
        "label": "Dominant allele frequency (p)",
        "unit": "freq",
        "placeholder": "0.7",
        "defaultValue": 0.7,
        "min": 0,
        "max": 1,
        "step": "0.01"
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the HW Equilibrium calculator work?",
        "answer": "It evaluates p + q = 1, p^2 + 2pq + q^2 = 1 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "hardy-weinberg-equilibrium-guide"
    ],
    "relatedCalculatorSlugs": [
      "recessive-allele-frequency",
      "carrier-frequency-2pq",
      "chi-square-monohybrid"
    ]
  },
  {
    "slug": "recessive-allele-frequency",
    "name": "Recessive Allele Frequency (q) Calculator",
    "shortName": "Recessive Allele q",
    "category": "genetics-evolution",
    "formulaKind": "hardy-weinberg-q",
    "formulaDisplay": "q = 1 - p",
    "summary": "Recessive Allele Frequency (q) Calculator - q = 1 - p with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "p",
        "label": "Dominant allele (p)",
        "unit": "freq",
        "placeholder": "0.6",
        "defaultValue": 0.6,
        "min": 0,
        "max": 1,
        "step": "0.01"
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Recessive Allele q calculator work?",
        "answer": "It evaluates q = 1 - p using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "recessive-allele-frequency-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "carrier-frequency-2pq",
      "chi-square-monohybrid"
    ]
  },
  {
    "slug": "carrier-frequency-2pq",
    "name": "Heterozygous Carrier Frequency (2pq) Calculator",
    "shortName": "Carrier 2pq",
    "category": "genetics-evolution",
    "formulaKind": "hardy-weinberg-q",
    "formulaDisplay": "Carrier = 2pq",
    "summary": "Heterozygous Carrier Frequency (2pq) Calculator - Carrier = 2pq with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "p",
        "label": "Normal allele (p)",
        "unit": "freq",
        "placeholder": "0.95",
        "defaultValue": 0.95,
        "min": 0,
        "max": 1,
        "step": "0.01"
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Carrier 2pq calculator work?",
        "answer": "It evaluates Carrier = 2pq using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "carrier-frequency-2pq-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "chi-square-monohybrid"
    ]
  },
  {
    "slug": "chi-square-monohybrid",
    "name": "Chi-Square Monohybrid Cross (3:1) Calculator",
    "shortName": "Chi-Square 3:1",
    "category": "genetics-evolution",
    "formulaKind": "chi-square-genetics",
    "formulaDisplay": "chi^2 = sum((O-E)^2/E)",
    "summary": "Chi-Square Monohybrid Cross (3:1) Calculator - chi^2 = sum((O-E)^2/E) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "Observed-Expected^2",
        "unit": "count",
        "placeholder": "16",
        "defaultValue": 16
      },
      {
        "key": "b",
        "label": "Scale factor",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Expected count (E)",
        "unit": "count",
        "placeholder": "75",
        "defaultValue": 75
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Chi-Square 3:1 calculator work?",
        "answer": "It evaluates chi^2 = sum((O-E)^2/E) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "chi-square-monohybrid-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "carrier-frequency-2pq"
    ]
  },
  {
    "slug": "chi-square-dihybrid",
    "name": "Chi-Square Dihybrid Cross (9:3:3:1) Calculator",
    "shortName": "Chi-Square 9:3:3:1",
    "category": "genetics-evolution",
    "formulaKind": "chi-square-genetics",
    "formulaDisplay": "chi^2 = sum((O-E)^2/E)",
    "summary": "Chi-Square Dihybrid Cross (9:3:3:1) Calculator - chi^2 = sum((O-E)^2/E) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Sum (O-E)^2",
        "unit": "count",
        "placeholder": "25",
        "defaultValue": 25
      },
      {
        "key": "b",
        "label": "df factor",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Mean Expected",
        "unit": "count",
        "placeholder": "40",
        "defaultValue": 40
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Chi-Square 9:3:3:1 calculator work?",
        "answer": "It evaluates chi^2 = sum((O-E)^2/E) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "chi-square-dihybrid-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "carrier-frequency-2pq"
    ]
  },
  {
    "slug": "recombination-frequency-cm",
    "name": "Recombination Frequency (cM) Calculator",
    "shortName": "Recombination cM",
    "category": "genetics-evolution",
    "formulaKind": "recombination-frequency",
    "formulaDisplay": "RF = (Recombinant / Total) x 100",
    "summary": "Recombination Frequency (cM) Calculator - RF = (Recombinant / Total) x 100 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Recombinant offspring",
        "unit": "count",
        "placeholder": "18",
        "defaultValue": 18
      },
      {
        "key": "b",
        "label": "Percentage",
        "unit": "%",
        "placeholder": "100",
        "defaultValue": 100
      },
      {
        "key": "c",
        "label": "Total offspring",
        "unit": "count",
        "placeholder": "200",
        "defaultValue": 200
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Recombination cM calculator work?",
        "answer": "It evaluates RF = (Recombinant / Total) x 100 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "recombination-frequency-cm-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "carrier-frequency-2pq"
    ]
  },
  {
    "slug": "map-distance-centimorgans",
    "name": "Genetic Map Distance (Centimorgans) Calculator",
    "shortName": "Map Distance",
    "category": "genetics-evolution",
    "formulaKind": "recombination-frequency",
    "formulaDisplay": "d(cM) = RF%",
    "summary": "Genetic Map Distance (Centimorgans) Calculator - d(cM) = RF% with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Crossover progeny",
        "unit": "count",
        "placeholder": "12",
        "defaultValue": 12
      },
      {
        "key": "b",
        "label": "Factor",
        "unit": "%",
        "placeholder": "100",
        "defaultValue": 100
      },
      {
        "key": "c",
        "label": "Total progeny",
        "unit": "count",
        "placeholder": "150",
        "defaultValue": 150
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Map Distance calculator work?",
        "answer": "It evaluates d(cM) = RF% using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "map-distance-centimorgans-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "carrier-frequency-2pq"
    ]
  },
  {
    "slug": "inbreeding-coefficient-f",
    "name": "Inbreeding Coefficient (F) Calculator",
    "shortName": "Inbreeding F",
    "category": "genetics-evolution",
    "formulaKind": "inbreeding-coefficient",
    "formulaDisplay": "F = (Ho - He) / He",
    "summary": "Inbreeding Coefficient (F) Calculator - F = (Ho - He) / He with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Expected Het (He)",
        "unit": "freq",
        "placeholder": "0.48",
        "defaultValue": 0.48
      },
      {
        "key": "b",
        "label": "Diff factor",
        "unit": "x",
        "placeholder": "0.25",
        "defaultValue": 0.25
      },
      {
        "key": "c",
        "label": "Expected Het (He)",
        "unit": "freq",
        "placeholder": "0.48",
        "defaultValue": 0.48
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Inbreeding F calculator work?",
        "answer": "It evaluates F = (Ho - He) / He using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "inbreeding-coefficient-f-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "carrier-frequency-2pq"
    ]
  },
  {
    "slug": "allele-count-frequency",
    "name": "Allele Count to Frequency Calculator",
    "shortName": "Allele Freq",
    "category": "genetics-evolution",
    "formulaKind": "allele-frequency",
    "formulaDisplay": "f(A) = (2AA + Aa) / 2N",
    "summary": "Allele Count to Frequency Calculator - f(A) = (2AA + Aa) / 2N with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "Allele copies (2AA+Aa)",
        "unit": "alleles",
        "placeholder": "140",
        "defaultValue": 140
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Total alleles (2N)",
        "unit": "alleles",
        "placeholder": "200",
        "defaultValue": 200
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Allele Freq calculator work?",
        "answer": "It evaluates f(A) = (2AA + Aa) / 2N using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "allele-count-frequency-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "carrier-frequency-2pq"
    ]
  },
  {
    "slug": "genetic-drift-variance",
    "name": "Genetic Drift Allele Variance Calculator",
    "shortName": "Drift Variance",
    "category": "genetics-evolution",
    "formulaKind": "allele-frequency",
    "formulaDisplay": "Var(dp) = p(1-p)/(2N)",
    "summary": "Genetic Drift Allele Variance Calculator - Var(dp) = p(1-p)/(2N) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "p(1-p)",
        "unit": "freq",
        "placeholder": "0.21",
        "defaultValue": 0.21
      },
      {
        "key": "b",
        "label": "Generations",
        "unit": "gen",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "2N",
        "unit": "alleles",
        "placeholder": "100",
        "defaultValue": 100
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Drift Variance calculator work?",
        "answer": "It evaluates Var(dp) = p(1-p)/(2N) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "genetic-drift-variance-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "carrier-frequency-2pq"
    ]
  },
  {
    "slug": "effective-population-size-ne",
    "name": "Effective Population Size (Ne) Calculator",
    "shortName": "Effective Pop Ne",
    "category": "genetics-evolution",
    "formulaKind": "allele-frequency",
    "formulaDisplay": "Ne = 4(Nm x Nf)/(Nm + Nf)",
    "summary": "Effective Population Size (Ne) Calculator - Ne = 4(Nm x Nf)/(Nm + Nf) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "4 x Nm",
        "unit": "ind",
        "placeholder": "80",
        "defaultValue": 80
      },
      {
        "key": "b",
        "label": "Nf",
        "unit": "ind",
        "placeholder": "30",
        "defaultValue": 30
      },
      {
        "key": "c",
        "label": "Nm + Nf",
        "unit": "ind",
        "placeholder": "50",
        "defaultValue": 50
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Effective Pop Ne calculator work?",
        "answer": "It evaluates Ne = 4(Nm x Nf)/(Nm + Nf) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "effective-population-size-ne-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "carrier-frequency-2pq"
    ]
  },
  {
    "slug": "selection-coefficient-fitness",
    "name": "Selection Coefficient & Relative Fitness Calculator",
    "shortName": "Relative Fitness",
    "category": "genetics-evolution",
    "formulaKind": "allele-frequency",
    "formulaDisplay": "s = 1 - w",
    "summary": "Selection Coefficient & Relative Fitness Calculator - s = 1 - w with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Survivor rate",
        "unit": "freq",
        "placeholder": "0.85",
        "defaultValue": 0.85
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Max fitness rate",
        "unit": "freq",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Relative Fitness calculator work?",
        "answer": "It evaluates s = 1 - w using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "selection-coefficient-fitness-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "carrier-frequency-2pq"
    ]
  },
  {
    "slug": "mutation-rate-per-generation",
    "name": "Mutation Rate per Generation Calculator",
    "shortName": "Mutation Rate",
    "category": "genetics-evolution",
    "formulaKind": "allele-frequency",
    "formulaDisplay": "mu = Mutants / (N x G)",
    "summary": "Mutation Rate per Generation Calculator - mu = Mutants / (N x G) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Observed mutants",
        "unit": "count",
        "placeholder": "5",
        "defaultValue": 5
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Total gametes (NxG)",
        "unit": "count",
        "placeholder": "100000",
        "defaultValue": 100000
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Mutation Rate calculator work?",
        "answer": "It evaluates mu = Mutants / (N x G) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "mutation-rate-per-generation-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "carrier-frequency-2pq"
    ]
  },
  {
    "slug": "heterozygosity-expected-he",
    "name": "Expected Heterozygosity (He) Calculator",
    "shortName": "Expected He",
    "category": "genetics-evolution",
    "formulaKind": "hardy-weinberg-q",
    "formulaDisplay": "He = 2pq",
    "summary": "Expected Heterozygosity (He) Calculator - He = 2pq with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "p",
        "label": "Allele p",
        "unit": "freq",
        "placeholder": "0.55",
        "defaultValue": 0.55,
        "min": 0,
        "max": 1,
        "step": "0.01"
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Expected He calculator work?",
        "answer": "It evaluates He = 2pq using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "heterozygosity-expected-he-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "carrier-frequency-2pq"
    ]
  },
  {
    "slug": "punnett-dominant-ratio",
    "name": "Punnett Square Dominant Ratio Estimator",
    "shortName": "Punnett Ratio",
    "category": "genetics-evolution",
    "formulaKind": "hardy-weinberg-q",
    "formulaDisplay": "Dom = p^2 + 2pq",
    "summary": "Punnett Square Dominant Ratio Estimator - Dom = p^2 + 2pq with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "p",
        "label": "Dominant allele (p)",
        "unit": "freq",
        "placeholder": "0.5",
        "defaultValue": 0.5,
        "min": 0,
        "max": 1,
        "step": "0.01"
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Punnett Ratio calculator work?",
        "answer": "It evaluates Dom = p^2 + 2pq using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "punnett-dominant-ratio-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "carrier-frequency-2pq"
    ]
  },
  {
    "slug": "linkage-disequilibrium-d",
    "name": "Linkage Disequilibrium (D) Estimator",
    "shortName": "LD (D)",
    "category": "genetics-evolution",
    "formulaKind": "allele-frequency",
    "formulaDisplay": "D = P(AB) - P(A)P(B)",
    "summary": "Linkage Disequilibrium (D) Estimator - D = P(AB) - P(A)P(B) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Haplotype P(AB)",
        "unit": "freq",
        "placeholder": "0.42",
        "defaultValue": 0.42
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Normalization",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the LD (D) calculator work?",
        "answer": "It evaluates D = P(AB) - P(A)P(B) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "linkage-disequilibrium-d-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "carrier-frequency-2pq"
    ]
  },
  {
    "slug": "fixation-probability-neutral",
    "name": "Neutral Mutation Fixation Probability Calculator",
    "shortName": "Fixation Prob",
    "category": "genetics-evolution",
    "formulaKind": "allele-frequency",
    "formulaDisplay": "P(fix) = 1 / (2N)",
    "summary": "Neutral Mutation Fixation Probability Calculator - P(fix) = 1 / (2N) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Copies (k)",
        "unit": "count",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "2N",
        "unit": "alleles",
        "placeholder": "200",
        "defaultValue": 200
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Fixation Prob calculator work?",
        "answer": "It evaluates P(fix) = 1 / (2N) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "fixation-probability-neutral-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "carrier-frequency-2pq"
    ]
  },
  {
    "slug": "molecular-clock-divergence",
    "name": "Molecular Clock Divergence Time Calculator",
    "shortName": "Molecular Clock",
    "category": "genetics-evolution",
    "formulaKind": "allele-frequency",
    "formulaDisplay": "t = d / (2r)",
    "summary": "Molecular Clock Divergence Time Calculator - t = d / (2r) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Sequence divergence (d)",
        "unit": "subs/site",
        "placeholder": "0.04",
        "defaultValue": 0.04
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "Myr",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "2 x rate (2r)",
        "unit": "subs/Myr",
        "placeholder": "0.004",
        "defaultValue": 0.004
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Molecular Clock calculator work?",
        "answer": "It evaluates t = d / (2r) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "molecular-clock-divergence-guide"
    ],
    "relatedCalculatorSlugs": [
      "hardy-weinberg-equilibrium",
      "recessive-allele-frequency",
      "carrier-frequency-2pq"
    ]
  },
  {
    "slug": "dna-concentration-a260",
    "name": "DNA Concentration (A260) Calculator",
    "shortName": "DNA A260",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "dna-concentration-a260",
    "formulaDisplay": "[DNA] = A260 x 50 x DF",
    "summary": "DNA Concentration (A260) Calculator - [DNA] = A260 x 50 x DF with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a260",
        "label": "Absorbance (A260)",
        "unit": "OD",
        "placeholder": "0.42",
        "defaultValue": 0.42,
        "min": 0,
        "step": "0.01"
      },
      {
        "key": "factor",
        "label": "Conversion factor (dsDNA=50)",
        "unit": "ug/mL/OD",
        "placeholder": "50",
        "defaultValue": 50,
        "min": 1
      },
      {
        "key": "dilution",
        "label": "Dilution factor",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1,
        "min": 1
      },
      {
        "key": "a280",
        "label": "A280 (optional purity check)",
        "unit": "OD",
        "placeholder": "0.23",
        "defaultValue": 0.23,
        "min": 0,
        "step": "0.01"
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the DNA A260 calculator work?",
        "answer": "It evaluates [DNA] = A260 x 50 x DF using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "dna-concentration-a260-guide"
    ],
    "relatedCalculatorSlugs": [
      "rna-concentration-a260",
      "ssdna-concentration-a260",
      "pcr-primer-tm"
    ]
  },
  {
    "slug": "rna-concentration-a260",
    "name": "RNA Concentration (A260) Calculator",
    "shortName": "RNA A260",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "dna-concentration-a260",
    "formulaDisplay": "[RNA] = A260 x 40 x DF",
    "summary": "RNA Concentration (A260) Calculator - [RNA] = A260 x 40 x DF with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a260",
        "label": "Absorbance (A260)",
        "unit": "OD",
        "placeholder": "0.35",
        "defaultValue": 0.35,
        "min": 0,
        "step": "0.01"
      },
      {
        "key": "factor",
        "label": "RNA factor",
        "unit": "ug/mL/OD",
        "placeholder": "40",
        "defaultValue": 40,
        "min": 1
      },
      {
        "key": "dilution",
        "label": "Dilution factor",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1,
        "min": 1
      },
      {
        "key": "a280",
        "label": "A280",
        "unit": "OD",
        "placeholder": "0.18",
        "defaultValue": 0.18,
        "min": 0,
        "step": "0.01"
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the RNA A260 calculator work?",
        "answer": "It evaluates [RNA] = A260 x 40 x DF using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "rna-concentration-a260-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "ssdna-concentration-a260",
      "pcr-primer-tm"
    ]
  },
  {
    "slug": "ssdna-concentration-a260",
    "name": "ssDNA / Oligo Concentration (A260) Calculator",
    "shortName": "ssDNA A260",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "dna-concentration-a260",
    "formulaDisplay": "[ssDNA] = A260 x 33 x DF",
    "summary": "ssDNA / Oligo Concentration (A260) Calculator - [ssDNA] = A260 x 33 x DF with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a260",
        "label": "Absorbance (A260)",
        "unit": "OD",
        "placeholder": "0.5",
        "defaultValue": 0.5,
        "min": 0,
        "step": "0.01"
      },
      {
        "key": "factor",
        "label": "ssDNA factor",
        "unit": "ug/mL/OD",
        "placeholder": "33",
        "defaultValue": 33,
        "min": 1
      },
      {
        "key": "dilution",
        "label": "Dilution factor",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1,
        "min": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the ssDNA A260 calculator work?",
        "answer": "It evaluates [ssDNA] = A260 x 33 x DF using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "ssdna-concentration-a260-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "pcr-primer-tm"
    ]
  },
  {
    "slug": "pcr-primer-tm",
    "name": "PCR Primer Melting & Annealing Temp (Tm/Ta)",
    "shortName": "PCR Tm/Ta",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "pcr-annealing-tm",
    "formulaDisplay": "Tm = 81.5 + 0.41(%GC) - 675/L + 16.6 log10([Na+])",
    "summary": "PCR Primer Melting & Annealing Temp (Tm/Ta) - Tm = 81.5 + 0.41(%GC) - 675/L + 16.6 log10([Na+]) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "length",
        "label": "Primer length",
        "unit": "bp",
        "placeholder": "20",
        "defaultValue": 20,
        "min": 8,
        "max": 60
      },
      {
        "key": "gcPercent",
        "label": "GC content",
        "unit": "%",
        "placeholder": "50",
        "defaultValue": 50,
        "min": 0,
        "max": 100
      },
      {
        "key": "naMm",
        "label": "Na+ concentration",
        "unit": "mM",
        "placeholder": "50",
        "defaultValue": 50,
        "min": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the PCR Tm/Ta calculator work?",
        "answer": "It evaluates Tm = 81.5 + 0.41(%GC) - 675/L + 16.6 log10([Na+]) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "pcr-primer-tm-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "ssdna-concentration-a260"
    ]
  },
  {
    "slug": "c1v1-dilution-lab",
    "name": "Biology Stock Dilution (C1V1 = C2V2) Calculator",
    "shortName": "C1V1 Dilution",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "dilution-c1v1",
    "formulaDisplay": "V2 = (C1 x V1) / C2",
    "summary": "Biology Stock Dilution (C1V1 = C2V2) Calculator - V2 = (C1 x V1) / C2 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "c1",
        "label": "Stock concentration (C1)",
        "unit": "mM",
        "placeholder": "100",
        "defaultValue": 100,
        "min": 0
      },
      {
        "key": "v1",
        "label": "Stock volume (V1)",
        "unit": "uL",
        "placeholder": "50",
        "defaultValue": 50,
        "min": 0
      },
      {
        "key": "c2",
        "label": "Final concentration (C2)",
        "unit": "mM",
        "placeholder": "10",
        "defaultValue": 10,
        "min": 0.001
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the C1V1 Dilution calculator work?",
        "answer": "It evaluates V2 = (C1 x V1) / C2 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "c1v1-dilution-lab-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "ssdna-concentration-a260"
    ]
  },
  {
    "slug": "pcr-master-mix-scaler",
    "name": "PCR Master Mix Scaler Calculator",
    "shortName": "PCR Master Mix",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "dilution-c1v1",
    "formulaDisplay": "Total = Vol/rxn x (N + extra)",
    "summary": "PCR Master Mix Scaler Calculator - Total = Vol/rxn x (N + extra) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "c1",
        "label": "Volume per reaction",
        "unit": "uL",
        "placeholder": "25",
        "defaultValue": 25
      },
      {
        "key": "v1",
        "label": "Number of reactions",
        "unit": "rxn",
        "placeholder": "12",
        "defaultValue": 12
      },
      {
        "key": "c2",
        "label": "Aliquot factor",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the PCR Master Mix calculator work?",
        "answer": "It evaluates Total = Vol/rxn x (N + extra) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "pcr-master-mix-scaler-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "ssdna-concentration-a260"
    ]
  },
  {
    "slug": "dna-molarity-from-ngul",
    "name": "DNA Molarity (nM) from ng/uL Calculator",
    "shortName": "DNA Molarity",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "dna-mass-from-moles",
    "formulaDisplay": "nM = (ng/uL x 10^6) / (bp x 650)",
    "summary": "DNA Molarity (nM) from ng/uL Calculator - nM = (ng/uL x 10^6) / (bp x 650) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a",
        "label": "Concentration",
        "unit": "ng/uL",
        "placeholder": "50",
        "defaultValue": 50
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1538",
        "defaultValue": 1538
      },
      {
        "key": "c",
        "label": "Length (bp)",
        "unit": "bp",
        "placeholder": "1000",
        "defaultValue": 1000
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the DNA Molarity calculator work?",
        "answer": "It evaluates nM = (ng/uL x 10^6) / (bp x 650) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "dna-molarity-from-ngul-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "ssdna-concentration-a260"
    ]
  },
  {
    "slug": "dsdna-copy-number",
    "name": "dsDNA Copy Number Calculator",
    "shortName": "DNA Copies",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "pcr-amplicon-copies",
    "formulaDisplay": "Copies = (ng x 6.022e23) / (bp x 1e9 x 650)",
    "summary": "dsDNA Copy Number Calculator - Copies = (ng x 6.022e23) / (bp x 1e9 x 650) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a",
        "label": "DNA mass",
        "unit": "ng",
        "placeholder": "10",
        "defaultValue": 10
      },
      {
        "key": "b",
        "label": "Avogadro factor",
        "unit": "x",
        "placeholder": "926000000000",
        "defaultValue": 926000000000
      },
      {
        "key": "c",
        "label": "Length (bp)",
        "unit": "bp",
        "placeholder": "500",
        "defaultValue": 500
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the DNA Copies calculator work?",
        "answer": "It evaluates Copies = (ng x 6.022e23) / (bp x 1e9 x 650) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "dsdna-copy-number-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "ssdna-concentration-a260"
    ]
  },
  {
    "slug": "ligation-insert-mass",
    "name": "DNA Ligation Insert-to-Vector Ratio Calculator",
    "shortName": "Ligation Ratio",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "ligation-insert-ratio",
    "formulaDisplay": "Insert ng = (Vector ng x Insert bp / Vector bp) x ratio",
    "summary": "DNA Ligation Insert-to-Vector Ratio Calculator - Insert ng = (Vector ng x Insert bp / Vector bp) x ratio with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a",
        "label": "Vector mass (ng)",
        "unit": "ng",
        "placeholder": "50",
        "defaultValue": 50
      },
      {
        "key": "b",
        "label": "Insert bp x ratio",
        "unit": "bp",
        "placeholder": "3000",
        "defaultValue": 3000
      },
      {
        "key": "c",
        "label": "Vector bp",
        "unit": "bp",
        "placeholder": "4000",
        "defaultValue": 4000
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Ligation Ratio calculator work?",
        "answer": "It evaluates Insert ng = (Vector ng x Insert bp / Vector bp) x ratio using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "ligation-insert-mass-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "ssdna-concentration-a260"
    ]
  },
  {
    "slug": "serial-dilution-factor",
    "name": "Serial Dilution Final Concentration Calculator",
    "shortName": "Serial Dilution",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "serial-dilution-factor",
    "formulaDisplay": "Cf = Ci / DF^n",
    "summary": "Serial Dilution Final Concentration Calculator - Cf = Ci / DF^n with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a",
        "label": "Initial conc",
        "unit": "mM",
        "placeholder": "100",
        "defaultValue": 100
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Total DF",
        "unit": "x",
        "placeholder": "1000",
        "defaultValue": 1000
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Serial Dilution calculator work?",
        "answer": "It evaluates Cf = Ci / DF^n using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "serial-dilution-factor-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "ssdna-concentration-a260"
    ]
  },
  {
    "slug": "primer-resuspension-volume",
    "name": "Oligo/Primer Resuspension Volume (100 uM)",
    "shortName": "Oligo 100 uM",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "dilution-c1v1",
    "formulaDisplay": "V(uL) = nmol x 10",
    "summary": "Oligo/Primer Resuspension Volume (100 uM) - V(uL) = nmol x 10 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "c1",
        "label": "Oligo yield",
        "unit": "nmol",
        "placeholder": "25",
        "defaultValue": 25
      },
      {
        "key": "v1",
        "label": "Factor (10 for 100uM)",
        "unit": "uL/nmol",
        "placeholder": "10",
        "defaultValue": 10
      },
      {
        "key": "c2",
        "label": "Target multiplier",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Oligo 100 uM calculator work?",
        "answer": "It evaluates V(uL) = nmol x 10 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "primer-resuspension-volume-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "ssdna-concentration-a260"
    ]
  },
  {
    "slug": "agarose-gel-mass",
    "name": "Agarose Gel Mass Calculator",
    "shortName": "Agarose Mass",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "dilution-c1v1",
    "formulaDisplay": "Mass(g) = (% x Volume mL) / 100",
    "summary": "Agarose Gel Mass Calculator - Mass(g) = (% x Volume mL) / 100 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "c1",
        "label": "Gel percentage",
        "unit": "%",
        "placeholder": "1.5",
        "defaultValue": 1.5
      },
      {
        "key": "v1",
        "label": "Buffer volume",
        "unit": "mL",
        "placeholder": "100",
        "defaultValue": 100
      },
      {
        "key": "c2",
        "label": "Scale",
        "unit": "x",
        "placeholder": "100",
        "defaultValue": 100
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Agarose Mass calculator work?",
        "answer": "It evaluates Mass(g) = (% x Volume mL) / 100 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "agarose-gel-mass-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "ssdna-concentration-a260"
    ]
  },
  {
    "slug": "tae-buffer-dilution",
    "name": "50x TAE/TBE Buffer to 1x Dilution Calculator",
    "shortName": "TAE/TBE 1x",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "dilution-c1v1",
    "formulaDisplay": "V1 = (C2 x V2) / C1",
    "summary": "50x TAE/TBE Buffer to 1x Dilution Calculator - V1 = (C2 x V2) / C1 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "c1",
        "label": "Stock (x)",
        "unit": "x",
        "placeholder": "50",
        "defaultValue": 50
      },
      {
        "key": "v1",
        "label": "Target volume (mL)",
        "unit": "mL",
        "placeholder": "1000",
        "defaultValue": 1000
      },
      {
        "key": "c2",
        "label": "Target (x)",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the TAE/TBE 1x calculator work?",
        "answer": "It evaluates V1 = (C2 x V2) / C1 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "tae-buffer-dilution-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "ssdna-concentration-a260"
    ]
  },
  {
    "slug": "qpcr-fold-change-ddct",
    "name": "qPCR Fold Change (2^-ddCt) Estimator",
    "shortName": "qPCR 2^-ddCt",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "pcr-amplicon-copies",
    "formulaDisplay": "Fold = 2^(-ddCt)",
    "summary": "qPCR Fold Change (2^-ddCt) Estimator - Fold = 2^(-ddCt) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a",
        "label": "Reference qty",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "b",
        "label": "Relative expr",
        "unit": "x",
        "placeholder": "4",
        "defaultValue": 4
      },
      {
        "key": "c",
        "label": "Normalizer",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the qPCR 2^-ddCt calculator work?",
        "answer": "It evaluates Fold = 2^(-ddCt) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "qpcr-fold-change-ddct-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "ssdna-concentration-a260"
    ]
  },
  {
    "slug": "transformation-efficiency",
    "name": "Bacterial Transformation Efficiency (cfu/ug)",
    "shortName": "Transf. Efficiency",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "pcr-amplicon-copies",
    "formulaDisplay": "Eff = (Colonies / ug DNA) x DF",
    "summary": "Bacterial Transformation Efficiency (cfu/ug) - Eff = (Colonies / ug DNA) x DF with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a",
        "label": "Colonies counted",
        "unit": "cfu",
        "placeholder": "120",
        "defaultValue": 120
      },
      {
        "key": "b",
        "label": "Dilution factor",
        "unit": "x",
        "placeholder": "10",
        "defaultValue": 10
      },
      {
        "key": "c",
        "label": "DNA plated (ug)",
        "unit": "ug",
        "placeholder": "0.01",
        "defaultValue": 0.01
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Transf. Efficiency calculator work?",
        "answer": "It evaluates Eff = (Colonies / ug DNA) x DF using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "transformation-efficiency-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "ssdna-concentration-a260"
    ]
  },
  {
    "slug": "nanodrop-a260-a280-purity",
    "name": "NanoDrop A260/A280 Purity Ratio Calculator",
    "shortName": "A260/A280 Purity",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "dna-concentration-a260",
    "formulaDisplay": "Purity = A260 / A280",
    "summary": "NanoDrop A260/A280 Purity Ratio Calculator - Purity = A260 / A280 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a260",
        "label": "A260",
        "unit": "OD",
        "placeholder": "0.9",
        "defaultValue": 0.9,
        "step": "0.01"
      },
      {
        "key": "factor",
        "label": "dsDNA factor",
        "unit": "ug/mL/OD",
        "placeholder": "50",
        "defaultValue": 50
      },
      {
        "key": "dilution",
        "label": "DF",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "a280",
        "label": "A280",
        "unit": "OD",
        "placeholder": "0.49",
        "defaultValue": 0.49,
        "step": "0.01"
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the A260/A280 Purity calculator work?",
        "answer": "It evaluates Purity = A260 / A280 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "nanodrop-a260-a280-purity-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "ssdna-concentration-a260"
    ]
  },
  {
    "slug": "pcr-amplicon-yield",
    "name": "PCR Amplicon Theoretical Yield (2^n) Calculator",
    "shortName": "PCR 2^n Yield",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "pcr-amplicon-copies",
    "formulaDisplay": "Copies = N0 x 2^cycles",
    "summary": "PCR Amplicon Theoretical Yield (2^n) Calculator - Copies = N0 x 2^cycles with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Initial copies",
        "unit": "copies",
        "placeholder": "100",
        "defaultValue": 100
      },
      {
        "key": "b",
        "label": "Amplification factor",
        "unit": "x",
        "placeholder": "1048576",
        "defaultValue": 1048576
      },
      {
        "key": "c",
        "label": "Divider",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the PCR 2^n Yield calculator work?",
        "answer": "It evaluates Copies = N0 x 2^cycles using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "pcr-amplicon-yield-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "ssdna-concentration-a260"
    ]
  },
  {
    "slug": "protein-concentration-bradford",
    "name": "Protein Concentration (Bradford Standard) Calculator",
    "shortName": "Bradford Protein",
    "category": "molecular-biology-lab-prep",
    "formulaKind": "dna-concentration-a260",
    "formulaDisplay": "Conc = (A595 - b) / m x DF",
    "summary": "Protein Concentration (Bradford Standard) Calculator - Conc = (A595 - b) / m x DF with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a260",
        "label": "A595 reading",
        "unit": "OD",
        "placeholder": "0.45",
        "defaultValue": 0.45,
        "step": "0.01"
      },
      {
        "key": "factor",
        "label": "Slope factor",
        "unit": "ug/mL/OD",
        "placeholder": "100",
        "defaultValue": 100
      },
      {
        "key": "dilution",
        "label": "Dilution factor",
        "unit": "x",
        "placeholder": "2",
        "defaultValue": 2
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Bradford Protein calculator work?",
        "answer": "It evaluates Conc = (A595 - b) / m x DF using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "protein-concentration-bradford-guide"
    ],
    "relatedCalculatorSlugs": [
      "dna-concentration-a260",
      "rna-concentration-a260",
      "ssdna-concentration-a260"
    ]
  },
  {
    "slug": "hemocytometer-cell-density",
    "name": "Hemocytometer Cell Density Calculator",
    "shortName": "Hemocytometer",
    "category": "cell-biology-microscopy",
    "formulaKind": "cell-density-hemocytometer",
    "formulaDisplay": "cells/mL = (Cells / Squares) x DF x 10^4",
    "summary": "Hemocytometer Cell Density Calculator - cells/mL = (Cells / Squares) x DF x 10^4 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "cells",
        "label": "Total cells counted",
        "unit": "cells",
        "placeholder": "160",
        "defaultValue": 160,
        "min": 0
      },
      {
        "key": "squares",
        "label": "Large squares counted",
        "unit": "squares",
        "placeholder": "4",
        "defaultValue": 4,
        "min": 1
      },
      {
        "key": "dilution",
        "label": "Trypan blue DF",
        "unit": "x",
        "placeholder": "2",
        "defaultValue": 2,
        "min": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Hemocytometer calculator work?",
        "answer": "It evaluates cells/mL = (Cells / Squares) x DF x 10^4 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "hemocytometer-cell-density-guide"
    ],
    "relatedCalculatorSlugs": [
      "cell-viability-percent",
      "microscopy-total-magnification",
      "microscope-field-of-view"
    ]
  },
  {
    "slug": "cell-viability-percent",
    "name": "Cell Viability (%) Trypan Blue Calculator",
    "shortName": "Cell Viability",
    "category": "cell-biology-microscopy",
    "formulaKind": "cell-density-hemocytometer",
    "formulaDisplay": "Viability = (Live / Total) x 100",
    "summary": "Cell Viability (%) Trypan Blue Calculator - Viability = (Live / Total) x 100 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "cells",
        "label": "Live cells",
        "unit": "cells",
        "placeholder": "145",
        "defaultValue": 145,
        "min": 0
      },
      {
        "key": "squares",
        "label": "Total cells",
        "unit": "cells",
        "placeholder": "160",
        "defaultValue": 160,
        "min": 1
      },
      {
        "key": "dilution",
        "label": "Scale",
        "unit": "%",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Cell Viability calculator work?",
        "answer": "It evaluates Viability = (Live / Total) x 100 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "cell-viability-percent-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "microscopy-total-magnification",
      "microscope-field-of-view"
    ]
  },
  {
    "slug": "microscopy-total-magnification",
    "name": "Microscope Total Magnification Calculator",
    "shortName": "Total Mag",
    "category": "cell-biology-microscopy",
    "formulaKind": "microscopy-total-mag",
    "formulaDisplay": "M_total = M_ocular x M_objective",
    "summary": "Microscope Total Magnification Calculator - M_total = M_ocular x M_objective with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "ocular",
        "label": "Ocular lens (eyepiece)",
        "unit": "x",
        "placeholder": "10",
        "defaultValue": 10,
        "min": 1
      },
      {
        "key": "objective",
        "label": "Objective lens",
        "unit": "x",
        "placeholder": "40",
        "defaultValue": 40,
        "min": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Total Mag calculator work?",
        "answer": "It evaluates M_total = M_ocular x M_objective using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "microscopy-total-magnification-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscope-field-of-view"
    ]
  },
  {
    "slug": "microscope-field-of-view",
    "name": "Microscope Field of View (FOV) Calculator",
    "shortName": "FOV Diameter",
    "category": "cell-biology-microscopy",
    "formulaKind": "field-of-view-diameter",
    "formulaDisplay": "FOV2 = (FOV1 x M1) / M2",
    "summary": "Microscope Field of View (FOV) Calculator - FOV2 = (FOV1 x M1) / M2 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "Known FOV1 (mm)",
        "unit": "mm",
        "placeholder": "4.5",
        "defaultValue": 4.5
      },
      {
        "key": "b",
        "label": "Low mag (M1)",
        "unit": "x",
        "placeholder": "40",
        "defaultValue": 40
      },
      {
        "key": "c",
        "label": "High mag (M2)",
        "unit": "x",
        "placeholder": "400",
        "defaultValue": 400
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the FOV Diameter calculator work?",
        "answer": "It evaluates FOV2 = (FOV1 x M1) / M2 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "microscope-field-of-view-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscopy-total-magnification"
    ]
  },
  {
    "slug": "specimen-actual-size",
    "name": "Specimen Actual Size from Image Calculator",
    "shortName": "Actual Size",
    "category": "cell-biology-microscopy",
    "formulaKind": "field-of-view-diameter",
    "formulaDisplay": "Actual = Image Size / Magnification",
    "summary": "Specimen Actual Size from Image Calculator - Actual = Image Size / Magnification with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "Image size (mm)",
        "unit": "mm",
        "placeholder": "20",
        "defaultValue": 20
      },
      {
        "key": "b",
        "label": "Scale to um",
        "unit": "um/mm",
        "placeholder": "1000",
        "defaultValue": 1000
      },
      {
        "key": "c",
        "label": "Magnification",
        "unit": "x",
        "placeholder": "400",
        "defaultValue": 400
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Actual Size calculator work?",
        "answer": "It evaluates Actual = Image Size / Magnification using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "specimen-actual-size-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscopy-total-magnification"
    ]
  },
  {
    "slug": "bacterial-doubling-time",
    "name": "Bacterial Doubling Time (Td) Calculator",
    "shortName": "Doubling Time",
    "category": "cell-biology-microscopy",
    "formulaKind": "doubling-time-growth",
    "formulaDisplay": "Td = t / log2(N/N0)",
    "summary": "Bacterial Doubling Time (Td) Calculator - Td = t / log2(N/N0) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Elapsed time (min)",
        "unit": "min",
        "placeholder": "120",
        "defaultValue": 120
      },
      {
        "key": "b",
        "label": "ln(2)",
        "unit": "x",
        "placeholder": "0.693",
        "defaultValue": 0.693
      },
      {
        "key": "c",
        "label": "Growth rate mu",
        "unit": "min^-1",
        "placeholder": "0.023",
        "defaultValue": 0.023
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Doubling Time calculator work?",
        "answer": "It evaluates Td = t / log2(N/N0) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "bacterial-doubling-time-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscopy-total-magnification"
    ]
  },
  {
    "slug": "specific-growth-rate-mu",
    "name": "Specific Growth Rate (mu) Calculator",
    "shortName": "Growth Rate mu",
    "category": "cell-biology-microscopy",
    "formulaKind": "specific-growth-rate",
    "formulaDisplay": "mu = (ln N - ln N0) / t",
    "summary": "Specific Growth Rate (mu) Calculator - mu = (ln N - ln N0) / t with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "ln(N/N0)",
        "unit": "nat",
        "placeholder": "1.386",
        "defaultValue": 1.386
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Time (h)",
        "unit": "h",
        "placeholder": "2",
        "defaultValue": 2
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Growth Rate mu calculator work?",
        "answer": "It evaluates mu = (ln N - ln N0) / t using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "specific-growth-rate-mu-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscopy-total-magnification"
    ]
  },
  {
    "slug": "cell-surface-area-volume",
    "name": "Cell Surface-Area-to-Volume Ratio (Cube)",
    "shortName": "SA:V Ratio",
    "category": "cell-biology-microscopy",
    "formulaKind": "surface-area-volume-cube",
    "formulaDisplay": "SA:V = 6 / s",
    "summary": "Cell Surface-Area-to-Volume Ratio (Cube) - SA:V = 6 / s with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "Constant (6)",
        "unit": "x",
        "placeholder": "6",
        "defaultValue": 6
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Side length (um)",
        "unit": "um",
        "placeholder": "10",
        "defaultValue": 10
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the SA:V Ratio calculator work?",
        "answer": "It evaluates SA:V = 6 / s using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "cell-surface-area-volume-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscopy-total-magnification"
    ]
  },
  {
    "slug": "mitotic-index-calculator",
    "name": "Mitotic Index (%) Calculator",
    "shortName": "Mitotic Index",
    "category": "cell-biology-microscopy",
    "formulaKind": "surface-area-volume-cube",
    "formulaDisplay": "MI = (Dividing / Total) x 100",
    "summary": "Mitotic Index (%) Calculator - MI = (Dividing / Total) x 100 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "Dividing cells",
        "unit": "cells",
        "placeholder": "24",
        "defaultValue": 24
      },
      {
        "key": "b",
        "label": "Percent",
        "unit": "%",
        "placeholder": "100",
        "defaultValue": 100
      },
      {
        "key": "c",
        "label": "Total cells",
        "unit": "cells",
        "placeholder": "200",
        "defaultValue": 200
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Mitotic Index calculator work?",
        "answer": "It evaluates MI = (Dividing / Total) x 100 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "mitotic-index-calculator-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscopy-total-magnification"
    ]
  },
  {
    "slug": "osmolarity-biology",
    "name": "Solution Osmolarity (mOsm/L) Calculator",
    "shortName": "Osmolarity",
    "category": "cell-biology-microscopy",
    "formulaKind": "osmolarity-van-t-hoff",
    "formulaDisplay": "Osm = i x M x 1000",
    "summary": "Solution Osmolarity (mOsm/L) Calculator - Osm = i x M x 1000 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "van t Hoff factor (i)",
        "unit": "ions",
        "placeholder": "2",
        "defaultValue": 2
      },
      {
        "key": "b",
        "label": "Molarity (M)",
        "unit": "M",
        "placeholder": "0.15",
        "defaultValue": 0.15
      },
      {
        "key": "c",
        "label": "Divider",
        "unit": "x",
        "placeholder": "0.001",
        "defaultValue": 0.001
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Osmolarity calculator work?",
        "answer": "It evaluates Osm = i x M x 1000 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "osmolarity-biology-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscopy-total-magnification"
    ]
  },
  {
    "slug": "cell-seeding-volume",
    "name": "Cell Seeding Volume Calculator",
    "shortName": "Seeding Volume",
    "category": "cell-biology-microscopy",
    "formulaKind": "dilution-c1v1",
    "formulaDisplay": "V = Target cells / Stock density",
    "summary": "Cell Seeding Volume Calculator - V = Target cells / Stock density with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "c1",
        "label": "Target cells",
        "unit": "cells",
        "placeholder": "500000",
        "defaultValue": 500000
      },
      {
        "key": "v1",
        "label": "Volume unit (mL)",
        "unit": "mL",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c2",
        "label": "Stock cells/mL",
        "unit": "cells/mL",
        "placeholder": "2000000",
        "defaultValue": 2000000
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Seeding Volume calculator work?",
        "answer": "It evaluates V = Target cells / Stock density using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "cell-seeding-volume-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscopy-total-magnification"
    ]
  },
  {
    "slug": "od600-to-cells",
    "name": "OD600 to E. coli Cells/mL Estimator",
    "shortName": "OD600 Cells",
    "category": "cell-biology-microscopy",
    "formulaKind": "cell-density-hemocytometer",
    "formulaDisplay": "cells/mL approx OD600 x 8 x 10^8",
    "summary": "OD600 to E. coli Cells/mL Estimator - cells/mL approx OD600 x 8 x 10^8 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "cells",
        "label": "OD600 reading",
        "unit": "OD",
        "placeholder": "0.6",
        "defaultValue": 0.6
      },
      {
        "key": "squares",
        "label": "Scale factor",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "dilution",
        "label": "Dilution factor",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the OD600 Cells calculator work?",
        "answer": "It evaluates cells/mL approx OD600 x 8 x 10^8 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "od600-to-cells-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscopy-total-magnification"
    ]
  },
  {
    "slug": "microscopy-resolution-abbe",
    "name": "Abbe Diffraction Limit Resolution Calculator",
    "shortName": "Abbe Limit",
    "category": "cell-biology-microscopy",
    "formulaKind": "field-of-view-diameter",
    "formulaDisplay": "d = lambda / (2 x NA)",
    "summary": "Abbe Diffraction Limit Resolution Calculator - d = lambda / (2 x NA) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Wavelength (nm)",
        "unit": "nm",
        "placeholder": "550",
        "defaultValue": 550
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "2 x NA",
        "unit": "NA",
        "placeholder": "2.5",
        "defaultValue": 2.5
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Abbe Limit calculator work?",
        "answer": "It evaluates d = lambda / (2 x NA) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "microscopy-resolution-abbe-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscopy-total-magnification"
    ]
  },
  {
    "slug": "numerical-aperture-estimate",
    "name": "Objective Numerical Aperture (NA) Estimator",
    "shortName": "Objective NA",
    "category": "cell-biology-microscopy",
    "formulaKind": "field-of-view-diameter",
    "formulaDisplay": "NA = n x sin(theta)",
    "summary": "Objective Numerical Aperture (NA) Estimator - NA = n x sin(theta) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Refractive index (n)",
        "unit": "n",
        "placeholder": "1.51",
        "defaultValue": 1.51
      },
      {
        "key": "b",
        "label": "sin(theta)",
        "unit": "ratio",
        "placeholder": "0.85",
        "defaultValue": 0.85
      },
      {
        "key": "c",
        "label": "Divider",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Objective NA calculator work?",
        "answer": "It evaluates NA = n x sin(theta) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "numerical-aperture-estimate-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscopy-total-magnification"
    ]
  },
  {
    "slug": "generation-count-n",
    "name": "Number of Cell Generations (n) Calculator",
    "shortName": "Generations n",
    "category": "cell-biology-microscopy",
    "formulaKind": "specific-growth-rate",
    "formulaDisplay": "n = log2(N/N0)",
    "summary": "Number of Cell Generations (n) Calculator - n = log2(N/N0) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "log10(N/N0)",
        "unit": "log",
        "placeholder": "2",
        "defaultValue": 2
      },
      {
        "key": "b",
        "label": "Factor (3.322)",
        "unit": "x",
        "placeholder": "3.322",
        "defaultValue": 3.322
      },
      {
        "key": "c",
        "label": "Divider",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Generations n calculator work?",
        "answer": "It evaluates n = log2(N/N0) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "generation-count-n-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscopy-total-magnification"
    ]
  },
  {
    "slug": "diffusion-time-cell",
    "name": "Diffusion Time Across Cell (t = x^2/2D)",
    "shortName": "Diffusion Time",
    "category": "cell-biology-microscopy",
    "formulaKind": "surface-area-volume-cube",
    "formulaDisplay": "t = x^2 / (2D)",
    "summary": "Diffusion Time Across Cell (t = x^2/2D) - t = x^2 / (2D) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Distance squared (x^2)",
        "unit": "um^2",
        "placeholder": "100",
        "defaultValue": 100
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "2 x D (um^2/s)",
        "unit": "um^2/s",
        "placeholder": "20",
        "defaultValue": 20
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Diffusion Time calculator work?",
        "answer": "It evaluates t = x^2 / (2D) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "diffusion-time-cell-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscopy-total-magnification"
    ]
  },
  {
    "slug": "water-potential-plant",
    "name": "Plant Cell Water Potential (Psi = Psi_s + Psi_p)",
    "shortName": "Water Potential",
    "category": "cell-biology-microscopy",
    "formulaKind": "osmolarity-van-t-hoff",
    "formulaDisplay": "Psi = Psi_s + Psi_p",
    "summary": "Plant Cell Water Potential (Psi = Psi_s + Psi_p) - Psi = Psi_s + Psi_p with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "Solute potential",
        "unit": "MPa",
        "placeholder": "-0.8",
        "defaultValue": -0.8
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Pressure adj",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Water Potential calculator work?",
        "answer": "It evaluates Psi = Psi_s + Psi_p using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "water-potential-plant-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscopy-total-magnification"
    ]
  },
  {
    "slug": "confluency-area-ratio",
    "name": "Culture Dish Confluency Estimator",
    "shortName": "Confluency %",
    "category": "cell-biology-microscopy",
    "formulaKind": "surface-area-volume-cube",
    "formulaDisplay": "Confluency = (Covered / Total) x 100",
    "summary": "Culture Dish Confluency Estimator - Confluency = (Covered / Total) x 100 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a",
        "label": "Covered area (cm^2)",
        "unit": "cm^2",
        "placeholder": "7.2",
        "defaultValue": 7.2
      },
      {
        "key": "b",
        "label": "Percent",
        "unit": "%",
        "placeholder": "100",
        "defaultValue": 100
      },
      {
        "key": "c",
        "label": "Dish area (cm^2)",
        "unit": "cm^2",
        "placeholder": "9.6",
        "defaultValue": 9.6
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Confluency % calculator work?",
        "answer": "It evaluates Confluency = (Covered / Total) x 100 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "confluency-area-ratio-guide"
    ],
    "relatedCalculatorSlugs": [
      "hemocytometer-cell-density",
      "cell-viability-percent",
      "microscopy-total-magnification"
    ]
  },
  {
    "slug": "cardiac-output-hr-sv",
    "name": "Cardiac Output (CO = HR x SV) Calculator",
    "shortName": "Cardiac Output",
    "category": "human-physiology-health",
    "formulaKind": "cardiac-output",
    "formulaDisplay": "CO = (HR x SV) / 1000",
    "summary": "Cardiac Output (CO = HR x SV) Calculator - CO = (HR x SV) / 1000 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "hr",
        "label": "Heart rate (HR)",
        "unit": "bpm",
        "placeholder": "72",
        "defaultValue": 72,
        "min": 20,
        "max": 240
      },
      {
        "key": "sv",
        "label": "Stroke volume (SV)",
        "unit": "mL/beat",
        "placeholder": "70",
        "defaultValue": 70,
        "min": 10,
        "max": 200
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Cardiac Output calculator work?",
        "answer": "It evaluates CO = (HR x SV) / 1000 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "cardiac-output-hr-sv-guide"
    ],
    "relatedCalculatorSlugs": [
      "stroke-volume-edv-esv",
      "mean-arterial-pressure",
      "pulse-pressure-reference"
    ]
  },
  {
    "slug": "stroke-volume-edv-esv",
    "name": "Stroke Volume (SV = EDV - ESV) Reference",
    "shortName": "Stroke Volume",
    "category": "human-physiology-health",
    "formulaKind": "cardiac-output",
    "formulaDisplay": "SV = EDV - ESV",
    "summary": "Stroke Volume (SV = EDV - ESV) Reference - SV = EDV - ESV with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "hr",
        "label": "CO (mL/min)",
        "unit": "mL/min",
        "placeholder": "5040",
        "defaultValue": 5040
      },
      {
        "key": "sv",
        "label": "1/HR factor",
        "unit": "min",
        "placeholder": "0.014",
        "defaultValue": 0.014
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Stroke Volume calculator work?",
        "answer": "It evaluates SV = EDV - ESV using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "stroke-volume-edv-esv-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "mean-arterial-pressure",
      "pulse-pressure-reference"
    ]
  },
  {
    "slug": "mean-arterial-pressure",
    "name": "Mean Arterial Pressure (MAP) Reference",
    "shortName": "MAP Reference",
    "category": "human-physiology-health",
    "formulaKind": "mean-arterial-pressure",
    "formulaDisplay": "MAP = (SBP + 2xDBP) / 3",
    "summary": "Mean Arterial Pressure (MAP) Reference - MAP = (SBP + 2xDBP) / 3 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "a",
        "label": "SBP + 2xDBP",
        "unit": "mmHg",
        "placeholder": "280",
        "defaultValue": 280
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "3",
        "unit": "x",
        "placeholder": "3",
        "defaultValue": 3
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the MAP Reference calculator work?",
        "answer": "It evaluates MAP = (SBP + 2xDBP) / 3 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "mean-arterial-pressure-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "pulse-pressure-reference"
    ]
  },
  {
    "slug": "pulse-pressure-reference",
    "name": "Pulse Pressure (SBP - DBP) Reference",
    "shortName": "Pulse Pressure",
    "category": "human-physiology-health",
    "formulaKind": "mean-arterial-pressure",
    "formulaDisplay": "PP = SBP - DBP",
    "summary": "Pulse Pressure (SBP - DBP) Reference - PP = SBP - DBP with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "a",
        "label": "PP value",
        "unit": "mmHg",
        "placeholder": "40",
        "defaultValue": 40
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "1",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Pulse Pressure calculator work?",
        "answer": "It evaluates PP = SBP - DBP using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "pulse-pressure-reference-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "mean-arterial-pressure"
    ]
  },
  {
    "slug": "bmi-educational-reference",
    "name": "BMI Educational Reference Calculator",
    "shortName": "BMI Reference",
    "category": "human-physiology-health",
    "formulaKind": "bmi-reference",
    "formulaDisplay": "BMI = mass(kg) / height(m)^2",
    "summary": "BMI Educational Reference Calculator - BMI = mass(kg) / height(m)^2 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "a",
        "label": "Mass",
        "unit": "kg",
        "placeholder": "70",
        "defaultValue": 70
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Height^2 (m^2)",
        "unit": "m^2",
        "placeholder": "3.06",
        "defaultValue": 3.06
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the BMI Reference calculator work?",
        "answer": "It evaluates BMI = mass(kg) / height(m)^2 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "bmi-educational-reference-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "mean-arterial-pressure"
    ]
  },
  {
    "slug": "bmr-educational-reference",
    "name": "BMR (Resting Energy) Educational Reference",
    "shortName": "BMR Reference",
    "category": "human-physiology-health",
    "formulaKind": "bmr-mifflin-reference",
    "formulaDisplay": "BMR = 10W + 6.25H - 5A + s",
    "summary": "BMR (Resting Energy) Educational Reference - BMR = 10W + 6.25H - 5A + s with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "a",
        "label": "Energy base",
        "unit": "kcal/day",
        "placeholder": "1650",
        "defaultValue": 1650
      },
      {
        "key": "b",
        "label": "Activity factor",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "1",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the BMR Reference calculator work?",
        "answer": "It evaluates BMR = 10W + 6.25H - 5A + s using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "bmr-educational-reference-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "mean-arterial-pressure"
    ]
  },
  {
    "slug": "ejection-fraction-reference",
    "name": "Cardiac Ejection Fraction (%) Reference",
    "shortName": "Ejection Fraction",
    "category": "human-physiology-health",
    "formulaKind": "cardiac-output",
    "formulaDisplay": "EF = (SV / EDV) x 100",
    "summary": "Cardiac Ejection Fraction (%) Reference - EF = (SV / EDV) x 100 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "hr",
        "label": "Stroke volume",
        "unit": "mL",
        "placeholder": "70",
        "defaultValue": 70
      },
      {
        "key": "sv",
        "label": "100 / EDV",
        "unit": "%/mL",
        "placeholder": "0.83",
        "defaultValue": 0.83
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Ejection Fraction calculator work?",
        "answer": "It evaluates EF = (SV / EDV) x 100 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "ejection-fraction-reference-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "mean-arterial-pressure"
    ]
  },
  {
    "slug": "minute-ventilation-ve",
    "name": "Minute Ventilation (VE = RR x VT) Calculator",
    "shortName": "Minute Vent.",
    "category": "human-physiology-health",
    "formulaKind": "cardiac-output",
    "formulaDisplay": "VE = RR x VT / 1000",
    "summary": "Minute Ventilation (VE = RR x VT) Calculator - VE = RR x VT / 1000 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "hr",
        "label": "Respiratory rate",
        "unit": "breaths/min",
        "placeholder": "14",
        "defaultValue": 14
      },
      {
        "key": "sv",
        "label": "Tidal volume",
        "unit": "mL",
        "placeholder": "500",
        "defaultValue": 500
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Minute Vent. calculator work?",
        "answer": "It evaluates VE = RR x VT / 1000 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "minute-ventilation-ve-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "mean-arterial-pressure"
    ]
  },
  {
    "slug": "alveolar-ventilation-va",
    "name": "Alveolar Ventilation (VA) Calculator",
    "shortName": "Alveolar Vent.",
    "category": "human-physiology-health",
    "formulaKind": "cardiac-output",
    "formulaDisplay": "VA = RR x (VT - VD) / 1000",
    "summary": "Alveolar Ventilation (VA) Calculator - VA = RR x (VT - VD) / 1000 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "hr",
        "label": "Resp. rate",
        "unit": "breaths/min",
        "placeholder": "14",
        "defaultValue": 14
      },
      {
        "key": "sv",
        "label": "Effective TV (mL)",
        "unit": "mL",
        "placeholder": "350",
        "defaultValue": 350
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Alveolar Vent. calculator work?",
        "answer": "It evaluates VA = RR x (VT - VD) / 1000 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "alveolar-ventilation-va-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "mean-arterial-pressure"
    ]
  },
  {
    "slug": "creatinine-clearance-edu",
    "name": "Creatinine Clearance (Educational Equation)",
    "shortName": "CrCl Reference",
    "category": "human-physiology-health",
    "formulaKind": "creatinine-clearance-cockcroft",
    "formulaDisplay": "CrCl = ((140-age)xwt) / (72xSCr)",
    "summary": "Creatinine Clearance (Educational Equation) - CrCl = ((140-age)xwt) / (72xSCr) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "a",
        "label": "(140-age)xwt",
        "unit": "kg.y",
        "placeholder": "7000",
        "defaultValue": 7000
      },
      {
        "key": "b",
        "label": "Sex adj",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "72 x SCr",
        "unit": "mg/dL",
        "placeholder": "72",
        "defaultValue": 72
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the CrCl Reference calculator work?",
        "answer": "It evaluates CrCl = ((140-age)xwt) / (72xSCr) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "creatinine-clearance-edu-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "mean-arterial-pressure"
    ]
  },
  {
    "slug": "total-peripheral-resistance",
    "name": "Total Peripheral Resistance (TPR = MAP/CO)",
    "shortName": "TPR Reference",
    "category": "human-physiology-health",
    "formulaKind": "mean-arterial-pressure",
    "formulaDisplay": "TPR = MAP / CO",
    "summary": "Total Peripheral Resistance (TPR = MAP/CO) - TPR = MAP / CO with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "a",
        "label": "MAP",
        "unit": "mmHg",
        "placeholder": "93",
        "defaultValue": 93
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "CO (L/min)",
        "unit": "L/min",
        "placeholder": "5",
        "defaultValue": 5
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the TPR Reference calculator work?",
        "answer": "It evaluates TPR = MAP / CO using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "total-peripheral-resistance-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "mean-arterial-pressure"
    ]
  },
  {
    "slug": "blood-volume-estimate",
    "name": "Estimated Blood Volume (70 mL/kg) Reference",
    "shortName": "Blood Volume",
    "category": "human-physiology-health",
    "formulaKind": "cardiac-output",
    "formulaDisplay": "BV = Mass(kg) x 70 / 1000",
    "summary": "Estimated Blood Volume (70 mL/kg) Reference - BV = Mass(kg) x 70 / 1000 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "hr",
        "label": "Mass",
        "unit": "kg",
        "placeholder": "70",
        "defaultValue": 70
      },
      {
        "key": "sv",
        "label": "mL/kg",
        "unit": "mL/kg",
        "placeholder": "70",
        "defaultValue": 70
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Blood Volume calculator work?",
        "answer": "It evaluates BV = Mass(kg) x 70 / 1000 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "blood-volume-estimate-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "mean-arterial-pressure"
    ]
  },
  {
    "slug": "vo2-fick-equation",
    "name": "VO2 Estimate (Fick Principle) Calculator",
    "shortName": "Fick VO2",
    "category": "human-physiology-health",
    "formulaKind": "cardiac-output",
    "formulaDisplay": "VO2 = CO x (a-v O2 diff)",
    "summary": "VO2 Estimate (Fick Principle) Calculator - VO2 = CO x (a-v O2 diff) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "hr",
        "label": "CO (L/min)",
        "unit": "L/min",
        "placeholder": "5",
        "defaultValue": 5
      },
      {
        "key": "sv",
        "label": "a-v O2 diff (mL/L)",
        "unit": "mL/L",
        "placeholder": "50",
        "defaultValue": 50
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Fick VO2 calculator work?",
        "answer": "It evaluates VO2 = CO x (a-v O2 diff) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "vo2-fick-equation-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "mean-arterial-pressure"
    ]
  },
  {
    "slug": "oxygen-content-blood",
    "name": "Arterial Oxygen Content (CaO2) Reference",
    "shortName": "CaO2 Reference",
    "category": "human-physiology-health",
    "formulaKind": "mean-arterial-pressure",
    "formulaDisplay": "CaO2 approx 1.34 x Hb x SaO2",
    "summary": "Arterial Oxygen Content (CaO2) Reference - CaO2 approx 1.34 x Hb x SaO2 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "a",
        "label": "1.34 x Hb",
        "unit": "mL/dL",
        "placeholder": "20.1",
        "defaultValue": 20.1
      },
      {
        "key": "b",
        "label": "SaO2 fraction",
        "unit": "ratio",
        "placeholder": "0.98",
        "defaultValue": 0.98
      },
      {
        "key": "c",
        "label": "1",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the CaO2 Reference calculator work?",
        "answer": "It evaluates CaO2 approx 1.34 x Hb x SaO2 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "oxygen-content-blood-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "mean-arterial-pressure"
    ]
  },
  {
    "slug": "glomerular-filtration-edu",
    "name": "Net Filtration Pressure (NFP) Reference",
    "shortName": "Glomerular NFP",
    "category": "human-physiology-health",
    "formulaKind": "mean-arterial-pressure",
    "formulaDisplay": "NFP = PG - PB - pi_G",
    "summary": "Net Filtration Pressure (NFP) Reference - NFP = PG - PB - pi_G with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "a",
        "label": "Net pressure",
        "unit": "mmHg",
        "placeholder": "10",
        "defaultValue": 10
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "1",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Glomerular NFP calculator work?",
        "answer": "It evaluates NFP = PG - PB - pi_G using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "glomerular-filtration-edu-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "mean-arterial-pressure"
    ]
  },
  {
    "slug": "nernst-membrane-potassium",
    "name": "Resting Membrane Potential (Nernst K+) Reference",
    "shortName": "Nernst K+",
    "category": "human-physiology-health",
    "formulaKind": "mean-arterial-pressure",
    "formulaDisplay": "Ek approx 61.5 log10([Ko]/[Ki])",
    "summary": "Resting Membrane Potential (Nernst K+) Reference - Ek approx 61.5 log10([Ko]/[Ki]) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "a",
        "label": "-90 mV ref",
        "unit": "mV",
        "placeholder": "-90",
        "defaultValue": -90
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "1",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Nernst K+ calculator work?",
        "answer": "It evaluates Ek approx 61.5 log10([Ko]/[Ki]) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "nernst-membrane-potassium-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "mean-arterial-pressure"
    ]
  },
  {
    "slug": "body-surface-area-edu",
    "name": "Body Surface Area (Mosteller) Reference",
    "shortName": "BSA Reference",
    "category": "human-physiology-health",
    "formulaKind": "bmi-reference",
    "formulaDisplay": "BSA = sqrt((H cm x W kg)/3600)",
    "summary": "Body Surface Area (Mosteller) Reference - BSA = sqrt((H cm x W kg)/3600) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "a",
        "label": "HxW/3600",
        "unit": "m^4",
        "placeholder": "3.3",
        "defaultValue": 3.3
      },
      {
        "key": "b",
        "label": "Factor",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "1.82",
        "unit": "x",
        "placeholder": "1.82",
        "defaultValue": 1.82
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the BSA Reference calculator work?",
        "answer": "It evaluates BSA = sqrt((H cm x W kg)/3600) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "body-surface-area-edu-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "mean-arterial-pressure"
    ]
  },
  {
    "slug": "max-heart-rate-edu",
    "name": "Age-Predicted Max Heart Rate (220 - age)",
    "shortName": "Max HR Ref",
    "category": "human-physiology-health",
    "formulaKind": "mean-arterial-pressure",
    "formulaDisplay": "HRmax = 220 - age",
    "summary": "Age-Predicted Max Heart Rate (220 - age) - HRmax = 220 - age with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "educationalDisclaimer": "Educational reference only - not intended for medical diagnosis or clinical care.",
    "inputs": [
      {
        "key": "a",
        "label": "220 - age",
        "unit": "bpm",
        "placeholder": "195",
        "defaultValue": 195
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "1",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Max HR Ref calculator work?",
        "answer": "It evaluates HRmax = 220 - age using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "max-heart-rate-edu-guide"
    ],
    "relatedCalculatorSlugs": [
      "cardiac-output-hr-sv",
      "stroke-volume-edv-esv",
      "mean-arterial-pressure"
    ]
  },
  {
    "slug": "logistic-population-growth",
    "name": "Logistic Population Growth (dN/dt) Calculator",
    "shortName": "Logistic Growth",
    "category": "ecology-population-dynamics",
    "formulaKind": "logistic-growth-rate",
    "formulaDisplay": "dN/dt = rN((K-N)/K)",
    "summary": "Logistic Population Growth (dN/dt) Calculator - dN/dt = rN((K-N)/K) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "r",
        "label": "Intrinsic growth rate (r)",
        "unit": "time^-1",
        "placeholder": "0.2",
        "defaultValue": 0.2,
        "step": "0.01"
      },
      {
        "key": "n",
        "label": "Current population (N)",
        "unit": "ind",
        "placeholder": "400",
        "defaultValue": 400,
        "min": 0
      },
      {
        "key": "k",
        "label": "Carrying capacity (K)",
        "unit": "ind",
        "placeholder": "1000",
        "defaultValue": 1000,
        "min": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Logistic Growth calculator work?",
        "answer": "It evaluates dN/dt = rN((K-N)/K) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "logistic-population-growth-guide"
    ],
    "relatedCalculatorSlugs": [
      "exponential-growth-rate",
      "shannon-wiener-diversity",
      "simpson-diversity-index"
    ]
  },
  {
    "slug": "exponential-growth-rate",
    "name": "Exponential Growth (dN/dt = rN) Calculator",
    "shortName": "Exp. Growth",
    "category": "ecology-population-dynamics",
    "formulaKind": "population-growth-rate",
    "formulaDisplay": "dN/dt = r x N",
    "summary": "Exponential Growth (dN/dt = rN) Calculator - dN/dt = r x N with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "Growth rate (r)",
        "unit": "time^-1",
        "placeholder": "0.15",
        "defaultValue": 0.15
      },
      {
        "key": "b",
        "label": "Population (N)",
        "unit": "ind",
        "placeholder": "500",
        "defaultValue": 500
      },
      {
        "key": "c",
        "label": "1",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Exp. Growth calculator work?",
        "answer": "It evaluates dN/dt = r x N using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "exponential-growth-rate-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "shannon-wiener-diversity",
      "simpson-diversity-index"
    ]
  },
  {
    "slug": "shannon-wiener-diversity",
    "name": "Shannon-Wiener Diversity Index (H) Calculator",
    "shortName": "Shannon H",
    "category": "ecology-population-dynamics",
    "formulaKind": "shannon-diversity-index",
    "formulaDisplay": "H = -sum pi ln(pi)",
    "summary": "Shannon-Wiener Diversity Index (H) Calculator - H = -sum pi ln(pi) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "p1",
        "label": "Species 1 proportion",
        "unit": "ratio",
        "placeholder": "0.5",
        "defaultValue": 0.5,
        "min": 0,
        "max": 1,
        "step": "0.01"
      },
      {
        "key": "p2",
        "label": "Species 2 proportion",
        "unit": "ratio",
        "placeholder": "0.3",
        "defaultValue": 0.3,
        "min": 0,
        "max": 1,
        "step": "0.01"
      },
      {
        "key": "p3",
        "label": "Species 3 proportion",
        "unit": "ratio",
        "placeholder": "0.2",
        "defaultValue": 0.2,
        "min": 0,
        "max": 1,
        "step": "0.01"
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Shannon H calculator work?",
        "answer": "It evaluates H = -sum pi ln(pi) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "shannon-wiener-diversity-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "simpson-diversity-index"
    ]
  },
  {
    "slug": "simpson-diversity-index",
    "name": "Simpson Diversity Index (D) Calculator",
    "shortName": "Simpson D",
    "category": "ecology-population-dynamics",
    "formulaKind": "simpson-diversity-index",
    "formulaDisplay": "D = sum n(n-1) / N(N-1)",
    "summary": "Simpson Diversity Index (D) Calculator - D = sum n(n-1) / N(N-1) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "sum n(n-1)",
        "unit": "pairs",
        "placeholder": "120",
        "defaultValue": 120
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "N(N-1)",
        "unit": "pairs",
        "placeholder": "380",
        "defaultValue": 380
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Simpson D calculator work?",
        "answer": "It evaluates D = sum n(n-1) / N(N-1) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "simpson-diversity-index-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "shannon-wiener-diversity"
    ]
  },
  {
    "slug": "lincoln-petersen-capture",
    "name": "Lincoln-Petersen Capture-Recapture Estimator",
    "shortName": "Lincoln-Petersen",
    "category": "ecology-population-dynamics",
    "formulaKind": "lincoln-petersen-capture",
    "formulaDisplay": "N = (M x C) / R",
    "summary": "Lincoln-Petersen Capture-Recapture Estimator - N = (M x C) / R with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Marked first (M)",
        "unit": "ind",
        "placeholder": "50",
        "defaultValue": 50
      },
      {
        "key": "b",
        "label": "Second sample (C)",
        "unit": "ind",
        "placeholder": "40",
        "defaultValue": 40
      },
      {
        "key": "c",
        "label": "Recaptured marked (R)",
        "unit": "ind",
        "placeholder": "10",
        "defaultValue": 10
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Lincoln-Petersen calculator work?",
        "answer": "It evaluates N = (M x C) / R using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "lincoln-petersen-capture-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "shannon-wiener-diversity"
    ]
  },
  {
    "slug": "carrying-capacity-msy",
    "name": "Maximum Sustainable Yield (K/2) Calculator",
    "shortName": "MSY (K/2)",
    "category": "ecology-population-dynamics",
    "formulaKind": "carrying-capacity-harvest",
    "formulaDisplay": "MSY = rK / 4",
    "summary": "Maximum Sustainable Yield (K/2) Calculator - MSY = rK / 4 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Intrinsic rate (r)",
        "unit": "yr^-1",
        "placeholder": "0.4",
        "defaultValue": 0.4
      },
      {
        "key": "b",
        "label": "Carrying capacity (K)",
        "unit": "ind",
        "placeholder": "2000",
        "defaultValue": 2000
      },
      {
        "key": "c",
        "label": "4",
        "unit": "x",
        "placeholder": "4",
        "defaultValue": 4
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the MSY (K/2) calculator work?",
        "answer": "It evaluates MSY = rK / 4 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "carrying-capacity-msy-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "shannon-wiener-diversity"
    ]
  },
  {
    "slug": "population-density-area",
    "name": "Population Density (N / Area) Calculator",
    "shortName": "Pop Density",
    "category": "ecology-population-dynamics",
    "formulaKind": "population-growth-rate",
    "formulaDisplay": "D = N / A",
    "summary": "Population Density (N / Area) Calculator - D = N / A with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "Individuals (N)",
        "unit": "ind",
        "placeholder": "320",
        "defaultValue": 320
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Area (km^2)",
        "unit": "km^2",
        "placeholder": "16",
        "defaultValue": 16
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Pop Density calculator work?",
        "answer": "It evaluates D = N / A using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "population-density-area-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "shannon-wiener-diversity"
    ]
  },
  {
    "slug": "birth-death-net-rate",
    "name": "Per Capita Growth (r = b - d) Calculator",
    "shortName": "Per Capita r",
    "category": "ecology-population-dynamics",
    "formulaKind": "population-growth-rate",
    "formulaDisplay": "r = (B - D) / N",
    "summary": "Per Capita Growth (r = b - d) Calculator - r = (B - D) / N with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "Births - Deaths",
        "unit": "ind",
        "placeholder": "45",
        "defaultValue": 45
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Population (N)",
        "unit": "ind",
        "placeholder": "500",
        "defaultValue": 500
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Per Capita r calculator work?",
        "answer": "It evaluates r = (B - D) / N using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "birth-death-net-rate-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "shannon-wiener-diversity"
    ]
  },
  {
    "slug": "trophic-energy-10-percent",
    "name": "Trophic Energy Transfer (10% Rule) Calculator",
    "shortName": "10% Rule",
    "category": "ecology-population-dynamics",
    "formulaKind": "population-growth-rate",
    "formulaDisplay": "E_next = E_prev x 0.1",
    "summary": "Trophic Energy Transfer (10% Rule) Calculator - E_next = E_prev x 0.1 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "Producer energy (J)",
        "unit": "J",
        "placeholder": "10000",
        "defaultValue": 10000
      },
      {
        "key": "b",
        "label": "Efficiency",
        "unit": "ratio",
        "placeholder": "0.1",
        "defaultValue": 0.1
      },
      {
        "key": "c",
        "label": "1",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the 10% Rule calculator work?",
        "answer": "It evaluates E_next = E_prev x 0.1 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "trophic-energy-10-percent-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "shannon-wiener-diversity"
    ]
  },
  {
    "slug": "net-primary-productivity",
    "name": "Net Primary Productivity (NPP = GPP - R)",
    "shortName": "NPP Calculator",
    "category": "ecology-population-dynamics",
    "formulaKind": "population-growth-rate",
    "formulaDisplay": "NPP = GPP - R",
    "summary": "Net Primary Productivity (NPP = GPP - R) - NPP = GPP - R with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "GPP - R",
        "unit": "g/m^2/yr",
        "placeholder": "850",
        "defaultValue": 850
      },
      {
        "key": "b",
        "label": "Area (m^2)",
        "unit": "m^2",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "1",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the NPP Calculator calculator work?",
        "answer": "It evaluates NPP = GPP - R using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "net-primary-productivity-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "shannon-wiener-diversity"
    ]
  },
  {
    "slug": "species-evenness-pielou",
    "name": "Pielou Species Evenness (J = H/ln S)",
    "shortName": "Evenness J",
    "category": "ecology-population-dynamics",
    "formulaKind": "population-growth-rate",
    "formulaDisplay": "J = H / ln(S)",
    "summary": "Pielou Species Evenness (J = H/ln S) - J = H / ln(S) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Shannon H",
        "unit": "nats",
        "placeholder": "1.4",
        "defaultValue": 1.4
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "ln(S)",
        "unit": "nats",
        "placeholder": "1.609",
        "defaultValue": 1.609
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Evenness J calculator work?",
        "answer": "It evaluates J = H / ln(S) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "species-evenness-pielou-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "shannon-wiener-diversity"
    ]
  },
  {
    "slug": "jaccard-similarity-index",
    "name": "Jaccard Similarity Index Calculator",
    "shortName": "Jaccard Index",
    "category": "ecology-population-dynamics",
    "formulaKind": "population-growth-rate",
    "formulaDisplay": "J = A / (A + B + C)",
    "summary": "Jaccard Similarity Index Calculator - J = A / (A + B + C) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Shared species",
        "unit": "count",
        "placeholder": "8",
        "defaultValue": 8
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Total unique",
        "unit": "count",
        "placeholder": "20",
        "defaultValue": 20
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Jaccard Index calculator work?",
        "answer": "It evaluates J = A / (A + B + C) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "jaccard-similarity-index-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "shannon-wiener-diversity"
    ]
  },
  {
    "slug": "sorensen-dice-similarity",
    "name": "Sorensen Similarity Coefficient Calculator",
    "shortName": "Sorensen Index",
    "category": "ecology-population-dynamics",
    "formulaKind": "population-growth-rate",
    "formulaDisplay": "QS = 2C / (A + B)",
    "summary": "Sorensen Similarity Coefficient Calculator - QS = 2C / (A + B) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "2 x Shared",
        "unit": "count",
        "placeholder": "16",
        "defaultValue": 16
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Sum A+B",
        "unit": "count",
        "placeholder": "28",
        "defaultValue": 28
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Sorensen Index calculator work?",
        "answer": "It evaluates QS = 2C / (A + B) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "sorensen-dice-similarity-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "shannon-wiener-diversity"
    ]
  },
  {
    "slug": "quadrat-population-estimate",
    "name": "Quadrat Sampling Population Estimator",
    "shortName": "Quadrat Est.",
    "category": "ecology-population-dynamics",
    "formulaKind": "population-growth-rate",
    "formulaDisplay": "N = Mean/quadrat x (Total area / Quadrat area)",
    "summary": "Quadrat Sampling Population Estimator - N = Mean/quadrat x (Total area / Quadrat area) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "Mean per quadrat",
        "unit": "ind",
        "placeholder": "6.5",
        "defaultValue": 6.5
      },
      {
        "key": "b",
        "label": "Total area (m^2)",
        "unit": "m^2",
        "placeholder": "500",
        "defaultValue": 500
      },
      {
        "key": "c",
        "label": "Quadrat area (m^2)",
        "unit": "m^2",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Quadrat Est. calculator work?",
        "answer": "It evaluates N = Mean/quadrat x (Total area / Quadrat area) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "quadrat-population-estimate-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "shannon-wiener-diversity"
    ]
  },
  {
    "slug": "ecological-footprint-ratio",
    "name": "Biocapacity Ratio Estimator",
    "shortName": "Biocapacity",
    "category": "ecology-population-dynamics",
    "formulaKind": "population-growth-rate",
    "formulaDisplay": "Ratio = Biocapacity / Footprint",
    "summary": "Biocapacity Ratio Estimator - Ratio = Biocapacity / Footprint with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Biocapacity",
        "unit": "gha",
        "placeholder": "1.6",
        "defaultValue": 1.6
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Footprint",
        "unit": "gha",
        "placeholder": "2.4",
        "defaultValue": 2.4
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Biocapacity calculator work?",
        "answer": "It evaluates Ratio = Biocapacity / Footprint using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "ecological-footprint-ratio-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "shannon-wiener-diversity"
    ]
  },
  {
    "slug": "predator-prey-growth",
    "name": "Lotka-Volterra Prey Growth Estimator",
    "shortName": "Prey Growth",
    "category": "ecology-population-dynamics",
    "formulaKind": "population-growth-rate",
    "formulaDisplay": "dN/dt = rN - aNP",
    "summary": "Lotka-Volterra Prey Growth Estimator - dN/dt = rN - aNP with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Net rate",
        "unit": "yr^-1",
        "placeholder": "0.08",
        "defaultValue": 0.08
      },
      {
        "key": "b",
        "label": "Prey N",
        "unit": "ind",
        "placeholder": "300",
        "defaultValue": 300
      },
      {
        "key": "c",
        "label": "1",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Prey Growth calculator work?",
        "answer": "It evaluates dN/dt = rN - aNP using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "predator-prey-growth-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "shannon-wiener-diversity"
    ]
  },
  {
    "slug": "biomass-density-ratio",
    "name": "Biomass Density (kg/m^2) Calculator",
    "shortName": "Biomass Density",
    "category": "ecology-population-dynamics",
    "formulaKind": "population-growth-rate",
    "formulaDisplay": "B = Total mass / Area",
    "summary": "Biomass Density (kg/m^2) Calculator - B = Total mass / Area with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "Total dry mass",
        "unit": "kg",
        "placeholder": "240",
        "defaultValue": 240
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Area (m^2)",
        "unit": "m^2",
        "placeholder": "120",
        "defaultValue": 120
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Biomass Density calculator work?",
        "answer": "It evaluates B = Total mass / Area using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "biomass-density-ratio-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "shannon-wiener-diversity"
    ]
  },
  {
    "slug": "doubling-time-rule-70",
    "name": "Population Doubling Time (Rule of 70)",
    "shortName": "Rule of 70",
    "category": "ecology-population-dynamics",
    "formulaKind": "population-growth-rate",
    "formulaDisplay": "Td = 70 / r%",
    "summary": "Population Doubling Time (Rule of 70) - Td = 70 / r% with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "70",
        "unit": "yr.%",
        "placeholder": "70",
        "defaultValue": 70
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Annual growth (%)",
        "unit": "%",
        "placeholder": "2.0",
        "defaultValue": 2
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Rule of 70 calculator work?",
        "answer": "It evaluates Td = 70 / r% using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "doubling-time-rule-70-guide"
    ],
    "relatedCalculatorSlugs": [
      "logistic-population-growth",
      "exponential-growth-rate",
      "shannon-wiener-diversity"
    ]
  },
  {
    "slug": "michaelis-menten-velocity",
    "name": "Michaelis-Menten Enzyme Velocity Calculator",
    "shortName": "Michaelis-Menten",
    "category": "biochemistry-enzymes",
    "formulaKind": "michaelis-menten-rate",
    "formulaDisplay": "v = (Vmax x [S]) / (Km + [S])",
    "summary": "Michaelis-Menten Enzyme Velocity Calculator - v = (Vmax x [S]) / (Km + [S]) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "vmax",
        "label": "Vmax",
        "unit": "umol/min",
        "placeholder": "120",
        "defaultValue": 120,
        "min": 0
      },
      {
        "key": "km",
        "label": "Km",
        "unit": "mM",
        "placeholder": "5",
        "defaultValue": 5,
        "min": 0.001
      },
      {
        "key": "substrate",
        "label": "Substrate [S]",
        "unit": "mM",
        "placeholder": "10",
        "defaultValue": 10,
        "min": 0
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Michaelis-Menten calculator work?",
        "answer": "It evaluates v = (Vmax x [S]) / (Km + [S]) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "michaelis-menten-velocity-guide"
    ],
    "relatedCalculatorSlugs": [
      "q10-temperature-coefficient",
      "turnover-number-kcat",
      "catalytic-efficiency-ratio"
    ]
  },
  {
    "slug": "q10-temperature-coefficient",
    "name": "Q10 Temperature Coefficient Calculator",
    "shortName": "Q10 Coefficient",
    "category": "biochemistry-enzymes",
    "formulaKind": "q10-temperature-coefficient",
    "formulaDisplay": "Q10 = (R2 / R1)^(10 / (T2 - T1))",
    "summary": "Q10 Temperature Coefficient Calculator - Q10 = (R2 / R1)^(10 / (T2 - T1)) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "r1",
        "label": "Rate at T1 (R1)",
        "unit": "units",
        "placeholder": "12",
        "defaultValue": 12,
        "min": 0.001
      },
      {
        "key": "r2",
        "label": "Rate at T2 (R2)",
        "unit": "units",
        "placeholder": "24",
        "defaultValue": 24,
        "min": 0.001
      },
      {
        "key": "t1",
        "label": "Temp 1 (T1)",
        "unit": "C",
        "placeholder": "20",
        "defaultValue": 20
      },
      {
        "key": "t2",
        "label": "Temp 2 (T2)",
        "unit": "C",
        "placeholder": "30",
        "defaultValue": 30
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Q10 Coefficient calculator work?",
        "answer": "It evaluates Q10 = (R2 / R1)^(10 / (T2 - T1)) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "q10-temperature-coefficient-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "turnover-number-kcat",
      "catalytic-efficiency-ratio"
    ]
  },
  {
    "slug": "turnover-number-kcat",
    "name": "Enzyme Turnover Number (kcat) Calculator",
    "shortName": "kcat Turnover",
    "category": "biochemistry-enzymes",
    "formulaKind": "turnover-number-kcat",
    "formulaDisplay": "kcat = Vmax / [E]total",
    "summary": "Enzyme Turnover Number (kcat) Calculator - kcat = Vmax / [E]total with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Vmax (uM/s)",
        "unit": "uM/s",
        "placeholder": "50",
        "defaultValue": 50
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "[E]total (uM)",
        "unit": "uM",
        "placeholder": "0.05",
        "defaultValue": 0.05
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the kcat Turnover calculator work?",
        "answer": "It evaluates kcat = Vmax / [E]total using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "turnover-number-kcat-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "catalytic-efficiency-ratio"
    ]
  },
  {
    "slug": "catalytic-efficiency-ratio",
    "name": "Catalytic Efficiency (kcat/Km) Calculator",
    "shortName": "kcat/Km",
    "category": "biochemistry-enzymes",
    "formulaKind": "turnover-number-kcat",
    "formulaDisplay": "Eff = kcat / Km",
    "summary": "Catalytic Efficiency (kcat/Km) Calculator - Eff = kcat / Km with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "kcat (s^-1)",
        "unit": "s^-1",
        "placeholder": "1000",
        "defaultValue": 1000
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Km (M)",
        "unit": "M",
        "placeholder": "0.001",
        "defaultValue": 0.001
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the kcat/Km calculator work?",
        "answer": "It evaluates Eff = kcat / Km using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "catalytic-efficiency-ratio-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "turnover-number-kcat"
    ]
  },
  {
    "slug": "enzyme-specific-activity",
    "name": "Enzyme Specific Activity (U/mg) Calculator",
    "shortName": "Specific Activity",
    "category": "biochemistry-enzymes",
    "formulaKind": "enzyme-specific-activity",
    "formulaDisplay": "SA = Units / Total protein (mg)",
    "summary": "Enzyme Specific Activity (U/mg) Calculator - SA = Units / Total protein (mg) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a",
        "label": "Total activity (U)",
        "unit": "U",
        "placeholder": "250",
        "defaultValue": 250
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Protein mass (mg)",
        "unit": "mg",
        "placeholder": "5",
        "defaultValue": 5
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Specific Activity calculator work?",
        "answer": "It evaluates SA = Units / Total protein (mg) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "enzyme-specific-activity-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "turnover-number-kcat"
    ]
  },
  {
    "slug": "lineweaver-burk-vmax",
    "name": "Lineweaver-Burk Intercept (1/Vmax) Calculator",
    "shortName": "LB 1/Vmax",
    "category": "biochemistry-enzymes",
    "formulaKind": "lineweaver-burk-vmax",
    "formulaDisplay": "1/v = (Km/Vmax)(1/[S]) + 1/Vmax",
    "summary": "Lineweaver-Burk Intercept (1/Vmax) Calculator - 1/v = (Km/Vmax)(1/[S]) + 1/Vmax with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "1",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "y-intercept",
        "unit": "min/umol",
        "placeholder": "0.02",
        "defaultValue": 0.02
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the LB 1/Vmax calculator work?",
        "answer": "It evaluates 1/v = (Km/Vmax)(1/[S]) + 1/Vmax using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "lineweaver-burk-vmax-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "turnover-number-kcat"
    ]
  },
  {
    "slug": "competitive-inhibition-km",
    "name": "Competitive Inhibition Apparent Km Calculator",
    "shortName": "Apparent Km",
    "category": "biochemistry-enzymes",
    "formulaKind": "michaelis-menten-rate",
    "formulaDisplay": "Km_app = Km x (1 + [I]/Ki)",
    "summary": "Competitive Inhibition Apparent Km Calculator - Km_app = Km x (1 + [I]/Ki) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "vmax",
        "label": "Km_app",
        "unit": "mM",
        "placeholder": "10",
        "defaultValue": 10
      },
      {
        "key": "km",
        "label": "Km",
        "unit": "mM",
        "placeholder": "5",
        "defaultValue": 5
      },
      {
        "key": "substrate",
        "label": "[S]",
        "unit": "mM",
        "placeholder": "10",
        "defaultValue": 10
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Apparent Km calculator work?",
        "answer": "It evaluates Km_app = Km x (1 + [I]/Ki) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "competitive-inhibition-km-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "turnover-number-kcat"
    ]
  },
  {
    "slug": "hill-equation-occupancy",
    "name": "Hill Equation Fractional Occupancy Calculator",
    "shortName": "Hill Equation",
    "category": "biochemistry-enzymes",
    "formulaKind": "hill-equation-occupancy",
    "formulaDisplay": "Y = [L]^n / (Kd^n + [L]^n)",
    "summary": "Hill Equation Fractional Occupancy Calculator - Y = [L]^n / (Kd^n + [L]^n) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "[L]^n",
        "unit": "mM^n",
        "placeholder": "16",
        "defaultValue": 16
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Kd^n + [L]^n",
        "unit": "mM^n",
        "placeholder": "20",
        "defaultValue": 20
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Hill Equation calculator work?",
        "answer": "It evaluates Y = [L]^n / (Kd^n + [L]^n) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "hill-equation-occupancy-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "turnover-number-kcat"
    ]
  },
  {
    "slug": "atp-energy-yield-glucose",
    "name": "ATP Yield from Glucose Oxidation Estimator",
    "shortName": "ATP Yield",
    "category": "biochemistry-enzymes",
    "formulaKind": "enzyme-specific-activity",
    "formulaDisplay": "ATP approx 30-32 per glucose",
    "summary": "ATP Yield from Glucose Oxidation Estimator - ATP approx 30-32 per glucose with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "Glucose moles",
        "unit": "mol",
        "placeholder": "2",
        "defaultValue": 2
      },
      {
        "key": "b",
        "label": "ATP/glucose",
        "unit": "mol",
        "placeholder": "32",
        "defaultValue": 32
      },
      {
        "key": "c",
        "label": "1",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the ATP Yield calculator work?",
        "answer": "It evaluates ATP approx 30-32 per glucose using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "atp-energy-yield-glucose-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "turnover-number-kcat"
    ]
  },
  {
    "slug": "respiratory-quotient-rq",
    "name": "Respiratory Quotient (RQ = CO2/O2) Calculator",
    "shortName": "RQ Ratio",
    "category": "biochemistry-enzymes",
    "formulaKind": "enzyme-specific-activity",
    "formulaDisplay": "RQ = CO2 produced / O2 consumed",
    "summary": "Respiratory Quotient (RQ = CO2/O2) Calculator - RQ = CO2 produced / O2 consumed with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Matric/FSc",
    "inputs": [
      {
        "key": "a",
        "label": "CO2 produced (mL)",
        "unit": "mL",
        "placeholder": "600",
        "defaultValue": 600
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "O2 consumed (mL)",
        "unit": "mL",
        "placeholder": "600",
        "defaultValue": 600
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the RQ Ratio calculator work?",
        "answer": "It evaluates RQ = CO2 produced / O2 consumed using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Matric/FSc tool?",
        "answer": "Designed for Matric/FSc students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "respiratory-quotient-rq-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "turnover-number-kcat"
    ]
  },
  {
    "slug": "henderson-hasselbalch-bio",
    "name": "Biological Buffer pH Ratio Estimator",
    "shortName": "Bio Buffer pH",
    "category": "biochemistry-enzymes",
    "formulaKind": "enzyme-specific-activity",
    "formulaDisplay": "Ratio = [A-]/[HA]",
    "summary": "Biological Buffer pH Ratio Estimator - Ratio = [A-]/[HA] with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "[A-] (mM)",
        "unit": "mM",
        "placeholder": "24",
        "defaultValue": 24
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "[HA] (mM)",
        "unit": "mM",
        "placeholder": "1.2",
        "defaultValue": 1.2
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Bio Buffer pH calculator work?",
        "answer": "It evaluates Ratio = [A-]/[HA] using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "henderson-hasselbalch-bio-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "turnover-number-kcat"
    ]
  },
  {
    "slug": "isoelectric-point-pi",
    "name": "Amino Acid Isoelectric Point (pI) Calculator",
    "shortName": "Amino Acid pI",
    "category": "biochemistry-enzymes",
    "formulaKind": "enzyme-specific-activity",
    "formulaDisplay": "pI = (pK1 + pK2) / 2",
    "summary": "Amino Acid Isoelectric Point (pI) Calculator - pI = (pK1 + pK2) / 2 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "pK1 + pK2",
        "unit": "pH",
        "placeholder": "11.9",
        "defaultValue": 11.9
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "2",
        "unit": "x",
        "placeholder": "2",
        "defaultValue": 2
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Amino Acid pI calculator work?",
        "answer": "It evaluates pI = (pK1 + pK2) / 2 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "isoelectric-point-pi-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "turnover-number-kcat"
    ]
  },
  {
    "slug": "protein-molecular-weight",
    "name": "Protein Molecular Weight from Residues",
    "shortName": "Protein MW",
    "category": "biochemistry-enzymes",
    "formulaKind": "enzyme-specific-activity",
    "formulaDisplay": "MW(kDa) approx residues x 0.11",
    "summary": "Protein Molecular Weight from Residues - MW(kDa) approx residues x 0.11 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a",
        "label": "Amino acid count",
        "unit": "aa",
        "placeholder": "350",
        "defaultValue": 350
      },
      {
        "key": "b",
        "label": "0.11 kDa/aa",
        "unit": "kDa",
        "placeholder": "0.11",
        "defaultValue": 0.11
      },
      {
        "key": "c",
        "label": "1",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Protein MW calculator work?",
        "answer": "It evaluates MW(kDa) approx residues x 0.11 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "protein-molecular-weight-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "turnover-number-kcat"
    ]
  },
  {
    "slug": "purification-fold-enzyme",
    "name": "Enzyme Purification Fold Calculator",
    "shortName": "Purification Fold",
    "category": "biochemistry-enzymes",
    "formulaKind": "enzyme-specific-activity",
    "formulaDisplay": "Fold = SA_step / SA_crude",
    "summary": "Enzyme Purification Fold Calculator - Fold = SA_step / SA_crude with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a",
        "label": "Step SA (U/mg)",
        "unit": "U/mg",
        "placeholder": "180",
        "defaultValue": 180
      },
      {
        "key": "b",
        "label": "Scale",
        "unit": "x",
        "placeholder": "1",
        "defaultValue": 1
      },
      {
        "key": "c",
        "label": "Crude SA (U/mg)",
        "unit": "U/mg",
        "placeholder": "15",
        "defaultValue": 15
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Purification Fold calculator work?",
        "answer": "It evaluates Fold = SA_step / SA_crude using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "purification-fold-enzyme-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "turnover-number-kcat"
    ]
  },
  {
    "slug": "percent-enzyme-yield",
    "name": "Enzyme Activity Percent Yield Calculator",
    "shortName": "Enzyme % Yield",
    "category": "biochemistry-enzymes",
    "formulaKind": "enzyme-specific-activity",
    "formulaDisplay": "Yield = (U_step / U_crude) x 100",
    "summary": "Enzyme Activity Percent Yield Calculator - Yield = (U_step / U_crude) x 100 with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "a",
        "label": "Step Units",
        "unit": "U",
        "placeholder": "140",
        "defaultValue": 140
      },
      {
        "key": "b",
        "label": "Percent",
        "unit": "%",
        "placeholder": "100",
        "defaultValue": 100
      },
      {
        "key": "c",
        "label": "Crude Units",
        "unit": "U",
        "placeholder": "200",
        "defaultValue": 200
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Enzyme % Yield calculator work?",
        "answer": "It evaluates Yield = (U_step / U_crude) x 100 using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "percent-enzyme-yield-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "turnover-number-kcat"
    ]
  },
  {
    "slug": "gibbs-bio-delta-g",
    "name": "Biochemical dG0 from Keq Estimator",
    "shortName": "Bio dG0",
    "category": "biochemistry-enzymes",
    "formulaKind": "enzyme-specific-activity",
    "formulaDisplay": "dG0 = -RT ln(Keq)",
    "summary": "Biochemical dG0 from Keq Estimator - dG0 = -RT ln(Keq) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "a",
        "label": "Temp (K)",
        "unit": "K",
        "placeholder": "298.15",
        "defaultValue": 298.15
      },
      {
        "key": "b",
        "label": "-R x ln(K)",
        "unit": "J/mol/K",
        "placeholder": "-5.7",
        "defaultValue": -5.7
      },
      {
        "key": "c",
        "label": "1000",
        "unit": "J/kJ",
        "placeholder": "1000",
        "defaultValue": 1000
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Bio dG0 calculator work?",
        "answer": "It evaluates dG0 = -RT ln(Keq) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "gibbs-bio-delta-g-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "turnover-number-kcat"
    ]
  },
  {
    "slug": "ic50-to-ki-cheng-prusoff",
    "name": "Cheng-Prusoff Ki from IC50 Calculator",
    "shortName": "Cheng-Prusoff Ki",
    "category": "biochemistry-enzymes",
    "formulaKind": "michaelis-menten-rate",
    "formulaDisplay": "Ki = IC50 / (1 + [S]/Km)",
    "summary": "Cheng-Prusoff Ki from IC50 Calculator - Ki = IC50 / (1 + [S]/Km) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Lab Bench",
    "inputs": [
      {
        "key": "vmax",
        "label": "IC50",
        "unit": "uM",
        "placeholder": "12",
        "defaultValue": 12
      },
      {
        "key": "km",
        "label": "Km",
        "unit": "uM",
        "placeholder": "4",
        "defaultValue": 4
      },
      {
        "key": "substrate",
        "label": "[S]",
        "unit": "uM",
        "placeholder": "4",
        "defaultValue": 4
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Cheng-Prusoff Ki calculator work?",
        "answer": "It evaluates Ki = IC50 / (1 + [S]/Km) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Lab Bench tool?",
        "answer": "Designed for Lab Bench students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "ic50-to-ki-cheng-prusoff-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "turnover-number-kcat"
    ]
  },
  {
    "slug": "substrate-saturation-ratio",
    "name": "Substrate Saturation ([S]/Km) Ratio",
    "shortName": "Saturation [S]/Km",
    "category": "biochemistry-enzymes",
    "formulaKind": "michaelis-menten-rate",
    "formulaDisplay": "v/Vmax = [S] / (Km + [S])",
    "summary": "Substrate Saturation ([S]/Km) Ratio - v/Vmax = [S] / (Km + [S]) with unit validation, step-by-step breakdown, assumptions, and exam/lab notes.",
    "level": "Undergrad",
    "inputs": [
      {
        "key": "vmax",
        "label": "100",
        "unit": "%",
        "placeholder": "100",
        "defaultValue": 100
      },
      {
        "key": "km",
        "label": "Km",
        "unit": "mM",
        "placeholder": "5",
        "defaultValue": 5
      },
      {
        "key": "substrate",
        "label": "[S]",
        "unit": "mM",
        "placeholder": "15",
        "defaultValue": 15
      }
    ],
    "assumptions": [
      "Inputs are entered in the exact units displayed beside each field.",
      "Idealized biological model parameters apply unless noted otherwise."
    ],
    "edgeCases": [
      "Zero or negative denominators are rejected before computation.",
      "Extreme biological values trigger contextual warnings instead of silent clamping."
    ],
    "faqs": [
      {
        "question": "How does the Saturation [S]/Km calculator work?",
        "answer": "It evaluates v/Vmax = [S] / (Km + [S]) using validated inputs and shows step-by-step substitutions with units."
      },
      {
        "question": "Who should use this Undergrad tool?",
        "answer": "Designed for Undergrad students, educators, and bench workflows needing reproducible biology calculations."
      }
    ],
    "relatedArticleSlugs": [
      "substrate-saturation-ratio-guide"
    ],
    "relatedCalculatorSlugs": [
      "michaelis-menten-velocity",
      "q10-temperature-coefficient",
      "turnover-number-kcat"
    ]
  }
];

export const BIOLOGY_CALCULATOR_COUNT = BIOLOGY_CALCULATORS.length;

export function getBiologyCalculatorBySlug(slug: string): BiologyCalculatorSpec | undefined {
  return BIOLOGY_CALCULATORS.find((c) => c.slug === slug);
}

export function getBiologyCalculatorsByCategory(category: string): BiologyCalculatorSpec[] {
  return BIOLOGY_CALCULATORS.filter((c) => c.category === category);
}
