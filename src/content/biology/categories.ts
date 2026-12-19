import type { BiologyCategorySlug } from "@/lib/biology/types";

export type BiologyCategoryMeta = {
  slug: BiologyCategorySlug;
  title: string;
  shortTitle: string;
  description: string;
  disclaimer?: string;
};

export const BIOLOGY_CATEGORIES: BiologyCategoryMeta[] = [
  {
    slug: "genetics-evolution",
    title: "Genetics & Evolution",
    shortTitle: "Genetics",
    description: "Hardy-Weinberg equilibrium, allele frequencies, chi-square goodness-of-fit, linkage, and evolutionary population models.",
  },
  {
    slug: "molecular-biology-lab-prep",
    title: "Molecular Biology & Lab Prep",
    shortTitle: "Molecular & Lab",
    description: "DNA/RNA quantification (A260), PCR annealing temperature (Tm), serial dilutions, ligation ratios, and master-mix planning.",
  },
  {
    slug: "cell-biology-microscopy",
    title: "Cell Biology & Microscopy",
    shortTitle: "Cell & Microscopy",
    description: "Hemocytometer cell density, doubling time, growth rates, total magnification, field-of-view, and osmolarity calculations.",
  },
  {
    slug: "human-physiology-health",
    title: "Human Physiology & Health Reference",
    shortTitle: "Physiology",
    description: "Educational reference tools for cardiac output, MAP, stroke volume, BMI, BMR, and renal clearance equations.",
    disclaimer: "Educational reference only - not for medical diagnosis, treatment, or clinical decision-making.",
  },
  {
    slug: "ecology-population-dynamics",
    title: "Ecology & Population Dynamics",
    shortTitle: "Ecology",
    description: "Exponential and logistic population growth, carrying capacity, Shannon/Simpson diversity indices, and capture-recapture estimates.",
  },
  {
    slug: "biochemistry-enzymes",
    title: "Biochemistry & Enzymes",
    shortTitle: "Biochemistry",
    description: "Michaelis-Menten kinetics, turnover number (kcat), specific activity, Q10 temperature coefficient, and Hill occupancy.",
  },
];
