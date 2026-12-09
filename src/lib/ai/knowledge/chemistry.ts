import type { ScienceTopicKnowledge } from "./types";

export const chemistryKnowledge: ScienceTopicKnowledge[] = [
  {
    keywords: [
      "molarity",
      "molar concentration",
      "solution concentration",
    ],

    title: "Molarity",

    category: "Chemistry",

    definition:
      "The amount of solute in moles dissolved per liter of total solution volume.",

    explanation:
      "Molarity describes the concentration of a solution by measuring the number of moles of solute present in one liter of solution.",

    formula: "M = moles of solute / liters of solution",

    example:
      "A solution containing 2 moles of solute in 1 liter of solution has a molarity of 2 M.",

    units: [
      "mol/L",
      "M",
    ],

    variables: [
      {
        symbol: "M",
        name: "Molarity",
        unit: "mol/L",
        description: "Molar concentration of the solution.",
      },
      {
        symbol: "n",
        name: "Moles of solute",
        unit: "mol",
        description: "Amount of dissolved substance.",
      },
      {
        symbol: "V",
        name: "Solution volume",
        unit: "L",
        description: "Total volume of final solution in liters.",
      },
    ],

    applications: [
      "Preparing standard solutions in analytical and titration labs",
      "Converting between solution volume and moles in stoichiometry",
    ],

    commonMisconceptions: [
      "Molarity uses total solution volume in liters, not solvent volume alone.",
      "Milliliters must be converted to liters (divide by 1000) before computing M = n / V.",
    ],

    relatedConcepts: [
      "Dilution Formula",
      "Stoichiometry",
    ],

    source: {
      name: "ScienceCalcHub Chemistry Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },

  {
    keywords: [
      "dilution",
      "dilute solution",
      "concentration change",
    ],

    title: "Dilution Formula",

    category: "Chemistry",

    definition:
      "A conservation relation stating that adding solvent to lower concentration keeps the total moles of solute constant before and after dilution.",

    explanation:
      "Dilution reduces solution concentration by adding solvent while keeping the amount of solute constant.",

    formula: "C1V1 = C2V2",

    example:
      "A concentrated solution can be diluted by adding solvent until the required concentration is reached.",

    units: [
      "mol/L",
      "L",
    ],

    variables: [
      {
        symbol: "C1",
        name: "Initial concentration",
        unit: "mol/L",
        description: "Concentration of the stock solution before dilution.",
      },
      {
        symbol: "V1",
        name: "Initial volume",
        unit: "L",
        description: "Volume of stock solution taken.",
      },
      {
        symbol: "C2",
        name: "Final concentration",
        unit: "mol/L",
        description: "Concentration after adding solvent.",
      },
      {
        symbol: "V2",
        name: "Final volume",
        unit: "L",
        description: "Total volume after dilution.",
      },
    ],

    applications: [
      "Preparing lower-concentration working reagents from stock solutions",
      "Serial dilutions in biology and chemistry assays",
    ],

    commonMisconceptions: [
      "V2 is the total final volume after dilution, not just the volume of water added.",
      "Use matching concentration and volume units on both sides of C1V1 = C2V2.",
    ],

    relatedConcepts: [
      "Molarity",
      "Stoichiometry",
    ],

    source: {
      name: "ScienceCalcHub Chemistry Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },

  {
    keywords: [
      "ph",
      "acid",
      "base",
    ],

    title: "pH Scale",

    category: "Chemistry",

    definition:
      "A logarithmic measure of hydrogen ion activity in aqueous solutions, defined as the negative base-10 logarithm of hydronium/hydrogen ion concentration.",

    explanation:
      "The pH scale measures how acidic or basic a solution is. Lower values indicate acidity and higher values indicate basicity.",

    formula: "pH = -log[H+]",

    example:
      "A solution with pH 7 is neutral, while values below 7 are acidic.",

    units: [
      "pH",
    ],

    variables: [
      {
        symbol: "[H+]",
        name: "Hydrogen ion concentration",
        unit: "mol/L",
        description: "Molar concentration of H+ ions in solution.",
      },
    ],

    applications: [
      "Monitoring water quality, soil chemistry, and biological buffers",
      "Acid-base titration endpoint tracking",
    ],

    commonMisconceptions: [
      "Because pH is logarithmic, a 1-unit change in pH corresponds to a 10-fold change in [H+].",
      "pH 7 is neutral only at 25 °C where Kw = 1.0 × 10^-14.",
    ],

    relatedConcepts: [
      "Molarity",
      "Dilution Formula",
    ],

    source: {
      name: "ScienceCalcHub Chemistry Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },

  {
    keywords: [
      "stoichiometry",
      "chemical equation",
      "mole ratio",
    ],

    title: "Stoichiometry",

    category: "Chemistry",

    definition:
      "Quantitative calculation of reactants and products in chemical reactions using mole ratios derived from a balanced chemical equation.",

    explanation:
      "Stoichiometry calculates the quantitative relationships between reactants and products in chemical reactions.",

    formula: "Mole ratio from balanced chemical equation",

    example:
      "Balanced equations allow scientists to calculate required reactants and produced products.",

    units: [
      "mol",
      "grams",
    ],

    variables: [
      {
        symbol: "n",
        name: "Amount of substance",
        unit: "mol",
        description: "Moles of reactant or product linked via stoichiometric coefficients.",
      },
      {
        symbol: "m",
        name: "Mass",
        unit: "g",
        description: "Mass converted to/from moles using molar mass.",
      },
    ],

    applications: [
      "Determining limiting reactants and theoretical yield in synthesis",
      "Scaling chemical reactions safely from lab to pilot scale",
    ],

    commonMisconceptions: [
      "Mole ratios come from stoichiometric coefficients in a balanced equation, not mass ratios.",
      "Always convert given masses to moles before applying mole ratios.",
    ],

    relatedConcepts: [
      "Molarity",
      "Dilution Formula",
    ],

    source: {
      name: "ScienceCalcHub Chemistry Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },
];
