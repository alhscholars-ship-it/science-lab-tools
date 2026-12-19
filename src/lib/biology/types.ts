export type BiologyCategorySlug =
  | "genetics-evolution"
  | "molecular-biology-lab-prep"
  | "cell-biology-microscopy"
  | "human-physiology-health"
  | "ecology-population-dynamics"
  | "biochemistry-enzymes";

export type BiologyInputField = {
  key: string;
  label: string;
  unit: string;
  placeholder: string;
  defaultValue: number;
  min?: number;
  max?: number;
  step?: string;
  helpText?: string;
};

export type BiologyFormulaKind =
  | "hardy-weinberg-q"
  | "hardy-weinberg-genotypes"
  | "allele-frequency"
  | "chi-square-genetics"
  | "recombination-frequency"
  | "inbreeding-coefficient"
  | "dilution-c1v1"
  | "dna-concentration-a260"
  | "dna-mass-from-moles"
  | "pcr-annealing-tm"
  | "pcr-amplicon-copies"
  | "ligation-insert-ratio"
  | "serial-dilution-factor"
  | "cell-density-hemocytometer"
  | "doubling-time-growth"
  | "specific-growth-rate"
  | "microscopy-total-mag"
  | "field-of-view-diameter"
  | "surface-area-volume-cube"
  | "osmolarity-van-t-hoff"
  | "cardiac-output"
  | "stroke-volume"
  | "mean-arterial-pressure"
  | "bmi-reference"
  | "bmr-mifflin-reference"
  | "creatinine-clearance-cockcroft"
  | "population-growth-rate"
  | "logistic-growth-rate"
  | "carrying-capacity-harvest"
  | "shannon-diversity-index"
  | "simpson-diversity-index"
  | "lincoln-petersen-capture"
  | "michaelis-menten-rate"
  | "lineweaver-burk-vmax"
  | "turnover-number-kcat"
  | "enzyme-specific-activity"
  | "q10-temperature-coefficient"
  | "hill-equation-occupancy";

export type BiologyFaqItem = {
  question: string;
  answer: string;
};

export type BiologyCalculatorSpec = {
  slug: string;
  name: string;
  shortName: string;
  category: BiologyCategorySlug;
  formulaKind: BiologyFormulaKind;
  formulaDisplay: string;
  summary: string;
  level: "Matric/FSc" | "Undergrad" | "Lab Bench";
  educationalDisclaimer?: string;
  inputs: BiologyInputField[];
  assumptions: string[];
  edgeCases: string[];
  faqs: BiologyFaqItem[];
  relatedArticleSlugs: string[];
  relatedCalculatorSlugs: string[];
  studioPresetId?: string;
  experimentLabPresetId?: string;
};

export type BiologyCalculationStep = {
  label: string;
  equation: string;
  result: string;
};

export type BiologyCalculationOutput = {
  ok: boolean;
  primaryLabel: string;
  primaryValue: string;
  unit: string;
  secondaryMetrics: Array<{ label: string; value: string }>;
  steps: BiologyCalculationStep[];
  warnings: string[];
  error?: string;
};
