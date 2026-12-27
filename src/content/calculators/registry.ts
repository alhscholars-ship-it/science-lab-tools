export type CalculatorDefinition = {
  slug: string;
  name: string;
  shortDescription: string;
  category: "Laboratory" | "Chemistry" | "Physics";
  href: string;
  keywords: readonly string[];
  relatedCalculators?: readonly string[];
  relatedFormulas?: readonly string[];
  relatedGuides?: readonly string[];
};

export const calculators: readonly CalculatorDefinition[] = [
  {
    slug: "scientific-unit-converter",
    name: "Scientific Unit Converter",
    shortDescription:
      "Convert length, mass, temperature, volume, pressure, and energy units for science and laboratory work.",
    category: "Laboratory",
    href: "/calculators/scientific-unit-converter",
    keywords: [
      "scientific unit converter",
      "metric unit converter",
      "laboratory unit conversion",
      "physics unit converter",
      "chemistry unit converter",
      "scientific unit converter with steps",
      "scientific unit converter formula",
      "how to calculate scientific unit converter",
      "laboratory scientific unit converter",
    ],
  },
  {
    slug: "percent-error-calculator",
    name: "Percent Error Calculator",
    shortDescription:
      "Calculate percent error from experimental and accepted values with clear working steps.",
    category: "Laboratory",
    href: "/calculators/percent-error-calculator",
    keywords: [
      "percent error calculator",
      "experimental error calculator",
      "chemistry percent error",
      "percent error calculator with steps",
      "percent error formula",
      "how to calculate percent error",
      "laboratory percent error calculator",
      "experimental vs theoretical percent error",
      "how to calculate percent error in lab",
    ],
    relatedCalculators: [
      "percent-difference-calculator",
      "uncertainty-propagation-calculator",
      "measurement-uncertainty-calculator",
      "significant-figures-calculator",
    ],
  },
  {
    slug: "percent-difference-calculator",
    name: "Percent Difference Calculator",
    shortDescription:
      "Compare two experimental measurements without using an accepted reference value.",
    category: "Laboratory",
    href: "/calculators/percent-difference-calculator",
    keywords: [
      "percent difference calculator",
      "percent difference calculator with steps",
      "percent difference formula",
      "how to calculate percent difference",
      "laboratory percent difference calculator",
      "percent difference calculator between two numbers",
      "percentage difference formula calculator",
      "experimental percent difference lab",
    ],
    relatedCalculators: [
      "percent-error-calculator",
      "measurement-uncertainty-calculator",
      "uncertainty-propagation-calculator",
      "significant-figures-calculator",
    ],
  },
  {
    slug: "significant-figures-calculator",
    name: "Significant Figures Calculator",
    shortDescription:
      "Count significant figures and round measured values to a selected precision.",
    category: "Laboratory",
    href: "/calculators/significant-figures-calculator",
    keywords: [
      "significant figures calculator",
      "sig figs calculator",
      "round to significant figures",
      "significant digits calculator",
      "significant figures calculator with steps",
      "significant figures formula",
      "how to calculate significant figures",
      "laboratory significant figures calculator",
      "sig fig calculator with steps",
      "significant digits rounding calculator",
      "sig fig rules counter",
    ],
    relatedCalculators: [
      "percent-error-calculator",
      "percent-difference-calculator",
      "measurement-uncertainty-calculator",
      "scientific-notation-calculator",
    ],
  },
  {
    slug: "coefficient-variation-calculator",
    name: "Coefficient of Variation Calculator",
    shortDescription:
      "Calculate relative dataset variation using sample or population standard deviation.",
    category: "Laboratory",
    href: "/calculators/coefficient-variation-calculator",
    keywords: [
      "coefficient of variation calculator",
      "cv calculator statistics",
      "relative standard deviation calculator",
      "sample coefficient of variation",
      "coefficient variation calculator",
      "coefficient variation calculator with steps",
      "coefficient variation formula",
      "how to calculate coefficient variation",
      "laboratory coefficient variation calculator",
    ],
  },
  {
    slug: "mean-median-mode-calculator",
    name: "Mean, Median and Mode Calculator",
    shortDescription:
      "Calculate mean, median, mode, sum, range, minimum, maximum, and sorted values.",
    category: "Laboratory",
    href: "/calculators/mean-median-mode-calculator",
    keywords: [
      "mean median mode calculator",
      "average calculator",
      "median calculator",
      "mode calculator",
      "mean median mode calculator with steps",
      "mean median mode formula",
      "how to calculate mean median mode",
      "laboratory mean median mode calculator",
    ],
  },
  {
    slug: "standard-deviation-calculator",
    name: "Standard Deviation Calculator",
    shortDescription:
      "Calculate sample and population standard deviation, mean, range, and dataset size.",
    category: "Laboratory",
    href: "/calculators/standard-deviation-calculator",
    keywords: [
      "standard deviation calculator",
      "sample standard deviation calculator",
      "population standard deviation calculator",
      "mean and standard deviation calculator",
      "standard deviation calculator with steps",
      "standard deviation formula",
      "how to calculate standard deviation",
      "laboratory standard deviation calculator",
      "sample and population standard deviation calculator",
      "variance and sd calculator for lab data",
    ],
  },
  {
    slug: "uncertainty-propagation-calculator",
    name: "Uncertainty Propagation Calculator",
    shortDescription:
      "Propagate uncertainty through addition, subtraction, multiplication, and division.",
    category: "Laboratory",
    href: "/calculators/uncertainty-propagation-calculator",
    keywords: [
      "uncertainty propagation calculator",
      "propagation of error calculator",
      "combined uncertainty calculator",
      "absolute and relative uncertainty calculator",
      "uncertainty propagation calculator with steps",
      "uncertainty propagation formula",
      "how to calculate uncertainty propagation",
      "laboratory uncertainty propagation calculator",
      "error propagation calculator with steps",
      "propagation of uncertainty formula calculator",
    ],
    relatedCalculators: [
      "measurement-uncertainty-calculator",
      "percent-error-calculator",
      "percent-difference-calculator",
      "significant-figures-calculator",
    ],
  },
  {
    slug: "measurement-uncertainty-calculator",
    name: "Measurement Uncertainty Calculator",
    shortDescription:
      "Calculate relative uncertainty, percentage uncertainty, range, and plus-or-minus notation.",
    category: "Laboratory",
    href: "/calculators/measurement-uncertainty-calculator",
    keywords: [
      "measurement uncertainty calculator",
      "percentage uncertainty calculator",
      "relative uncertainty calculator",
      "absolute uncertainty calculator",
      "measurement uncertainty calculator with steps",
      "measurement uncertainty formula",
      "how to calculate measurement uncertainty",
      "laboratory measurement uncertainty calculator",
      "absolute and relative uncertainty calculator",
      "experimental measurement error calculator",
      "lab uncertainty calculator",
    ],
    relatedCalculators: [
      "percent-error-calculator",
      "percent-difference-calculator",
      "uncertainty-propagation-calculator",
      "significant-figures-calculator",
    ],
  },
  {
    slug: "rate-of-change-calculator",
    name: "Rate of Change Calculator",
    shortDescription:
      "Calculate absolute change, percentage change, interval, and average rate of change.",
    category: "Laboratory",
    href: "/calculators/rate-of-change-calculator",
    keywords: [
      "rate of change calculator",
      "average rate of change calculator",
      "change over time calculator",
      "percentage change calculator",
      "rate of change calculator with steps",
      "rate of change formula",
      "how to calculate rate of change",
      "laboratory rate of change calculator",
    ],
  },
  {
    slug: "linear-regression-calculator",
    name: "Linear Regression Calculator",
    shortDescription:
      "Calculate slope, intercept, best-fit equation, correlation coefficient, and R squared.",
    category: "Laboratory",
    href: "/calculators/linear-regression-calculator",
    keywords: [
      "linear regression calculator",
      "line of best fit calculator",
      "correlation coefficient calculator",
      "r squared calculator",
      "linear regression calculator with steps",
      "linear regression formula",
      "how to calculate linear regression",
      "laboratory linear regression calculator",
      "least squares linear regression calculator",
      "line of best fit slope intercept calculator",
      "r squared correlation coefficient calculator",
    ],
  },
  {
    slug: "ideal-gas-law-calculator",
    name: "Ideal Gas Law Calculator",
    shortDescription:
      "Calculate pressure, volume, moles, or temperature using PV = nRT with automatic unit conversions.",
    category: "Chemistry",
    href: "/calculators/ideal-gas-law-calculator",
    keywords: [
      "ideal gas law calculator",
      "pv nrt calculator",
      "gas law calculator",
      "ideal gas equation calculator",
      "pressure volume moles temperature calculator",
      "ideal gas law calculator with steps",
      "ideal gas law formula",
      "how to calculate ideal gas law",
      "chemistry ideal gas law calculator",
      "ideal gas law calculator pv nrt",
      "pv nrt solver with unit conversion",
      "gas pressure volume temperature calculator",
    ],
  },
  {
    slug: "molarity-calculator",
    name: "Molarity Calculator",
    shortDescription:
      "Calculate solution molarity from moles of solute and solution volume.",
    category: "Chemistry",
    href: "/calculators/molarity-calculator",
    keywords: [
      "molarity calculator",
      "moles and volume calculator",
      "molarity calculator with steps",
      "molarity formula",
      "how to calculate molarity",
      "chemistry molarity calculator",
      "molarity formula calculator",
      "grams to molarity calculator",
      "solution concentration calculator",
    ],
    relatedCalculators: [
      "normality-calculator",
      "molality-calculator",
      "dilution-calculator",
      "mass-moles-calculator",
    ],
  },
  {
    slug: "normality-calculator",
    name: "Normality Calculator",
    shortDescription:
      "Calculate normality, reactive equivalents, or solution volume with automatic liter and milliliter conversion.",
    category: "Chemistry",
    href: "/calculators/normality-calculator",
    keywords: [
      "normality calculator",
      "equivalents per liter calculator",
      "normal concentration calculator",
      "solution normality calculator",
      "equivalent concentration calculator",
      "normality calculator with steps",
      "normality formula",
      "how to calculate normality",
      "chemistry normality calculator",
    ],
    relatedCalculators: [
      "molarity-calculator",
      "molality-calculator",
      "dilution-calculator",
      "mass-moles-calculator",
    ],
  },
  {
    slug: "molality-calculator",
    name: "Molality Calculator",
    shortDescription:
      "Calculate molality, solute moles, or solvent mass with automatic gram and kilogram conversion.",
    category: "Chemistry",
    href: "/calculators/molality-calculator",
    keywords: [
      "molality calculator",
      "molal concentration calculator",
      "moles per kilogram calculator",
      "solute moles calculator",
      "solvent mass calculator",
      "molality calculator with steps",
      "molality formula",
      "how to calculate molality",
      "chemistry molality calculator",
    ],
    relatedCalculators: [
      "molarity-calculator",
      "mass-moles-calculator",
      "mole-fraction-calculator",
      "molecular-weight-calculator",
    ],
  },
  {
    slug: "mass-moles-calculator",
    name: "Mass to Moles Calculator",
    shortDescription:
      "Calculate mass, moles, or molar mass from two known chemistry values.",
    category: "Chemistry",
    href: "/calculators/mass-moles-calculator",
    keywords: [
      "mass to moles calculator",
      "grams to moles calculator",
      "moles to grams calculator",
      "molar mass calculator",
      "mass moles calculator",
      "mass moles calculator with steps",
      "mass moles formula",
      "how to calculate mass moles",
      "chemistry mass moles calculator",
    ],
    relatedCalculators: [
      "molarity-calculator",
      "molality-calculator",
      "molecular-weight-calculator",
      "mole-fraction-calculator",
    ],
  },
  {
    slug: "dilution-calculator",
    name: "Dilution Calculator",
    shortDescription:
      "Solve dilution problems using initial and final concentration and volume.",
    category: "Chemistry",
    href: "/calculators/dilution-calculator",
    keywords: [
      "dilution calculator chemistry",
      "dilution calculator",
      "dilution calculator with steps",
      "dilution formula",
      "how to calculate dilution",
      "chemistry dilution calculator",
      "dilution calculator m1v1 m2v2",
      "c1v1 c2v2 dilution calculator",
      "solution dilution calculator with steps",
      "stock solution dilution calculator",
    ],
    relatedCalculators: [
      "molarity-calculator",
      "normality-calculator",
      "mass-moles-calculator",
      "molecular-weight-calculator",
    ],
  },
  {
    slug: "molecular-weight-calculator",
    name: "Molecular Weight Calculator",
    shortDescription:
      "Calculate molecular weight and molar mass from chemical formulas with element-by-element mass breakdowns.",
    category: "Chemistry",
    href: "/calculators/molecular-weight-calculator",
    keywords: [
      "molecular weight calculator",
      "molar mass calculator",
      "chemical formula mass calculator",
      "molecular mass calculator",
      "formula weight calculator",
      "molecular weight calculator with steps",
      "molecular weight formula",
      "how to calculate molecular weight",
      "chemistry molecular weight calculator",
      "molecular formula weight calculator",
    ],
    relatedCalculators: [
      "mass-moles-calculator",
      "molality-calculator",
      "mole-fraction-calculator",
      "stoichiometry-calculator",
    ],
  },
  {
    slug: "ph-calculator",
    name: "pH Calculator",
    shortDescription:
      "Calculate pH, pOH, hydrogen-ion concentration, hydroxide-ion concentration, and acid-base classification.",
    category: "Chemistry",
    href: "/calculators/ph-calculator",
    keywords: [
      "ph calculator",
      "poh calculator",
      "hydrogen ion concentration calculator",
      "hydroxide ion concentration calculator",
      "acid base calculator",
      "ph calculator with steps",
      "ph formula",
      "how to calculate ph",
      "chemistry ph calculator",
      "ph calculator from concentration",
      "ph and poh calculator",
      "acid base ph calculator",
    ],
    relatedCalculators: [
      "molarity-calculator",
      "normality-calculator",
      "dilution-calculator",
      "stoichiometry-calculator",
    ],
  },
  {
    slug: "stoichiometry-calculator",
    name: "Stoichiometry Calculator",
    shortDescription:
      "Convert reactant and product quantities using balanced-equation coefficients and chemical ratios.",
    category: "Chemistry",
    href: "/calculators/stoichiometry-calculator",
    keywords: [
      "stoichiometry calculator",
      "balanced equation calculator",
      "reactant product ratio",
      "chemical mass conversion",
      "reaction quantity calculator",
      "stoichiometry calculator with steps",
      "stoichiometry formula",
      "how to calculate stoichiometry",
      "chemistry stoichiometry calculator",
      "mole to mole stoichiometry calculator",
      "chemical reaction stoichiometry solver",
      "limiting reagent and yield calculator",
    ],
    relatedCalculators: [
      "limiting-reactant-calculator",
      "mass-moles-calculator",
      "molecular-weight-calculator",
      "molarity-calculator",
    ],
  },
  {
    slug: "limiting-reactant-calculator",
    name: "Limiting Reactant Calculator",
    shortDescription:
      "Identify limiting and excess reactants and calculate theoretical product yield from balanced reaction inputs.",
    category: "Chemistry",
    href: "/calculators/limiting-reactant-calculator",
    keywords: [
      "limiting reactant calculator",
      "limiting reagent calculator",
      "excess reactant calculator",
      "theoretical yield calculator",
      "stoichiometry limiting reactant",
      "limiting reactant calculator with steps",
      "limiting reactant formula",
      "how to calculate limiting reactant",
      "chemistry limiting reactant calculator",
      "limiting reagent calculator with steps",
      "theoretical yield and limiting reactant",
    ],
    relatedCalculators: [
      "stoichiometry-calculator",
      "mass-moles-calculator",
      "molecular-weight-calculator",
      "percent-yield-calculator",
    ],
  },
  {
    slug: "percent-yield-calculator",
    name: "Percent Yield Calculator",
    shortDescription:
      "Calculate reaction efficiency from actual and theoretical product yields with clear working steps.",
    category: "Chemistry",
    href: "/calculators/percent-yield-calculator",
    keywords: [
      "percent yield calculator",
      "percentage yield calculator",
      "actual yield calculator",
      "theoretical yield percentage",
      "chemistry yield calculator",
      "percent yield calculator with steps",
      "percent yield formula",
      "how to calculate percent yield",
      "chemistry percent yield calculator",
      "actual vs theoretical yield calculator",
      "chemistry lab percent yield formula",
    ],
  },
  {
    slug: "mole-fraction-calculator",
    name: "Mole Fraction Calculator",
    shortDescription:
      "Calculate mole fraction, component moles, total moles, and mole percent for chemical mixtures.",
    category: "Chemistry",
    href: "/calculators/mole-fraction-calculator",
    keywords: [
      "mole fraction calculator",
      "mole percent calculator",
      "component moles calculator",
      "total moles calculator",
      "mixture composition calculator",
      "mole fraction calculator with steps",
      "mole fraction formula",
      "how to calculate mole fraction",
      "chemistry mole fraction calculator",
    ],
    relatedCalculators: [
      "molarity-calculator",
      "molality-calculator",
      "mass-moles-calculator",
      "molecular-weight-calculator",
    ],
  },
  {
    slug: "pulley-calculator",
    name: "Pulley Calculator",
    shortDescription:
      "Calculate load force, ideal mechanical advantage, effort force, and rope distance for an ideal pulley system.",
    category: "Physics",
    href: "/calculators/pulley-calculator",
    keywords: [
      "pulley calculator",
      "pulley mechanical advantage calculator",
      "pulley force calculator",
      "ideal pulley calculator",
      "rope distance calculator",
      "pulley calculator with steps",
      "pulley formula",
      "how to calculate pulley",
      "physics pulley calculator",
    ],
  },
  {
    slug: "inclined-plane-calculator",
    name: "Inclined Plane Calculator",
    shortDescription:
      "Calculate parallel force, normal force, friction force, net force, and acceleration on an inclined plane.",
    category: "Physics",
    href: "/calculators/inclined-plane-calculator",
    keywords: [
      "inclined plane calculator",
      "incline force calculator",
      "inclined plane acceleration calculator",
      "inclined plane friction calculator",
      "force on an incline calculator",
      "inclined plane calculator with steps",
      "inclined plane formula",
      "how to calculate inclined plane",
      "physics inclined plane calculator",
    ],
  },
  {
    slug: "friction-calculator",
    name: "Friction Calculator",
    shortDescription:
      "Calculate static or kinetic friction force, coefficient of friction, or normal force using F = μN.",
    category: "Physics",
    href: "/calculators/friction-calculator",
    keywords: [
      "friction calculator",
      "coefficient of friction calculator",
      "kinetic friction calculator",
      "static friction calculator",
      "friction force calculator",
      "friction calculator with steps",
      "friction formula",
      "how to calculate friction",
      "physics friction calculator",
    ],
  },
  {
    slug: "normal-force-calculator",
    name: "Normal Force Calculator",
    shortDescription:
      "Calculate normal force, mass, or gravity on horizontal and inclined surfaces with optional external forces.",
    category: "Physics",
    href: "/calculators/normal-force-calculator",
    keywords: [
      "normal force calculator",
      "inclined plane normal force calculator",
      "normal force formula calculator",
      "N equals mg calculator",
      "surface force calculator",
      "normal force calculator with steps",
      "normal force formula",
      "how to calculate normal force",
      "physics normal force calculator",
    ],
    relatedCalculators: [
      "force-calculator",
      "normal-force-calculator",
      "inclined-plane-calculator",
      "acceleration-calculator",
    ],
  },
  {
    slug: "weight-calculator",
    name: "Weight Calculator",
    shortDescription:
      "Calculate weight, mass, or gravitational acceleration using W = m × g.",
    category: "Physics",
    href: "/calculators/weight-calculator",
    keywords: [
      "weight calculator",
      "mass to weight calculator",
      "weight force calculator",
      "W equals mg calculator",
      "gravity weight calculator",
      "weight calculator with steps",
      "weight formula",
      "how to calculate weight",
      "physics weight calculator",
    ],
    relatedCalculators: [
      "force-calculator",
      "acceleration-due-to-gravity-calculator",
      "normal-force-calculator",
      "friction-calculator",
    ],
  },
  {
    slug: "force-calculator",
    name: "Force Calculator",
    shortDescription:
      "Calculate force, mass, or acceleration using Newton's second law.",
    category: "Physics",
    href: "/calculators/force-calculator",
    keywords: [
      "force calculator",
      "newtons second law calculator",
      "force mass acceleration calculator",
      "f equals ma calculator",
      "force calculator with steps",
      "force formula",
      "how to calculate force",
      "physics force calculator",
      "newtons second law f ma calculator",
      "net force mass acceleration calculator",
      "physics force formula calculator",
    ],
    relatedCalculators: [
      "acceleration-calculator",
      "weight-calculator",
      "momentum-calculator",
      "kinetic-energy-calculator",
    ],

    relatedFormulas: [
      "newtons-second-law",
    ],

    relatedGuides: [
      "/guides/force-explained",
      "/guides/newtons-laws-of-motion-explained",
      "/guides/acceleration-explained",
      "/guides/physics-fundamentals",
    ],
  },
  {
    slug: "power-calculator",
    name: "Power Calculator",
    shortDescription:
      "Calculate power, work, or time using the mechanical power formula.",
    category: "Physics",
    href: "/calculators/power-calculator",
    keywords: [
      "power calculator",
      "physics power calculator",
      "work time power calculator",
      "power formula calculator",
      "power calculator with steps",
      "power formula",
      "how to calculate power",
    ],
    relatedCalculators: [
      "work-calculator",
      "kinetic-energy-calculator",
      "force-calculator",
      "torque-calculator",
    ],
  },
  {
    slug: "ohms-law-calculator",
    name: "Ohm's Law Calculator",
    shortDescription:
      "Calculate voltage, current, resistance, or electrical power using Ohm's law.",
    category: "Physics",
    href: "/calculators/ohms-law-calculator",
    keywords: [
      "ohms law calculator",
      "ohm law calculator",
      "voltage current resistance calculator",
      "electrical power calculator",
      "v equals i r calculator",
      "ohms law calculator with steps",
      "ohms law formula",
      "how to calculate ohms law",
      "physics ohms law calculator",
      "ohms law calculator voltage current resistance power",
      "v ir electrical circuit calculator",
      "watts amps volts ohms calculator",
    ],
  },
  {
    slug: "voltage-divider-calculator",
    name: "Voltage Divider Calculator",
    shortDescription:
      "Calculate output voltage, input voltage, or resistor values for an ideal two-resistor voltage divider.",
    category: "Physics",
    href: "/calculators/voltage-divider-calculator",
    keywords: [
      "voltage divider calculator",
      "potential divider calculator",
      "resistor divider calculator",
      "output voltage calculator",
      "voltage divider formula calculator",
      "voltage divider calculator with steps",
      "voltage divider formula",
      "how to calculate voltage divider",
      "physics voltage divider calculator",
    ],
  },
  {
    slug: "current-divider-calculator",
    name: "Current Divider Calculator",
    shortDescription:
      "Calculate branch current, total current, or either resistance in an ideal two-resistor parallel circuit.",
    category: "Physics",
    href: "/calculators/current-divider-calculator",
    keywords: [
      "current divider calculator",
      "current division calculator",
      "parallel current calculator",
      "branch current calculator",
      "current divider formula calculator",
      "resistor current divider calculator",
      "current divider calculator with steps",
      "current divider formula",
      "how to calculate current divider",
      "physics current divider calculator",
    ],
  },
  {
    slug: "wheatstone-bridge-calculator",
    name: "Wheatstone Bridge Calculator",
    shortDescription:
      "Calculate unknown resistance, bridge output voltage, or test whether a four-resistor Wheatstone bridge is balanced.",
    category: "Physics",
    href: "/calculators/wheatstone-bridge-calculator",
    keywords: [
      "wheatstone bridge calculator",
      "wheatstone bridge resistance calculator",
      "bridge circuit calculator",
      "unknown resistance calculator",
      "wheatstone bridge output voltage calculator",
      "balanced bridge calculator",
      "wheatstone bridge calculator with steps",
      "wheatstone bridge formula",
      "how to calculate wheatstone bridge",
      "physics wheatstone bridge calculator",
    ],
  },
  {
    slug: "kirchhoffs-law-calculator",
    name: "Kirchhoff's Law Calculator",
    shortDescription:
      "Calculate an unknown branch current with KCL or an unknown loop voltage with KVL using signed circuit values.",
    category: "Physics",
    href: "/calculators/kirchhoffs-law-calculator",
    keywords: [
      "kirchhoffs law calculator",
      "kirchhoff law calculator",
      "KCL calculator",
      "KVL calculator",
      "kirchhoffs current law calculator",
      "kirchhoffs voltage law calculator",
      "circuit loop calculator",
      "junction current calculator",
      "kirchhoffs law calculator with steps",
      "kirchhoffs law formula",
      "how to calculate kirchhoffs law",
      "physics kirchhoffs law calculator",
    ],
  },
  {
    slug: "series-parallel-resistance-calculator",
    name: "Series and Parallel Resistance Calculator",
    shortDescription:
      "Calculate equivalent resistance for two or more resistors connected in series or parallel.",
    category: "Physics",
    href: "/calculators/series-parallel-resistance-calculator",
    keywords: [
      "series parallel resistance calculator",
      "equivalent resistance calculator",
      "resistors in series calculator",
      "resistors in parallel calculator",
      "parallel resistor calculator",
      "series resistor calculator",
      "total resistance calculator",
      "series parallel resistance calculator with steps",
      "series parallel resistance formula",
      "how to calculate series parallel resistance",
      "physics series parallel resistance calculator",
    ],
  },
  {
    slug: "voltage-drop-calculator",
    name: "Voltage Drop Calculator",
    shortDescription:
      "Calculate conductor voltage drop, current, cable length, cross-sectional area, or electrical resistivity.",
    category: "Physics",
    href: "/calculators/voltage-drop-calculator",
    keywords: [
      "voltage drop calculator",
      "wire voltage drop calculator",
      "cable voltage drop calculator",
      "conductor voltage loss calculator",
      "electrical voltage drop formula",
      "copper wire voltage drop calculator",
      "voltage drop calculator with steps",
      "voltage drop formula",
      "how to calculate voltage drop",
      "physics voltage drop calculator",
    ],
  },
  {
    slug: "coulombs-law-calculator",
    name: "Coulomb's Law Calculator",
    shortDescription:
      "Calculate electrostatic force, charge, or separation distance using Coulomb's law.",
    category: "Physics",
    href: "/calculators/coulombs-law-calculator",
    keywords: [
      "coulombs law calculator",
      "coulomb law calculator",
      "electrostatic force calculator",
      "electric charge force calculator",
      "electric force calculator",
      "coulombs law calculator with steps",
      "coulombs law formula",
      "how to calculate coulombs law",
      "physics coulombs law calculator",
      "coulombs law electrostatic force calculator",
      "electric force between two charges calculator",
    ],
  },
  {
    slug: "electric-field-calculator",
    name: "Electric Field Calculator",
    shortDescription:
      "Calculate electric field strength, force, charge, or distance using electrostatic field formulas.",
    category: "Physics",
    href: "/calculators/electric-field-calculator",
    keywords: [
      "electric field calculator",
      "electric field strength calculator",
      "electric force calculator",
      "point charge electric field calculator",
      "newtons per coulomb calculator",
      "electric field calculator with steps",
      "electric field formula",
      "how to calculate electric field",
      "physics electric field calculator",
    ],
  },
  {
    slug: "electric-potential-calculator",
    name: "Electric Potential Calculator",
    shortDescription:
      "Calculate electric potential, source charge, or distance using the point-charge potential formula.",
    category: "Physics",
    href: "/calculators/electric-potential-calculator",
    keywords: [
      "electric potential calculator",
      "voltage due to point charge calculator",
      "electric potential formula calculator",
      "point charge potential calculator",
      "v equals kq over r calculator",
      "electric potential calculator with steps",
      "electric potential formula",
      "how to calculate electric potential",
      "physics electric potential calculator",
    ],
  },
  {
    slug: "magnetic-field-calculator",
    name: "Magnetic Field Calculator",
    shortDescription:
      "Calculate magnetic field strength, force, charge, velocity, angle, current, or distance.",
    category: "Physics",
    href: "/calculators/magnetic-field-calculator",
    keywords: [
      "magnetic field calculator",
      "magnetic field strength calculator",
      "magnetic force calculator",
      "magnetic field around wire calculator",
      "tesla calculator",
      "magnetic field calculator with steps",
      "magnetic field formula",
      "how to calculate magnetic field",
      "physics magnetic field calculator",
    ],
  },
  {
    slug: "capacitance-calculator",
    name: "Capacitance Calculator",
    shortDescription:
      "Calculate capacitance, stored charge, or voltage using the capacitor relationship C = Q/V.",
    category: "Physics",
    href: "/calculators/capacitance-calculator",
    keywords: [
      "capacitance calculator",
      "capacitor calculator",
      "capacitance formula calculator",
      "farad calculator",
      "charge voltage capacitance calculator",
      "capacitance calculator with steps",
      "capacitance formula",
      "how to calculate capacitance",
      "physics capacitance calculator",
    ],
  },
  {
    slug: "capacitor-energy-calculator",
    name: "Capacitor Energy Calculator",
    shortDescription:
      "Calculate stored capacitor energy, capacitance, charge, or voltage using equivalent energy formulas.",
    category: "Physics",
    href: "/calculators/capacitor-energy-calculator",
    keywords: [
      "capacitor energy calculator",
      "energy stored in capacitor calculator",
      "capacitive energy calculator",
      "capacitor joules calculator",
      "one half cv squared calculator",
      "capacitor energy calculator with steps",
      "capacitor energy formula",
      "how to calculate capacitor energy",
      "physics capacitor energy calculator",
    ],
  },
  {
    slug: "rc-time-constant-calculator",
    name: "RC Time Constant Calculator",
    shortDescription:
      "Calculate RC time constant, resistance, capacitance, charging voltage, discharging voltage, or elapsed time.",
    category: "Physics",
    href: "/calculators/rc-time-constant-calculator",
    keywords: [
      "rc time constant calculator",
      "time constant calculator",
      "capacitor charging time calculator",
      "capacitor discharging calculator",
      "tau equals rc calculator",
      "rc time constant calculator with steps",
      "rc time constant formula",
      "how to calculate rc time constant",
      "physics rc time constant calculator",
    ],
  },
  {
    slug: "inductance-calculator",
    name: "Inductance Calculator",
    shortDescription:
      "Calculate inductance, coil turns, magnetic flux, current, solenoid area, or coil length.",
    category: "Physics",
    href: "/calculators/inductance-calculator",
    keywords: [
      "inductance calculator",
      "coil inductance calculator",
      "solenoid inductance calculator",
      "henry calculator",
      "flux linkage calculator",
      "inductance calculator with steps",
      "inductance formula",
      "how to calculate inductance",
      "physics inductance calculator",
    ],
  },
  {
    slug: "inductor-energy-calculator",
    name: "Inductor Energy Calculator",
    shortDescription:
      "Calculate stored inductor energy, inductance, or electric current using E = 1/2 LI².",
    category: "Physics",
    href: "/calculators/inductor-energy-calculator",
    keywords: [
      "inductor energy calculator",
      "energy stored in inductor calculator",
      "inductive energy calculator",
      "magnetic energy calculator",
      "one half li squared calculator",
      "inductor energy calculator with steps",
      "inductor energy formula",
      "how to calculate inductor energy",
      "physics inductor energy calculator",
    ],
  },
  {
    slug: "rl-time-constant-calculator",
    name: "RL Time Constant Calculator",
    shortDescription:
      "Calculate RL time constant, inductance, resistance, current rise, current decay, or elapsed time.",
    category: "Physics",
    href: "/calculators/rl-time-constant-calculator",
    keywords: [
      "rl time constant calculator",
      "inductor time constant calculator",
      "resistor inductor circuit calculator",
      "inductor current rise calculator",
      "tau equals l over r calculator",
      "rl time constant calculator with steps",
      "rl time constant formula",
      "how to calculate rl time constant",
      "physics rl time constant calculator",
    ],
  },
  {
    slug: "inductive-reactance-calculator",
    name: "Inductive Reactance Calculator",
    shortDescription:
      "Calculate inductive reactance, AC frequency, or inductance using Xₗ = 2πfL.",
    category: "Physics",
    href: "/calculators/inductive-reactance-calculator",
    keywords: [
      "inductive reactance calculator",
      "inductor reactance calculator",
      "ac inductor calculator",
      "xl equals 2 pi f l calculator",
      "inductor impedance calculator",
      "inductive reactance calculator with steps",
      "inductive reactance formula",
      "how to calculate inductive reactance",
      "physics inductive reactance calculator",
    ],
  },
  {
    slug: "capacitive-reactance-calculator",
    name: "Capacitive Reactance Calculator",
    shortDescription:
      "Calculate capacitive reactance, AC frequency, or capacitance using Xc = 1/(2πfC).",
    category: "Physics",
    href: "/calculators/capacitive-reactance-calculator",
    keywords: [
      "capacitive reactance calculator",
      "capacitor reactance calculator",
      "ac capacitor calculator",
      "xc equals 1 over 2 pi f c calculator",
      "capacitor impedance calculator",
      "capacitive reactance calculator with steps",
      "capacitive reactance formula",
      "how to calculate capacitive reactance",
      "physics capacitive reactance calculator",
    ],
  },
  {
    slug: "resonant-frequency-calculator",
    name: "Resonant Frequency Calculator",
    shortDescription:
      "Calculate resonant frequency, inductance, or capacitance for ideal LC and RLC circuits.",
    category: "Physics",
    href: "/calculators/resonant-frequency-calculator",
    keywords: [
      "resonant frequency calculator",
      "lc resonance calculator",
      "rlc resonance calculator",
      "tank circuit calculator",
      "resonance frequency formula",
      "resonant frequency calculator with steps",
      "resonant frequency formula",
      "how to calculate resonant frequency",
      "physics resonant frequency calculator",
    ],
  },

  {
    slug: "rlc-bandwidth-calculator",
    name: "RLC Bandwidth Calculator",
    shortDescription:
      "Calculate RLC circuit bandwidth, resonant frequency, quality factor, and estimated half-power frequencies.",
    category: "Physics",
    href: "/calculators/rlc-bandwidth-calculator",
    keywords: [
      "rlc bandwidth calculator",
      "resonance bandwidth calculator",
      "quality factor bandwidth calculator",
      "half power frequency calculator",
      "bandpass circuit bandwidth calculator",
      "rlc bandwidth calculator with steps",
      "rlc bandwidth formula",
      "how to calculate rlc bandwidth",
      "physics rlc bandwidth calculator",
    ],
  },

  {
    slug: "rlc-quality-factor-calculator",
    name: "RLC Quality Factor Calculator",
    shortDescription:
      "Calculate quality factor, resistance, inductance, capacitance, damping ratio, or bandwidth for a series RLC circuit.",
    category: "Physics",
    href: "/calculators/rlc-quality-factor-calculator",
    keywords: [
      "rlc quality factor calculator",
      "q factor calculator",
      "series rlc circuit calculator",
      "resonance bandwidth calculator",
      "circuit damping calculator",
      "rlc quality factor calculator with steps",
      "rlc quality factor formula",
      "how to calculate rlc quality factor",
      "physics rlc quality factor calculator",
    ],
  },

  {
    slug: "ac-impedance-calculator",
    name: "AC Impedance Calculator",
    shortDescription:
      "Calculate impedance, resistance, inductive reactance, or capacitive reactance for a series RLC circuit.",
    category: "Physics",
    href: "/calculators/ac-impedance-calculator",
    keywords: [
      "ac impedance calculator",
      "series rlc impedance calculator",
      "electrical impedance calculator",
      "rlc circuit calculator",
      "z equals square root r squared calculator",
      "ac impedance calculator with steps",
      "ac impedance formula",
      "how to calculate ac impedance",
      "physics ac impedance calculator",
    ],
  },
  {
    slug: "rlc-phase-angle-calculator",
    name: "RLC Phase Angle Calculator",
    shortDescription:
      "Calculate phase angle, resistance, inductive reactance, or capacitive reactance for a series RLC circuit.",
    category: "Physics",
    href: "/calculators/rlc-phase-angle-calculator",
    keywords: [
      "rlc phase angle calculator",
      "series rlc phase calculator",
      "voltage current phase angle calculator",
      "current lead lag calculator",
      "rlc circuit power factor calculator",
      "rlc phase angle calculator with steps",
      "rlc phase angle formula",
      "how to calculate rlc phase angle",
      "physics rlc phase angle calculator",
    ],
  },
  {
    slug: "wave-speed-calculator",
    name: "Wave Speed Calculator",
    shortDescription:
      "Calculate wave speed, frequency, or wavelength using the wave equation.",
    category: "Physics",
    href: "/calculators/wave-speed-calculator",
    keywords: [
      "wave speed calculator",
      "wave equation calculator",
      "frequency wavelength calculator",
      "calculate wavelength",
      "v equals f lambda calculator",
      "wave speed calculator with steps",
      "wave speed formula",
      "how to calculate wave speed",
      "physics wave speed calculator",
      "wave speed frequency wavelength calculator",
      "v f lambda physics calculator",
    ],
  },
  {
    slug: "work-calculator",
    name: "Work Calculator",
    shortDescription:
      "Calculate work, force, or distance using the mechanical work formula.",
    category: "Physics",
    href: "/calculators/work-calculator",
    keywords: [
      "work calculator",
      "physics work calculator",
      "force distance work calculator",
      "work formula calculator",
      "work calculator with steps",
      "work formula",
      "how to calculate work",
    ],
    relatedCalculators: [
      "force-calculator",
      "power-calculator",
      "kinetic-energy-calculator",
      "torque-calculator",
    ],
  },
  {
    slug: "tangential-acceleration-calculator",
    name: "Tangential Acceleration Calculator",
    shortDescription:
      "Calculate tangential acceleration, radius, or angular acceleration using aₜ = rα.",
    category: "Physics",
    href: "/calculators/tangential-acceleration-calculator",
    keywords: [
      "tangential acceleration calculator",
      "radius angular acceleration calculator",
      "linear acceleration circular motion calculator",
      "a t equals r alpha calculator",
      "tangential acceleration calculator with steps",
      "tangential acceleration formula",
      "how to calculate tangential acceleration",
      "physics tangential acceleration calculator",
    ],
  },
  {
    slug: "tangential-velocity-calculator",
    name: "Tangential Velocity Calculator",
    shortDescription:
      "Calculate tangential velocity, radius, or angular velocity using v = rω.",
    category: "Physics",
    href: "/calculators/tangential-velocity-calculator",
    keywords: [
      "tangential velocity calculator",
      "radius angular velocity calculator",
      "linear velocity circular motion calculator",
      "v equals r omega calculator",
      "tangential velocity calculator with steps",
      "tangential velocity formula",
      "how to calculate tangential velocity",
      "physics tangential velocity calculator",
    ],
  },
  {
    slug: "rpm-calculator",
    name: "RPM Calculator",
    shortDescription:
      "Convert RPM, rotational frequency, and angular velocity using RPM = 60f.",
    category: "Physics",
    href: "/calculators/rpm-calculator",
    keywords: [
      "rpm calculator",
      "rpm to hertz calculator",
      "hertz to rpm calculator",
      "rpm to angular velocity calculator",
      "rpm calculator with steps",
      "rpm formula",
      "how to calculate rpm",
      "physics rpm calculator",
    ],
  },
  {
    slug: "revolutions-calculator",
    name: "Revolutions Calculator",
    shortDescription:
      "Calculate revolutions, rotational frequency, time, or angular displacement using N = ft and N = θ / 2π.",
    category: "Physics",
    href: "/calculators/revolutions-calculator",
    keywords: [
      "revolutions calculator",
      "number of revolutions",
      "revolutions from frequency and time",
      "angular displacement to revolutions",
      "revolutions calculator with steps",
      "revolutions formula",
      "how to calculate revolutions",
      "physics revolutions calculator",
    ],
  },
  {
    slug: "rotational-frequency-calculator",
    name: "Rotational Frequency Calculator",
    shortDescription:
      "Calculate rotational frequency, angular velocity, or rotation period using f = ω / 2π.",
    category: "Physics",
    href: "/calculators/rotational-frequency-calculator",
    keywords: [
      "rotational frequency calculator",
      "angular velocity to frequency calculator",
      "rotation period calculator",
      "revolutions per second calculator",
      "rotational frequency calculator with steps",
      "rotational frequency formula",
      "how to calculate rotational frequency",
      "physics rotational frequency calculator",
    ],
  },
  {
    slug: "rotational-work-calculator",
    name: "Rotational Work Calculator",
    shortDescription:
      "Calculate rotational work, torque, or angular displacement using W = τθ.",
    category: "Physics",
    href: "/calculators/rotational-work-calculator",
    keywords: [
      "rotational work calculator",
      "torque angular displacement calculator",
      "work equals torque times angle",
      "rotational energy calculator",
      "rotational work calculator with steps",
      "rotational work formula",
      "how to calculate rotational work",
      "physics rotational work calculator",
    ],
  },
  {
    slug: "rotational-dynamics-calculator",
    name: "Rotational Dynamics Calculator",
    shortDescription:
      "Calculate torque, moment of inertia, or angular acceleration using τ = Iα.",
    category: "Physics",
    href: "/calculators/rotational-dynamics-calculator",
    keywords: [
      "rotational dynamics calculator",
      "torque moment of inertia calculator",
      "torque angular acceleration calculator",
      "tau equals I alpha calculator",
      "rotational dynamics calculator with steps",
      "rotational dynamics formula",
      "how to calculate rotational dynamics",
      "physics rotational dynamics calculator",
    ],
  },
  {
    slug: "angular-impulse-calculator",
    name: "Angular Impulse Calculator",
    shortDescription:
      "Calculate angular impulse, torque, or time using J = τt = ΔL.",
    category: "Physics",
    href: "/calculators/angular-impulse-calculator",
    keywords: [
      "angular impulse calculator",
      "torque time calculator",
      "change in angular momentum calculator",
      "rotational impulse calculator",
      "angular impulse calculator with steps",
      "angular impulse formula",
      "how to calculate angular impulse",
      "physics angular impulse calculator",
    ],
  },
  {
    slug: "angular-momentum-calculator",
    name: "Angular Momentum Calculator",
    shortDescription:
      "Calculate angular momentum, moment of inertia, or angular velocity using L = Iω.",
    category: "Physics",
    href: "/calculators/angular-momentum-calculator",
    keywords: [
      "angular momentum calculator",
      "moment of inertia angular velocity calculator",
      "L equals I omega calculator",
      "rotational momentum calculator",
      "angular momentum calculator with steps",
      "angular momentum formula",
      "how to calculate angular momentum",
      "physics angular momentum calculator",
    ],
  },
  {
    slug: "rotational-power-calculator",
    name: "Rotational Power Calculator",
    shortDescription:
      "Calculate rotational power, torque, or angular velocity using P = τω.",
    category: "Physics",
    href: "/calculators/rotational-power-calculator",
    keywords: [
      "rotational power calculator",
      "torque angular velocity calculator",
      "power equals torque times angular velocity",
      "rotational mechanics calculator",
      "rotational power calculator with steps",
      "rotational power formula",
      "how to calculate rotational power",
      "physics rotational power calculator",
    ],
  },
  {
    slug: "moment-of-inertia-calculator",
    name: "Moment of Inertia Calculator",
    shortDescription:
      "Calculate moment of inertia for point masses, disks, hoops, spheres, shells, and rods.",
    category: "Physics",
    href: "/calculators/moment-of-inertia-calculator",
    keywords: [
      "moment of inertia calculator",
      "rotational inertia calculator",
      "disk sphere rod inertia calculator",
      "moment of inertia formulas",
      "moment of inertia calculator with steps",
      "moment of inertia formula",
      "how to calculate moment of inertia",
      "physics moment of inertia calculator",
    ],
  },
  {
    slug: "rotational-kinetic-energy-calculator",
    name: "Rotational Kinetic Energy Calculator",
    shortDescription:
      "Calculate rotational kinetic energy, moment of inertia, or angular velocity using KErot = ½Iω².",
    category: "Physics",
    href: "/calculators/rotational-kinetic-energy-calculator",
    keywords: [
      "rotational kinetic energy calculator",
      "moment of inertia calculator",
      "angular velocity energy calculator",
      "one half i omega squared",
      "rotational kinetic energy calculator with steps",
      "rotational kinetic energy formula",
      "how to calculate rotational kinetic energy",
      "physics rotational kinetic energy calculator",
    ],
  },
  {
    slug: "angular-acceleration-calculator",
    name: "Angular Acceleration Calculator",
    shortDescription:
      "Calculate angular acceleration, angular velocity change, or time using α = Δω ÷ t.",
    category: "Physics",
    href: "/calculators/angular-acceleration-calculator",
    keywords: [
      "angular acceleration calculator",
      "angular velocity change calculator",
      "rotational acceleration calculator",
      "alpha equals delta omega over time",
      "angular acceleration calculator with steps",
      "angular acceleration formula",
      "how to calculate angular acceleration",
      "physics angular acceleration calculator",
    ],
  },

  {
    slug: "angular-displacement-calculator",
    name: "Angular Displacement Calculator",
    shortDescription:
      "Calculate angular displacement, angular velocity, or time using θ = ω × t.",
    category: "Physics",
    href: "/calculators/angular-displacement-calculator",
    keywords: [
      "angular displacement calculator",
      "angular displacement formula",
      "theta omega time calculator",
      "rotational motion calculator",
      "angular displacement calculator with steps",
      "how to calculate angular displacement",
      "physics angular displacement calculator",
    ],
  },
  {
    slug: "angular-velocity-calculator",
    name: "Angular Velocity Calculator",
    shortDescription:
      "Calculate angular velocity, angular displacement, or time using ω = θ ÷ t.",
    category: "Physics",
    href: "/calculators/angular-velocity-calculator",
    keywords: [
      "angular velocity calculator",
      "angular displacement calculator",
      "rotational motion calculator",
      "omega equals theta over time",
      "angular velocity calculator with steps",
      "angular velocity formula",
      "how to calculate angular velocity",
      "physics angular velocity calculator",
    ],
  },
  {
    slug: "centripetal-acceleration-calculator",
    name: "Centripetal Acceleration Calculator",
    shortDescription:
      "Calculate centripetal acceleration, velocity, or radius using ac = v² ÷ r.",
    category: "Physics",
    href: "/calculators/centripetal-acceleration-calculator",
    keywords: [
      "centripetal acceleration calculator",
      "circular acceleration calculator",
      "velocity radius acceleration calculator",
      "ac equals v squared over r",
      "centripetal acceleration calculator with steps",
      "centripetal acceleration formula",
      "how to calculate centripetal acceleration",
      "physics centripetal acceleration calculator",
    ],
  },
  {
    slug: "circular-velocity-calculator",
    name: "Circular Velocity Calculator",
    shortDescription:
      "Calculate circular velocity, radius, or period using v = 2πr ÷ T.",
    category: "Physics",
    href: "/calculators/circular-velocity-calculator",
    keywords: [
      "circular velocity calculator",
      "tangential velocity calculator",
      "radius period velocity calculator",
      "v equals 2 pi r over t",
      "circular velocity calculator with steps",
      "circular velocity formula",
      "how to calculate circular velocity",
      "physics circular velocity calculator",
    ],
  },
  {
    slug: "centripetal-force-calculator",
    name: "Centripetal Force Calculator",
    shortDescription:
      "Calculate centripetal force, mass, velocity, or radius using Fc = mv² ÷ r.",
    category: "Physics",
    href: "/calculators/centripetal-force-calculator",
    keywords: [
      "centripetal force calculator",
      "circular motion calculator",
      "mass velocity radius calculator",
      "fc equals mv squared over r",
      "centripetal force calculator with steps",
      "centripetal force formula",
      "how to calculate centripetal force",
      "physics centripetal force calculator",
      "centripetal force calculator mv2 r",
      "circular motion force solver",
    ],
  },
  {
    slug: "torque-calculator",
    name: "Torque Calculator",
    shortDescription:
      "Calculate torque, force, or lever-arm distance using τ = Fr.",
    category: "Physics",
    href: "/calculators/torque-calculator",
    keywords: [
      "torque calculator",
      "force lever arm calculator",
      "newton meter calculator",
      "rotational force calculator",
      "torque calculator with steps",
      "torque formula",
      "how to calculate torque",
      "physics torque calculator",
      "torque calculator force distance angle",
      "rotational torque formula solver",
    ],
    relatedCalculators: [
      "force-calculator",
      "work-calculator",
      "rotational-work-calculator",
      "moment-of-inertia-calculator",
    ],
  },
  {
    slug: "impulse-calculator",
    name: "Impulse Calculator",
    shortDescription:
      "Calculate impulse, force, or time interval using J = FΔt.",
    category: "Physics",
    href: "/calculators/impulse-calculator",
    keywords: [
      "impulse calculator",
      "force time impulse calculator",
      "impulse momentum calculator",
      "newton second calculator",
      "impulse calculator with steps",
      "impulse formula",
      "how to calculate impulse",
      "physics impulse calculator",
    ],
  },


  {
    slug: "acceleration-due-to-gravity-calculator",
    name: "Acceleration Due to Gravity Calculator",
    shortDescription:
      "Calculate gravitational acceleration from the mass and radius of a planet or celestial body using g = GM / r².",
    category: "Physics",
    href: "/calculators/acceleration-due-to-gravity-calculator",
    keywords: [
      "acceleration due to gravity calculator",
      "gravitational acceleration calculator",
      "gravity calculator",
      "surface gravity calculator",
      "acceleration due to gravity calculator with steps",
      "acceleration due to gravity formula",
      "how to calculate acceleration due to gravity",
      "physics acceleration due to gravity calculator",
    ],
  },
  {
    slug: "free-fall-calculator",
    name: "Free Fall Calculator",
    shortDescription:
      "Calculate free fall distance, final velocity, or fall time using gravity equations.",
    category: "Physics",
    href: "/calculators/free-fall-calculator",
    keywords: [
      "free fall calculator",
      "fall time calculator",
      "free fall velocity calculator",
      "gravity calculator",
      "free fall calculator with steps",
      "free fall formula",
      "how to calculate free fall",
      "physics free fall calculator",
    ],
    relatedCalculators: [
      "acceleration-due-to-gravity-calculator",
      "acceleration-calculator",
      "kinematic-equations-calculator",
      "projectile-motion-calculator",
    ],
  },
  {
    slug: "projectile-motion-calculator",
    name: "Projectile Motion Calculator",
    shortDescription:
      "Calculate projectile range, maximum height, and flight time using velocity, angle, and gravity.",
    category: "Physics",
    href: "/calculators/projectile-motion-calculator",
    keywords: [
      "projectile motion calculator",
      "projectile range calculator",
      "maximum height calculator",
      "flight time calculator",
      "projectile motion calculator with steps",
      "projectile motion formula",
      "how to calculate projectile motion",
      "physics projectile motion calculator",
      "trajectory range max height time of flight calculator",
      "2d kinematics projectile solver",
    ],
    relatedCalculators: [
      "free-fall-calculator",
      "kinematic-equations-calculator",
      "acceleration-calculator",
      "distance-calculator",
    ],
  },
  {
    slug: "pressure-calculator",
    name: "Pressure Calculator",
    shortDescription:
      "Calculate pressure, force, or area using P = F ÷ A.",
    category: "Physics",
    href: "/calculators/pressure-calculator",
    keywords: [
      "pressure calculator",
      "force area pressure calculator",
      "p equals f over a calculator",
      "pascal calculator",
      "pressure calculator with steps",
      "pressure formula",
      "how to calculate pressure",
      "physics pressure calculator",
    ],
  },
  {
    slug: "hookes-law-calculator",
    name: "Hooke’s Law Calculator",
    shortDescription:
      "Calculate force, spring constant, or extension using Hooke’s law F = kx.",
    category: "Physics",
    href: "/calculators/hookes-law-calculator",
    keywords: [
      "hookes law calculator",
      "hooke law calculator",
      "spring force calculator",
      "force spring constant extension calculator",
      "hookes law calculator with steps",
      "hookes law formula",
      "how to calculate hookes law",
      "physics hookes law calculator",
    ],
  },
  {
    slug: "elastic-potential-energy-calculator",
    name: "Elastic Potential Energy Calculator",
    shortDescription:
      "Calculate elastic potential energy, spring constant, or extension using E = ½kx².",
    category: "Physics",
    href: "/calculators/elastic-potential-energy-calculator",
    keywords: [
      "elastic potential energy calculator",
      "spring energy calculator",
      "spring constant calculator",
      "extension calculator",
      "elastic potential energy calculator with steps",
      "elastic potential energy formula",
      "how to calculate elastic potential energy",
      "physics elastic potential energy calculator",
    ],
  },
  {
    slug: "gravitational-potential-energy-calculator",
    name: "Gravitational Potential Energy Calculator",
    shortDescription:
      "Calculate gravitational potential energy, mass, gravity, or height using PE = mgh.",
    category: "Physics",
    href: "/calculators/gravitational-potential-energy-calculator",
    keywords: [
      "gravitational potential energy calculator",
      "potential energy calculator",
      "PE mgh calculator",
      "mass gravity height calculator",
      "gravitational potential energy calculator with steps",
      "gravitational potential energy formula",
      "how to calculate gravitational potential energy",
      "physics gravitational potential energy calculator",
      "potential energy calculator pe mgh",
      "gravitational potential energy solver",
    ],
  },
  {
    slug: "kinetic-energy-calculator",
    name: "Kinetic Energy Calculator",
    shortDescription:
      "Calculate kinetic energy, mass, or speed using the classical motion-energy formula.",
    category: "Physics",
    href: "/calculators/kinetic-energy-calculator",
    keywords: [
      "kinetic energy calculator",
      "ke calculator",
      "mass speed energy calculator",
      "kinetic energy formula calculator",
      "kinetic energy calculator with steps",
      "kinetic energy formula",
      "how to calculate kinetic energy",
      "physics kinetic energy calculator",
      "kinetic energy calculator ke 1 2 mv2",
      "translational kinetic energy solver",
    ],
    relatedCalculators: [
      "momentum-calculator",
      "work-calculator",
      "force-calculator",
      "elastic-potential-energy-calculator",
    ],
  },
  {
    slug: "momentum-calculator",
    name: "Momentum Calculator",
    shortDescription:
      "Calculate momentum, mass, or velocity using the linear momentum formula.",
    category: "Physics",
    href: "/calculators/momentum-calculator",
    keywords: [
      "momentum calculator",
      "linear momentum calculator",
      "mass velocity momentum calculator",
      "p equals mv calculator",
      "momentum calculator with steps",
      "momentum formula",
      "how to calculate momentum",
      "physics momentum calculator",
    ],
    relatedCalculators: [
      "force-calculator",
      "kinetic-energy-calculator",
      "impulse-calculator",
      "work-calculator",
    ],

    relatedFormulas: [
      "momentum",
    ],

    relatedGuides: [
      "/guides/momentum-explained",
      "/guides/kinetic-energy-explained",
      "/guides/force-explained",
      "/guides/physics-fundamentals",
    ],
  },
  {
    slug: "distance-calculator",
    name: "Distance Calculator",
    shortDescription:
      "Calculate distance, speed, or time using the motion formula d = v × t.",
    category: "Physics",
    href: "/calculators/distance-calculator",
    keywords: [
      "distance calculator",
      "speed distance time calculator",
      "distance formula calculator",
      "calculate distance from speed and time",
      "distance calculator with steps",
      "distance formula",
      "how to calculate distance",
      "physics distance calculator",
    ],
  },
  {
    slug: "displacement-calculator",
    name: "Displacement Calculator",
    shortDescription:
      "Calculate displacement, initial position, or final position using Δx = x₂ − x₁.",
    category: "Physics",
    href: "/calculators/displacement-calculator",
    keywords: [
      "displacement calculator",
      "initial final position calculator",
      "change in position calculator",
      "displacement formula calculator",
      "displacement calculator with steps",
      "displacement formula",
      "how to calculate displacement",
      "physics displacement calculator",
    ],
  },
  {
    slug: "average-speed-calculator",
    name: "Average Speed Calculator",
    shortDescription:
      "Calculate average speed, total distance, or elapsed time using s̄ = d ÷ t.",
    category: "Physics",
    href: "/calculators/average-speed-calculator",
    keywords: [
      "average speed calculator",
      "distance time calculator",
      "speed distance time calculator",
      "average speed formula calculator",
      "average speed calculator with steps",
      "average speed formula",
      "how to calculate average speed",
      "physics average speed calculator",
    ],
  },
  {
    slug: "average-velocity-calculator",
    name: "Average Velocity Calculator",
    shortDescription:
      "Calculate average velocity, displacement, or elapsed time using v̄ = Δx ÷ Δt.",
    category: "Physics",
    href: "/calculators/average-velocity-calculator",
    keywords: [
      "average velocity calculator",
      "displacement time calculator",
      "velocity displacement time calculator",
      "average velocity formula calculator",
      "average velocity calculator with steps",
      "average velocity formula",
      "how to calculate average velocity",
      "physics average velocity calculator",
    ],
  },
  {
    slug: "kinematic-equations-calculator",
    name: "Kinematic Equations Calculator",
    shortDescription:
      "Solve initial velocity, final velocity, acceleration, time, or displacement using four SUVAT equations.",
    category: "Physics",
    href: "/calculators/kinematic-equations-calculator",
    keywords: [
      "kinematic equations calculator",
      "SUVAT calculator",
      "motion equations calculator",
      "constant acceleration calculator",
      "final velocity calculator",
      "kinematics calculator",
      "kinematic equations calculator with steps",
      "kinematic equations formula",
      "how to calculate kinematic equations",
      "physics kinematic equations calculator",
      "suvat calculator with steps",
      "kinematics solver physics",
      "constant acceleration equations calculator",
    ],
  },
  {
    slug: "acceleration-calculator",
    name: "Acceleration Calculator",
    shortDescription:
      "Calculate acceleration, initial velocity, final velocity, or time from three known values.",
    category: "Physics",
    href: "/calculators/acceleration-calculator",
    keywords: [
      "acceleration calculator",
      "initial velocity calculator",
      "final velocity calculator",
      "velocity and time calculator",
      "acceleration calculator with steps",
      "acceleration formula",
      "how to calculate acceleration",
      "physics acceleration calculator",
    ],
    relatedCalculators: [
      "force-calculator",
      "free-fall-calculator",
      "kinematic-equations-calculator",
      "projectile-motion-calculator",
    ],
  },
  {
    slug: "density-calculator",
    name: "Density Calculator",
    shortDescription:
      "Calculate density, mass, or volume using laboratory measurements.",
    category: "Physics",
    href: "/calculators/density-calculator",
    keywords: [
      "density calculator for students",
      "density calculator",
      "density calculator with steps",
      "density formula",
      "how to calculate density",
      "physics density calculator",
      "density mass volume calculator",
      "how to find density formula calculator",
      "specific gravity and density calculator",
    ],
  },
  {
    slug: "specific-heat-calculator",
    name: "Specific Heat Calculator",
    shortDescription:
      "Calculate heat energy, mass, temperature change, or specific heat capacity.",
    category: "Physics",
    href: "/calculators/specific-heat-calculator",
    keywords: [
      "specific heat calculator",
      "specific heat calculator with steps",
      "specific heat formula",
      "how to calculate specific heat",
      "physics specific heat calculator",
      "specific heat capacity calculator q mcat",
      "heat energy transfer calculator",
      "calorimetry q mc delta t calculator",
    ],
  },  {
    slug: "scientific-calculator",
    name: "Scientific Calculator",
    shortDescription:
      "Free online scientific calculator with DEG/RAD, trig, log, powers, factorials, memory, and SCI notation.",
    category: "Physics",
    href: "/calculators/scientific-calculator",
    keywords: [
      "scientific calculator",
      "calculator scientific online",
      "fx-570 calculator",
      "classwiz calculator",
      "deg rad calculator",
      "scientific notation calculator",
    ],
  },

  {
    slug: "scientific-notation-calculator",
    name: "Scientific Notation Calculator",
    shortDescription:
      "Convert decimals and calculate with normalized scientific notation using selectable significant figures.",
    category: "Laboratory",
    href: "/calculators/scientific-notation-calculator",
    keywords: [
      "scientific notation calculator",
      "decimal to scientific notation",
      "scientific notation converter",
      "standard form calculator",
      "scientific notation operations",
      "scientific notation calculator with steps",
      "scientific notation formula",
      "how to calculate scientific notation",
      "laboratory scientific notation calculator",
    ],
  },

  {
    slug: "carnot-efficiency-calculator",
    name: "Carnot Efficiency Calculator",
    shortDescription: "Calculate maximum theoretical Carnot engine efficiency from hot and cold reservoir temperatures.",
    category: "Physics",
    href: "/calculators/carnot-efficiency-calculator",
    keywords: ["carnot efficiency calculator","carnot cycle efficiency","heat engine efficiency formula"],
    relatedCalculators: ["specific-heat-calculator","power-calculator","scientific-unit-converter"],
    relatedFormulas: ["carnot-efficiency","first-law-of-thermodynamics","entropy-change"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "thermal-expansion-calculator",
    name: "Thermal Expansion Calculator",
    shortDescription: "Calculate linear, area, or volumetric thermal expansion for solids and liquids across temperature changes.",
    category: "Physics",
    href: "/calculators/thermal-expansion-calculator",
    keywords: ["thermal expansion calculator","linear expansion formula","volumetric thermal expansion"],
    relatedCalculators: ["specific-heat-calculator","density-calculator","scientific-unit-converter"],
    relatedFormulas: ["linear-thermal-expansion","volumetric-thermal-expansion","heat-conduction-fourier"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "heat-conduction-calculator",
    name: "Heat Conduction Calculator",
    shortDescription: "Calculate steady-state conductive heat transfer rate using thermal conductivity, area, thickness, and temperature gradient.",
    category: "Physics",
    href: "/calculators/heat-conduction-calculator",
    keywords: ["heat conduction calculator","fourier law heat transfer","thermal conductivity calculator"],
    relatedCalculators: ["thermal-expansion-calculator","specific-heat-calculator","power-calculator"],
    relatedFormulas: ["heat-conduction-fourier","stefan-boltzmann-law","specific-heat"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "blackbody-radiation-calculator",
    name: "Blackbody Radiation Calculator",
    shortDescription: "Calculate radiated power, Wien peak wavelength, or surface temperature for an ideal blackbody radiator.",
    category: "Physics",
    href: "/calculators/blackbody-radiation-calculator",
    keywords: ["blackbody radiation calculator","stefan boltzmann calculator","wiens displacement law calculator"],
    relatedCalculators: ["heat-conduction-calculator","power-calculator","scientific-unit-converter"],
    relatedFormulas: ["stefan-boltzmann-law","wiens-displacement-law","photon-energy"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "buoyancy-archimedes-calculator",
    name: "Buoyancy & Archimedes Calculator",
    shortDescription: "Calculate buoyant force, displaced fluid volume, or apparent weight using Archimedes principle.",
    category: "Physics",
    href: "/calculators/buoyancy-archimedes-calculator",
    keywords: ["buoyancy calculator","archimedes principle calculator","apparent weight in fluid"],
    relatedCalculators: ["density-calculator","pressure-calculator","weight-calculator"],
    relatedFormulas: ["archimedes-buoyant-force","hydrostatic-pressure","density"],
    relatedGuides: ["/guides/force-explained","/guides/physics-fundamentals"],
  },
  {
    slug: "bernoulli-flow-calculator",
    name: "Bernoulli Flow & Torricelli Calculator",
    shortDescription: "Analyze fluid velocity, pressure, elevation head, and Torricelli efflux speed in steady inviscid flow.",
    category: "Physics",
    href: "/calculators/bernoulli-flow-calculator",
    keywords: ["bernoulli equation calculator","torricelli efflux velocity","fluid dynamics calculator"],
    relatedCalculators: ["pressure-calculator","density-calculator","velocity-calculator"],
    relatedFormulas: ["bernoullis-equation","continuity-equation-fluid","torricelli-efflux-speed"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "reynolds-number-calculator",
    name: "Reynolds Number Calculator",
    shortDescription: "Determine laminar, transitional, or turbulent flow regime from fluid density, speed, diameter, and viscosity.",
    category: "Physics",
    href: "/calculators/reynolds-number-calculator",
    keywords: ["reynolds number calculator","laminar vs turbulent flow","pipe flow calculator"],
    relatedCalculators: ["bernoulli-flow-calculator","density-calculator","scientific-unit-converter"],
    relatedFormulas: ["reynolds-number","poiseuille-flow-rate","continuity-equation-fluid"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "poiseuille-flow-calculator",
    name: "Poiseuille Flow Calculator",
    shortDescription: "Calculate volumetric flow rate or pressure drop for laminar viscous flow through a cylindrical pipe.",
    category: "Physics",
    href: "/calculators/poiseuille-flow-calculator",
    keywords: ["poiseuille flow calculator","laminar pipe flow rate","viscous flow resistance"],
    relatedCalculators: ["reynolds-number-calculator","pressure-calculator","scientific-unit-converter"],
    relatedFormulas: ["poiseuille-flow-rate","reynolds-number","pressure"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "snells-law-calculator",
    name: "Snell's Law & Refraction Calculator",
    shortDescription: "Calculate refracted angle, incident angle, refractive index, or critical angle at a boundary.",
    category: "Physics",
    href: "/calculators/snells-law-calculator",
    keywords: ["snells law calculator","refraction angle calculator","critical angle calculator"],
    relatedCalculators: ["thin-lens-calculator","wave-speed-calculator","scientific-unit-converter"],
    relatedFormulas: ["snells-law-refraction","critical-angle-optics","brewsters-angle"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "thin-lens-calculator",
    name: "Thin Lens & Magnification Calculator",
    shortDescription: "Solve focal length, object distance, image distance, and linear magnification for converging or diverging lenses.",
    category: "Physics",
    href: "/calculators/thin-lens-calculator",
    keywords: ["thin lens calculator","lens formula calculator","lens magnification calculator"],
    relatedCalculators: ["snells-law-calculator","scientific-unit-converter","significant-figures-calculator"],
    relatedFormulas: ["thin-lens-equation","lens-magnification","lens-power-diopters"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "double-slit-interference-calculator",
    name: "Double-Slit Interference Calculator",
    shortDescription: "Calculate fringe spacing, bright/dark fringe positions, slit separation, or wavelength in Young's experiment.",
    category: "Physics",
    href: "/calculators/double-slit-interference-calculator",
    keywords: ["double slit interference calculator","youngs double slit fringe spacing","wave optics calculator"],
    relatedCalculators: ["diffraction-grating-calculator","wave-speed-calculator","snells-law-calculator"],
    relatedFormulas: ["double-slit-fringe-spacing","double-slit-maxima","diffraction-grating-equation"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "diffraction-grating-calculator",
    name: "Diffraction Grating Calculator",
    shortDescription: "Calculate diffraction angle, grating line spacing, spectral order, or wavelength for optical gratings.",
    category: "Physics",
    href: "/calculators/diffraction-grating-calculator",
    keywords: ["diffraction grating calculator","grating equation calculator","spectral order angle"],
    relatedCalculators: ["double-slit-interference-calculator","wave-speed-calculator","snells-law-calculator"],
    relatedFormulas: ["diffraction-grating-equation","braggs-law-diffraction","double-slit-fringe-spacing"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "braggs-law-calculator",
    name: "Bragg's Law Calculator",
    shortDescription: "Calculate crystal lattice plane spacing, Bragg angle, diffraction order, or X-ray wavelength.",
    category: "Physics",
    href: "/calculators/braggs-law-calculator",
    keywords: ["braggs law calculator","x ray diffraction spacing","crystal lattice calculator"],
    relatedCalculators: ["diffraction-grating-calculator","wave-speed-calculator","scientific-notation-calculator"],
    relatedFormulas: ["braggs-law-diffraction","diffraction-grating-equation","de-broglie-wavelength"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "doppler-shift-calculator",
    name: "Doppler Effect Calculator",
    shortDescription: "Calculate observed frequency or wavelength shift for moving sound sources, observers, or wave mediums.",
    category: "Physics",
    href: "/calculators/doppler-shift-calculator",
    keywords: ["doppler effect calculator","doppler shift frequency","sound doppler calculator"],
    relatedCalculators: ["wave-speed-calculator","velocity-calculator","acceleration-calculator"],
    relatedFormulas: ["doppler-effect-wave","wave-speed","decibel-sound-level"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "decibel-level-calculator",
    name: "Decibel & Sound Intensity Calculator",
    shortDescription: "Convert sound or signal power/intensity ratios to decibels (dB) and back to linear ratios.",
    category: "Physics",
    href: "/calculators/decibel-level-calculator",
    keywords: ["decibel calculator","sound intensity level db","power ratio to db"],
    relatedCalculators: ["wave-speed-calculator","doppler-shift-calculator","scientific-notation-calculator"],
    relatedFormulas: ["decibel-sound-level","sound-intensity-inverse-square","wave-speed"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "simple-pendulum-calculator",
    name: "Simple Pendulum Calculator",
    shortDescription: "Calculate period, frequency, length, or local gravitational acceleration for a simple pendulum.",
    category: "Physics",
    href: "/calculators/simple-pendulum-calculator",
    keywords: ["simple pendulum calculator","pendulum period formula","gravity from pendulum"],
    relatedCalculators: ["acceleration-due-to-gravity-calculator","angular-frequency-calculator","wave-speed-calculator"],
    relatedFormulas: ["simple-pendulum-period","mass-spring-shm-period","angular-frequency"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "mass-spring-shm-calculator",
    name: "Mass-Spring SHM Calculator",
    shortDescription: "Calculate oscillation period, angular frequency, maximum speed, or spring constant in simple harmonic motion.",
    category: "Physics",
    href: "/calculators/mass-spring-shm-calculator",
    keywords: ["mass spring shm calculator","simple harmonic motion frequency","spring oscillation period"],
    relatedCalculators: ["hookes-law-calculator","elastic-potential-energy-calculator","simple-pendulum-calculator"],
    relatedFormulas: ["mass-spring-shm-period","simple-pendulum-period","hookes-law"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "orbital-mechanics-calculator",
    name: "Orbital Velocity & Period Calculator",
    shortDescription: "Calculate circular orbital speed, orbital period, or orbital radius around a central mass.",
    category: "Physics",
    href: "/calculators/orbital-mechanics-calculator",
    keywords: ["orbital velocity calculator","orbital period calculator","kepler orbital speed"],
    relatedCalculators: ["acceleration-due-to-gravity-calculator","circular-velocity-calculator","centripetal-force-calculator"],
    relatedFormulas: ["circular-orbital-velocity","keplers-third-law-period","escape-velocity"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "escape-velocity-calculator",
    name: "Escape Velocity Calculator",
    shortDescription: "Calculate escape speed from a planet, moon, or star using gravitational parameter or mass and radius.",
    category: "Physics",
    href: "/calculators/escape-velocity-calculator",
    keywords: ["escape velocity calculator","escape speed formula","gravitational escape velocity"],
    relatedCalculators: ["orbital-mechanics-calculator","acceleration-due-to-gravity-calculator","kinetic-energy-calculator"],
    relatedFormulas: ["escape-velocity","circular-orbital-velocity","gravitational-potential-energy"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "universal-gravitation-calculator",
    name: "Universal Gravitation Calculator",
    shortDescription: "Calculate gravitational attraction force between two masses separated by distance r.",
    category: "Physics",
    href: "/calculators/universal-gravitation-calculator",
    keywords: ["universal gravitation calculator","newton law of gravitation","gravitational force calculator"],
    relatedCalculators: ["weight-calculator","acceleration-due-to-gravity-calculator","coulombs-law-calculator"],
    relatedFormulas: ["newtons-law-of-gravitation","acceleration-due-to-gravity","gravitational-potential-energy"],
    relatedGuides: ["/guides/force-explained","/guides/physics-fundamentals"],
  },
  {
    slug: "faradays-law-calculator",
    name: "Faraday's Law & Induced EMF Calculator",
    shortDescription: "Calculate magnetic flux, rate of flux change, or induced electromotive force across a coil.",
    category: "Physics",
    href: "/calculators/faradays-law-calculator",
    keywords: ["faradays law calculator","induced emf calculator","magnetic flux calculator"],
    relatedCalculators: ["inductance-calculator","magnetic-field-calculator","rl-time-constant-calculator"],
    relatedFormulas: ["faradays-law-emf","magnetic-flux","self-induced-emf"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "lorentz-force-calculator",
    name: "Lorentz Force Calculator",
    shortDescription: "Calculate magnetic or electromagnetic Lorentz force on a moving charge in electric and magnetic fields.",
    category: "Physics",
    href: "/calculators/lorentz-force-calculator",
    keywords: ["lorentz force calculator","magnetic force on moving charge","electromagnetic force calculator"],
    relatedCalculators: ["magnetic-field-calculator","electric-field-calculator","centripetal-force-calculator"],
    relatedFormulas: ["lorentz-magnetic-force","magnetic-field-force","electric-field"],
    relatedGuides: ["/guides/force-explained","/guides/physics-fundamentals"],
  },
  {
    slug: "biot-savart-calculator",
    name: "Biot-Savart Magnetic Field Calculator",
    shortDescription: "Calculate magnetic field from a long straight current-carrying wire or circular current loop.",
    category: "Physics",
    href: "/calculators/biot-savart-calculator",
    keywords: ["biot savart calculator","magnetic field of wire","magnetic field of circular loop"],
    relatedCalculators: ["magnetic-field-calculator","inductance-calculator","faradays-law-calculator"],
    relatedFormulas: ["straight-wire-magnetic-field","circular-coil-magnetic-field","solenoid-magnetic-field"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "parallel-plate-capacitor-calculator",
    name: "Parallel Plate Capacitor Calculator",
    shortDescription: "Calculate plate capacitance, stored charge, or dielectric effect from plate area, separation, and permittivity.",
    category: "Physics",
    href: "/calculators/parallel-plate-capacitor-calculator",
    keywords: ["parallel plate capacitor calculator","plate capacitance formula","dielectric capacitor calculator"],
    relatedCalculators: ["capacitance-calculator","capacitor-energy-calculator","rc-time-constant-calculator"],
    relatedFormulas: ["parallel-plate-capacitance","capacitance","capacitor-energy"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "de-broglie-wavelength-calculator",
    name: "De Broglie Wavelength Calculator",
    shortDescription: "Calculate matter wavelength from particle mass and velocity or momentum.",
    category: "Physics",
    href: "/calculators/de-broglie-wavelength-calculator",
    keywords: ["de broglie wavelength calculator","matter wave wavelength","momentum wavelength formula"],
    relatedCalculators: ["momentum-calculator","kinetic-energy-calculator","scientific-notation-calculator"],
    relatedFormulas: ["de-broglie-wavelength","photon-energy","compton-wavelength-shift"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "photon-energy-calculator",
    name: "Photon Energy & Wavelength Calculator",
    shortDescription: "Calculate photon energy in Joules or electron-volts (eV) from frequency or wavelength.",
    category: "Physics",
    href: "/calculators/photon-energy-calculator",
    keywords: ["photon energy calculator","planck einstein relation","wavelength to photon energy"],
    relatedCalculators: ["de-broglie-wavelength-calculator","blackbody-radiation-calculator","wave-speed-calculator"],
    relatedFormulas: ["photon-energy","photoelectric-kinetic-energy","de-broglie-wavelength"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "photoelectric-effect-calculator",
    name: "Photoelectric Effect Calculator",
    shortDescription: "Calculate maximum photoelectron kinetic energy, stopping potential, or threshold frequency.",
    category: "Physics",
    href: "/calculators/photoelectric-effect-calculator",
    keywords: ["photoelectric effect calculator","stopping potential calculator","work function photon energy"],
    relatedCalculators: ["photon-energy-calculator","electric-potential-calculator","kinetic-energy-calculator"],
    relatedFormulas: ["photoelectric-kinetic-energy","photon-energy","bohr-energy-level"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "compton-scattering-calculator",
    name: "Compton Scattering Calculator",
    shortDescription: "Calculate scattered photon wavelength shift and scattered energy at a given scattering angle.",
    category: "Physics",
    href: "/calculators/compton-scattering-calculator",
    keywords: ["compton scattering calculator","compton wavelength shift","photon scattering formula"],
    relatedCalculators: ["photon-energy-calculator","de-broglie-wavelength-calculator","braggs-law-calculator"],
    relatedFormulas: ["compton-wavelength-shift","photon-energy","de-broglie-wavelength"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "bohr-rydberg-calculator",
    name: "Bohr & Rydberg Transition Calculator",
    shortDescription: "Calculate emitted/absorbed photon wavelength, frequency, or energy for hydrogen-like atomic transitions.",
    category: "Physics",
    href: "/calculators/bohr-rydberg-calculator",
    keywords: ["bohr model calculator","rydberg formula calculator","hydrogen spectral line wavelength"],
    relatedCalculators: ["photon-energy-calculator","photoelectric-effect-calculator","scientific-notation-calculator"],
    relatedFormulas: ["bohr-energy-level","rydberg-transition-wavelength","photon-energy"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "radioactive-decay-calculator",
    name: "Radioactive Decay & Half-Life Calculator",
    shortDescription: "Calculate remaining nuclei/activity, initial amount, elapsed time, or half-life in exponential decay.",
    category: "Physics",
    href: "/calculators/radioactive-decay-calculator",
    keywords: ["radioactive decay calculator","half life calculator","decay constant calculator"],
    relatedCalculators: ["scientific-notation-calculator","significant-figures-calculator","scientific-unit-converter"],
    relatedFormulas: ["radioactive-decay-law","half-life-decay-constant","mean-lifetime-decay"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "special-relativity-calculator",
    name: "Special Relativity Calculator",
    shortDescription: "Calculate Lorentz factor gamma, time dilation, or relativistic length contraction from velocity ratio v/c.",
    category: "Physics",
    href: "/calculators/special-relativity-calculator",
    keywords: ["special relativity calculator","time dilation calculator","length contraction lorentz factor"],
    relatedCalculators: ["velocity-calculator","kinetic-energy-calculator","scientific-notation-calculator"],
    relatedFormulas: ["lorentz-factor-gamma","relativistic-time-dilation","relativistic-length-contraction"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "hydrostatic-pressure-calculator",
    name: "Hydrostatic Pressure Calculator",
    shortDescription: "Calculate fluid gauge or absolute pressure at depth using fluid density, gravity, and depth.",
    category: "Physics",
    href: "/calculators/hydrostatic-pressure-calculator",
    keywords: ["hydrostatic pressure calculator","fluid pressure at depth","gauge pressure formula"],
    relatedCalculators: ["pressure-calculator","buoyancy-archimedes-calculator","density-calculator"],
    relatedFormulas: ["hydrostatic-pressure","pressure","archimedes-buoyant-force"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "resistivity-resistance-calculator",
    name: "Wire Resistivity & Resistance Calculator",
    shortDescription: "Calculate electrical resistance from material resistivity, conductor length, and cross-sectional area.",
    category: "Physics",
    href: "/calculators/resistivity-resistance-calculator",
    keywords: ["wire resistance calculator","electrical resistivity formula","conductor resistance calculator"],
    relatedCalculators: ["ohms-law-calculator","voltage-drop-calculator","series-parallel-resistance-calculator"],
    relatedFormulas: ["electrical-resistivity-resistance","ohms-law","voltage-drop"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "power-factor-ac-calculator",
    name: "AC Power Factor Calculator",
    shortDescription: "Calculate real power, apparent power, reactive power, and power factor in AC circuits.",
    category: "Physics",
    href: "/calculators/power-factor-ac-calculator",
    keywords: ["power factor calculator","apparent power vs real power","ac power triangle calculator"],
    relatedCalculators: ["ac-impedance-calculator","rlc-phase-angle-calculator","power-calculator"],
    relatedFormulas: ["ac-power-factor","ac-impedance-series","rlc-phase-angle"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "work-energy-theorem-calculator",
    name: "Work-Energy Theorem Calculator",
    shortDescription: "Relate net work done on a system to change in kinetic energy, initial speed, and final speed.",
    category: "Physics",
    href: "/calculators/work-energy-theorem-calculator",
    keywords: ["work energy theorem calculator","net work kinetic energy","change in kinetic energy"],
    relatedCalculators: ["work-calculator","kinetic-energy-calculator","force-calculator"],
    relatedFormulas: ["work-energy-theorem","kinetic-energy","work"],
    relatedGuides: ["/guides/force-explained","/guides/physics-fundamentals"],
  },
  {
    slug: "center-of-mass-calculator",
    name: "Center of Mass Calculator",
    shortDescription: "Calculate 1D or 2D center of mass coordinates for a system of discrete masses.",
    category: "Physics",
    href: "/calculators/center-of-mass-calculator",
    keywords: ["center of mass calculator","system of particles center of mass","centroid mass formula"],
    relatedCalculators: ["moment-of-inertia-calculator","torque-calculator","momentum-calculator"],
    relatedFormulas: ["center-of-mass-position","moment-of-inertia-rod","linear-momentum"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    "slug": "boyles-law-calculator",
    "name": "Boyle's Law Calculator",
    "shortDescription": "Calculate initial or final pressure and volume at constant temperature using P1V1 = P2V2.",
    "category": "Chemistry",
    "href": "/calculators/boyles-law-calculator",
    "keywords": [
      "boyles law calculator",
      "p1v1 p2v2 calculator",
      "isothermal gas pressure volume"
    ],
    "relatedCalculators": [
      "ideal-gas-law-calculator",
      "charles-law-calculator",
      "combined-gas-law-calculator"
    ],
    "relatedFormulas": [
      "boyles-law",
      "charles-law",
      "ideal-gas-law"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "charles-law-calculator",
    "name": "Charles's Law Calculator",
    "shortDescription": "Calculate initial or final volume and Kelvin temperature at constant pressure using V1/T1 = V2/T2.",
    "category": "Chemistry",
    "href": "/calculators/charles-law-calculator",
    "keywords": [
      "charles law calculator",
      "v1 t1 v2 t2 calculator",
      "isobaric gas volume temperature"
    ],
    "relatedCalculators": [
      "boyles-law-calculator",
      "ideal-gas-law-calculator",
      "combined-gas-law-calculator"
    ],
    "relatedFormulas": [
      "charles-law",
      "boyles-law",
      "ideal-gas-law"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "combined-gas-law-calculator",
    "name": "Combined Gas Law Calculator",
    "shortDescription": "Solve for pressure, volume, or temperature when gas state changes using P1V1/T1 = P2V2/T2.",
    "category": "Chemistry",
    "href": "/calculators/combined-gas-law-calculator",
    "keywords": [
      "combined gas law calculator",
      "p1v1/t1 p2v2/t2 calculator",
      "gas law state change"
    ],
    "relatedCalculators": [
      "ideal-gas-law-calculator",
      "boyles-law-calculator",
      "daltons-law-calculator"
    ],
    "relatedFormulas": [
      "combined-gas-law",
      "ideal-gas-law",
      "daltons-law"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "daltons-law-calculator",
    "name": "Dalton's Law of Partial Pressures Calculator",
    "shortDescription": "Calculate total gas pressure or partial pressure from mole fraction and total pressure.",
    "category": "Chemistry",
    "href": "/calculators/daltons-law-calculator",
    "keywords": [
      "daltons law calculator",
      "partial pressure calculator",
      "mole fraction pressure"
    ],
    "relatedCalculators": [
      "ideal-gas-law-calculator",
      "mole-fraction-calculator",
      "grahams-law-calculator"
    ],
    "relatedFormulas": [
      "daltons-law",
      "mole-fraction",
      "grahams-law"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "grahams-law-calculator",
    "name": "Graham's Law of Effusion Calculator",
    "shortDescription": "Compare gas effusion or diffusion rates using inverse square root of molar masses.",
    "category": "Chemistry",
    "href": "/calculators/grahams-law-calculator",
    "keywords": [
      "grahams law calculator",
      "gas effusion rate calculator",
      "molar mass effusion ratio"
    ],
    "relatedCalculators": [
      "daltons-law-calculator",
      "ideal-gas-law-calculator",
      "molecular-weight-calculator"
    ],
    "relatedFormulas": [
      "grahams-law",
      "daltons-law",
      "ideal-gas-law"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "poh-calculator",
    "name": "pOH & Hydroxide Concentration Calculator",
    "shortDescription": "Calculate pOH, pH, [OH-], and [H+] at 25°C using pH + pOH = 14.",
    "category": "Chemistry",
    "href": "/calculators/poh-calculator",
    "keywords": [
      "poh calculator",
      "hydroxide concentration calculator",
      "ph poh 14 calculator"
    ],
    "relatedCalculators": [
      "ph-calculator",
      "henderson-hasselbalch-calculator",
      "molarity-calculator"
    ],
    "relatedFormulas": [
      "poh-relationship",
      "ph-definition",
      "henderson-hasselbalch"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "henderson-hasselbalch-calculator",
    "name": "Henderson-Hasselbalch Buffer Calculator",
    "shortDescription": "Calculate buffer pH from pKa, conjugate base concentration, and weak acid concentration.",
    "category": "Chemistry",
    "href": "/calculators/henderson-hasselbalch-calculator",
    "keywords": [
      "henderson hasselbalch calculator",
      "buffer ph calculator",
      "pka acid base buffer"
    ],
    "relatedCalculators": [
      "ph-calculator",
      "poh-calculator",
      "molarity-calculator"
    ],
    "relatedFormulas": [
      "henderson-hasselbalch",
      "ph-definition",
      "poh-relationship"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "percent-composition-calculator",
    "name": "Percent Composition by Mass Calculator",
    "shortDescription": "Calculate mass percent of an element in a compound from element mass and total molar mass.",
    "category": "Chemistry",
    "href": "/calculators/percent-composition-calculator",
    "keywords": [
      "percent composition calculator",
      "mass percent element compound",
      "chemical formula mass percent"
    ],
    "relatedCalculators": [
      "molecular-weight-calculator",
      "mass-moles-calculator",
      "mole-fraction-calculator"
    ],
    "relatedFormulas": [
      "percent-composition-mass",
      "molar-mass-sum",
      "mole-fraction"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "ppm-ppb-calculator",
    "name": "PPM & PPB Concentration Calculator",
    "shortDescription": "Convert between solute mass, solution mass or volume, and parts per million (ppm) or billion (ppb).",
    "category": "Chemistry",
    "href": "/calculators/ppm-ppb-calculator",
    "keywords": [
      "ppm calculator",
      "ppb calculator",
      "parts per million concentration"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "dilution-calculator",
      "percent-composition-calculator"
    ],
    "relatedFormulas": [
      "ppm-concentration",
      "molarity-formula",
      "dilution-equation"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "calorimetry-heat-calculator",
    "name": "Calorimetry & Specific Heat Calculator",
    "shortDescription": "Calculate sensible heat transfer using q = m × c × ΔT for chemical and thermal experiments.",
    "category": "Chemistry",
    "href": "/calculators/calorimetry-heat-calculator",
    "keywords": [
      "calorimetry calculator",
      "q mc delta t calculator",
      "specific heat capacity calculator"
    ],
    "relatedCalculators": [
      "enthalpy-change-calculator",
      "gibbs-free-energy-calculator",
      "scientific-unit-converter"
    ],
    "relatedFormulas": [
      "calorimetry-heat",
      "enthalpy-reaction",
      "gibbs-free-energy"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "enthalpy-change-calculator",
    "name": "Enthalpy of Reaction Calculator",
    "shortDescription": "Calculate reaction enthalpy change from moles reacted and molar enthalpy change ΔH.",
    "category": "Chemistry",
    "href": "/calculators/enthalpy-change-calculator",
    "keywords": [
      "enthalpy change calculator",
      "delta h reaction calculator",
      "heat of reaction moles"
    ],
    "relatedCalculators": [
      "calorimetry-heat-calculator",
      "gibbs-free-energy-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "enthalpy-reaction",
      "calorimetry-heat",
      "gibbs-free-energy"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "gibbs-free-energy-calculator",
    "name": "Gibbs Free Energy Calculator",
    "shortDescription": "Calculate ΔG = ΔH - TΔS in kJ/mol and evaluate reaction spontaneity at temperature T.",
    "category": "Chemistry",
    "href": "/calculators/gibbs-free-energy-calculator",
    "keywords": [
      "gibbs free energy calculator",
      "delta g delta h t delta s",
      "spontaneity calculator"
    ],
    "relatedCalculators": [
      "enthalpy-change-calculator",
      "calorimetry-heat-calculator",
      "nernst-equation-calculator"
    ],
    "relatedFormulas": [
      "gibbs-free-energy",
      "enthalpy-reaction",
      "nernst-potential"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "first-order-kinetics-calculator",
    "name": "First-Order Kinetics & Half-Life Calculator",
    "shortDescription": "Calculate rate constant, half-life, initial concentration, or remaining concentration for first-order reactions.",
    "category": "Chemistry",
    "href": "/calculators/first-order-kinetics-calculator",
    "keywords": [
      "first order kinetics calculator",
      "half life rate constant calculator",
      "chemical kinetics"
    ],
    "relatedCalculators": [
      "arrhenius-equation-calculator",
      "gibbs-free-energy-calculator",
      "molarity-calculator"
    ],
    "relatedFormulas": [
      "first-order-half-life",
      "arrhenius-rate",
      "gibbs-free-energy"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "arrhenius-equation-calculator",
    "name": "Arrhenius Equation Rate Calculator",
    "shortDescription": "Calculate rate constant k or activation energy Ea from temperature and pre-exponential factor A.",
    "category": "Chemistry",
    "href": "/calculators/arrhenius-equation-calculator",
    "keywords": [
      "arrhenius equation calculator",
      "activation energy calculator",
      "rate constant temperature"
    ],
    "relatedCalculators": [
      "first-order-kinetics-calculator",
      "gibbs-free-energy-calculator",
      "calorimetry-heat-calculator"
    ],
    "relatedFormulas": [
      "arrhenius-rate",
      "first-order-half-life",
      "gibbs-free-energy"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "faradays-electrolysis-calculator",
    "name": "Faraday's Laws of Electrolysis Calculator",
    "shortDescription": "Calculate deposited mass or charge from current, time, molar mass, and electron equivalence n.",
    "category": "Chemistry",
    "href": "/calculators/faradays-electrolysis-calculator",
    "keywords": [
      "faradays electrolysis calculator",
      "electroplating mass calculator",
      "charge it faraday constant"
    ],
    "relatedCalculators": [
      "nernst-equation-calculator",
      "mass-moles-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "faraday-electrolysis",
      "nernst-potential",
      "molar-mass-sum"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "nernst-equation-calculator",
    "name": "Nernst Equation Cell Potential Calculator",
    "shortDescription": "Calculate non-standard electrochemical cell potential E from E°, temperature, n, and reaction quotient Q.",
    "category": "Chemistry",
    "href": "/calculators/nernst-equation-calculator",
    "keywords": [
      "nernst equation calculator",
      "cell potential calculator",
      "electrochemistry nernst"
    ],
    "relatedCalculators": [
      "faradays-electrolysis-calculator",
      "gibbs-free-energy-calculator",
      "ph-calculator"
    ],
    "relatedFormulas": [
      "nernst-potential",
      "faraday-electrolysis",
      "gibbs-free-energy"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "raoults-law-vapor-pressure-calculator",
    "name": "Raoult's Law Vapor Pressure Calculator",
    "shortDescription": "Calculate solution vapor pressure or freezing/boiling point shifts from solvent mole fraction and properties.",
    "category": "Chemistry",
    "href": "/calculators/raoults-law-vapor-pressure-calculator",
    "keywords": [
      "raoults law calculator",
      "vapor pressure lowering calculator",
      "colligative properties"
    ],
    "relatedCalculators": [
      "mole-fraction-calculator",
      "molality-calculator",
      "molarity-calculator"
    ],
    "relatedFormulas": [
      "raoult-vapor-pressure",
      "mole-fraction",
      "molality-formula"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "empirical-formula-mass-ratio-calculator",
    "name": "Empirical Formula Mass Ratio Calculator",
    "shortDescription": "Calculate empirical formula mass ratio calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/empirical-formula-mass-ratio-calculator",
    "keywords": [
      "empirical formula mass ratio calculator",
      "empirical formula mass ratio formula",
      "stoichiometry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "empirical-formula-mass-ratio-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "molecular-formula-multiplier-calculator",
    "name": "Molecular Formula Multiplier Calculator",
    "shortDescription": "Calculate molecular formula multiplier calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/molecular-formula-multiplier-calculator",
    "keywords": [
      "molecular formula multiplier calculator",
      "molecular formula multiplier formula",
      "stoichiometry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "molecular-formula-multiplier-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "theoretical-yield-from-limiting-moles-calculator",
    "name": "Theoretical Yield From Limiting Moles Calculator",
    "shortDescription": "Calculate theoretical yield from limiting moles calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/theoretical-yield-from-limiting-moles-calculator",
    "keywords": [
      "theoretical yield from limiting moles calculator",
      "theoretical yield from limiting moles formula",
      "stoichiometry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "theoretical-yield-from-limiting-moles-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "percent-recovery-calculation-calculator",
    "name": "Percent Recovery Calculation Calculator",
    "shortDescription": "Calculate percent recovery calculation calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/percent-recovery-calculation-calculator",
    "keywords": [
      "percent recovery calculation calculator",
      "percent recovery calculation formula",
      "stoichiometry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "percent-recovery-calculation-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "excess-reactant-remaining-moles-calculator",
    "name": "Excess Reactant Remaining Moles Calculator",
    "shortDescription": "Calculate excess reactant remaining moles calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/excess-reactant-remaining-moles-calculator",
    "keywords": [
      "excess reactant remaining moles calculator",
      "excess reactant remaining moles formula",
      "stoichiometry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "excess-reactant-remaining-moles-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "combustion-carbon-moles-from-co2-calculator",
    "name": "Combustion Carbon Moles From CO2 Calculator",
    "shortDescription": "Calculate combustion carbon moles from co2 calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/combustion-carbon-moles-from-co2-calculator",
    "keywords": [
      "combustion carbon moles from co2 calculator",
      "combustion carbon moles from co2 formula",
      "stoichiometry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "combustion-carbon-moles-from-co2-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "combustion-hydrogen-moles-from-h2o-calculator",
    "name": "Combustion Hydrogen Moles From H2O Calculator",
    "shortDescription": "Calculate combustion hydrogen moles from h2o calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/combustion-hydrogen-moles-from-h2o-calculator",
    "keywords": [
      "combustion hydrogen moles from h2o calculator",
      "combustion hydrogen moles from h2o formula",
      "stoichiometry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "combustion-hydrogen-moles-from-h2o-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "hydrate-water-moles-loss-calculator",
    "name": "Hydrate Water Moles Loss Calculator",
    "shortDescription": "Calculate hydrate water moles loss calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/hydrate-water-moles-loss-calculator",
    "keywords": [
      "hydrate water moles loss calculator",
      "hydrate water moles loss formula",
      "stoichiometry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "hydrate-water-moles-loss-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "anhydrous-salt-residue-mass-calculator",
    "name": "Anhydrous Salt Residue Mass Calculator",
    "shortDescription": "Calculate anhydrous salt residue mass calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/anhydrous-salt-residue-mass-calculator",
    "keywords": [
      "anhydrous salt residue mass calculator",
      "anhydrous salt residue mass formula",
      "stoichiometry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "anhydrous-salt-residue-mass-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "titration-analyte-moles-calculator",
    "name": "Titration Analyte Moles Calculator",
    "shortDescription": "Calculate titration analyte moles calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/titration-analyte-moles-calculator",
    "keywords": [
      "titration analyte moles calculator",
      "titration analyte moles formula",
      "stoichiometry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "titration-analyte-moles-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "back-titration-excess-moles-calculator",
    "name": "Back Titration Excess Moles Calculator",
    "shortDescription": "Calculate back titration excess moles calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/back-titration-excess-moles-calculator",
    "keywords": [
      "back titration excess moles calculator",
      "back titration excess moles formula",
      "stoichiometry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "back-titration-excess-moles-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "gravimetric-precipitate-moles-calculator",
    "name": "Gravimetric Precipitate Moles Calculator",
    "shortDescription": "Calculate gravimetric precipitate moles calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/gravimetric-precipitate-moles-calculator",
    "keywords": [
      "gravimetric precipitate moles calculator",
      "gravimetric precipitate moles formula",
      "stoichiometry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "gravimetric-precipitate-moles-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "mass-percent-of-solution-calculator",
    "name": "Mass Percent of Solution Calculator",
    "shortDescription": "Calculate mass percent of solution calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/mass-percent-of-solution-calculator",
    "keywords": [
      "mass percent of solution calculator",
      "mass percent of solution formula",
      "solutions calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "mass-percent-of-solution-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "volume-percent-of-solution-calculator",
    "name": "Volume Percent of Solution Calculator",
    "shortDescription": "Calculate volume percent of solution calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/volume-percent-of-solution-calculator",
    "keywords": [
      "volume percent of solution calculator",
      "volume percent of solution formula",
      "solutions calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "volume-percent-of-solution-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "molarity-from-mass-and-volume-calculator",
    "name": "Molarity From Mass and Volume Calculator",
    "shortDescription": "Calculate molarity from mass and volume calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/molarity-from-mass-and-volume-calculator",
    "keywords": [
      "molarity from mass and volume calculator",
      "molarity from mass and volume formula",
      "solutions calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "molarity-from-mass-and-volume-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "molality-from-mass-and-solvent-kg-calculator",
    "name": "Molality From Mass and Solvent Kg Calculator",
    "shortDescription": "Calculate molality from mass and solvent kg calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/molality-from-mass-and-solvent-kg-calculator",
    "keywords": [
      "molality from mass and solvent kg calculator",
      "molality from mass and solvent kg formula",
      "solutions calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "molality-from-mass-and-solvent-kg-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "normality-from-equivalents-and-liters-calculator",
    "name": "Normality From Equivalents and Liters Calculator",
    "shortDescription": "Calculate normality from equivalents and liters calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/normality-from-equivalents-and-liters-calculator",
    "keywords": [
      "normality from equivalents and liters calculator",
      "normality from equivalents and liters formula",
      "solutions calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "normality-from-equivalents-and-liters-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "final-molarity-after-dilution-calculator",
    "name": "Final Molarity After Dilution Calculator",
    "shortDescription": "Calculate final molarity after dilution calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/final-molarity-after-dilution-calculator",
    "keywords": [
      "final molarity after dilution calculator",
      "final molarity after dilution formula",
      "solutions calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "final-molarity-after-dilution-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "initial-volume-needed-for-dilution-calculator",
    "name": "Initial Volume Needed for Dilution Calculator",
    "shortDescription": "Calculate initial volume needed for dilution calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/initial-volume-needed-for-dilution-calculator",
    "keywords": [
      "initial volume needed for dilution calculator",
      "initial volume needed for dilution formula",
      "solutions calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "initial-volume-needed-for-dilution-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "boiling-point-elevation-calculator",
    "name": "Boiling Point Elevation Calculator",
    "shortDescription": "Calculate boiling point elevation calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/boiling-point-elevation-calculator",
    "keywords": [
      "boiling point elevation calculator",
      "boiling point elevation formula",
      "solutions calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "boiling-point-elevation-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "freezing-point-depression-calculator",
    "name": "Freezing Point Depression Calculator",
    "shortDescription": "Calculate freezing point depression calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/freezing-point-depression-calculator",
    "keywords": [
      "freezing point depression calculator",
      "freezing point depression formula",
      "solutions calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "freezing-point-depression-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "osmotic-pressure-calculation-calculator",
    "name": "Osmotic Pressure Calculation Calculator",
    "shortDescription": "Calculate osmotic pressure calculation calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/osmotic-pressure-calculation-calculator",
    "keywords": [
      "osmotic pressure calculation calculator",
      "osmotic pressure calculation formula",
      "solutions calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "osmotic-pressure-calculation-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "van-t-hoff-osmolarity-calculator",
    "name": "Van t Hoff Osmolarity Calculator",
    "shortDescription": "Calculate van t hoff osmolarity calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/van-t-hoff-osmolarity-calculator",
    "keywords": [
      "van t hoff osmolarity calculator",
      "van t hoff osmolarity formula",
      "solutions calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "van-t-hoff-osmolarity-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "solubility-product-ksp-from-molar-solubility-calculator",
    "name": "Solubility Product Ksp From Molar Solubility Calculator",
    "shortDescription": "Calculate solubility product ksp from molar solubility calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/solubility-product-ksp-from-molar-solubility-calculator",
    "keywords": [
      "solubility product ksp from molar solubility calculator",
      "solubility product ksp from molar solubility formula",
      "solutions calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "solubility-product-ksp-from-molar-solubility-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "molar-heat-capacity-from-heat-and-delta-t-calculator",
    "name": "Molar Heat Capacity From Heat and Delta T Calculator",
    "shortDescription": "Calculate molar heat capacity from heat and delta t calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/molar-heat-capacity-from-heat-and-delta-t-calculator",
    "keywords": [
      "molar heat capacity from heat and delta t calculator",
      "molar heat capacity from heat and delta t formula",
      "thermochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "molar-heat-capacity-from-heat-and-delta-t-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "enthalpy-of-fusion-heat-absorbed-calculator",
    "name": "Enthalpy of Fusion Heat Absorbed Calculator",
    "shortDescription": "Calculate enthalpy of fusion heat absorbed calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/enthalpy-of-fusion-heat-absorbed-calculator",
    "keywords": [
      "enthalpy of fusion heat absorbed calculator",
      "enthalpy of fusion heat absorbed formula",
      "thermochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "enthalpy-of-fusion-heat-absorbed-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "enthalpy-of-vaporization-heat-required-calculator",
    "name": "Enthalpy of Vaporization Heat Required Calculator",
    "shortDescription": "Calculate enthalpy of vaporization heat required calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/enthalpy-of-vaporization-heat-required-calculator",
    "keywords": [
      "enthalpy of vaporization heat required calculator",
      "enthalpy of vaporization heat required formula",
      "thermochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "enthalpy-of-vaporization-heat-required-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "hess-law-step-enthalpy-sum-calculator",
    "name": "Hess Law Step Enthalpy Sum Calculator",
    "shortDescription": "Calculate hess law step enthalpy sum calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/hess-law-step-enthalpy-sum-calculator",
    "keywords": [
      "hess law step enthalpy sum calculator",
      "hess law step enthalpy sum formula",
      "thermochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "hess-law-step-enthalpy-sum-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "bond-dissociation-net-enthalpy-calculator",
    "name": "Bond Dissociation Net Enthalpy Calculator",
    "shortDescription": "Calculate bond dissociation net enthalpy calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/bond-dissociation-net-enthalpy-calculator",
    "keywords": [
      "bond dissociation net enthalpy calculator",
      "bond dissociation net enthalpy formula",
      "thermochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "bond-dissociation-net-enthalpy-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "entropy-change-from-reversible-heat-calculator",
    "name": "Entropy Change From Reversible Heat Calculator",
    "shortDescription": "Calculate entropy change from reversible heat calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/entropy-change-from-reversible-heat-calculator",
    "keywords": [
      "entropy change from reversible heat calculator",
      "entropy change from reversible heat formula",
      "thermochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "entropy-change-from-reversible-heat-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "standard-gibbs-energy-from-equilibrium-k-calculator",
    "name": "Standard Gibbs Energy From Equilibrium K Calculator",
    "shortDescription": "Calculate standard gibbs energy from equilibrium k calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/standard-gibbs-energy-from-equilibrium-k-calculator",
    "keywords": [
      "standard gibbs energy from equilibrium k calculator",
      "standard gibbs energy from equilibrium k formula",
      "thermochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "standard-gibbs-energy-from-equilibrium-k-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "equilibrium-constant-from-standard-gibbs-calculator",
    "name": "Equilibrium Constant From Standard Gibbs Calculator",
    "shortDescription": "Calculate equilibrium constant from standard gibbs calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/equilibrium-constant-from-standard-gibbs-calculator",
    "keywords": [
      "equilibrium constant from standard gibbs calculator",
      "equilibrium constant from standard gibbs formula",
      "thermochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "equilibrium-constant-from-standard-gibbs-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "temperature-of-spontaneity-crossover-calculator",
    "name": "Temperature of Spontaneity Crossover Calculator",
    "shortDescription": "Calculate temperature of spontaneity crossover calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/temperature-of-spontaneity-crossover-calculator",
    "keywords": [
      "temperature of spontaneity crossover calculator",
      "temperature of spontaneity crossover formula",
      "thermochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "temperature-of-spontaneity-crossover-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "internal-energy-change-from-heat-and-work-calculator",
    "name": "Internal Energy Change From Heat and Work Calculator",
    "shortDescription": "Calculate internal energy change from heat and work calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/internal-energy-change-from-heat-and-work-calculator",
    "keywords": [
      "internal energy change from heat and work calculator",
      "internal energy change from heat and work formula",
      "thermochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "internal-energy-change-from-heat-and-work-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "pressure-volume-expansion-work-calculator",
    "name": "Pressure Volume Expansion Work Calculator",
    "shortDescription": "Calculate pressure volume expansion work calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/pressure-volume-expansion-work-calculator",
    "keywords": [
      "pressure volume expansion work calculator",
      "pressure volume expansion work formula",
      "thermochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "pressure-volume-expansion-work-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "molar-enthalpy-from-calorimetry-calculator",
    "name": "Molar Enthalpy From Calorimetry Calculator",
    "shortDescription": "Calculate molar enthalpy from calorimetry calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/molar-enthalpy-from-calorimetry-calculator",
    "keywords": [
      "molar enthalpy from calorimetry calculator",
      "molar enthalpy from calorimetry formula",
      "thermochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "molar-enthalpy-from-calorimetry-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "average-reaction-rate-over-time-calculator",
    "name": "Average Reaction Rate Over Time Calculator",
    "shortDescription": "Calculate average reaction rate over time calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/average-reaction-rate-over-time-calculator",
    "keywords": [
      "average reaction rate over time calculator",
      "average reaction rate over time formula",
      "kinetics calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "average-reaction-rate-over-time-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "first-order-rate-constant-from-half-life-calculator",
    "name": "First Order Rate Constant From Half Life Calculator",
    "shortDescription": "Calculate first order rate constant from half life calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/first-order-rate-constant-from-half-life-calculator",
    "keywords": [
      "first order rate constant from half life calculator",
      "first order rate constant from half life formula",
      "kinetics calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "first-order-rate-constant-from-half-life-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "second-order-integrated-concentration-calculator",
    "name": "Second Order Integrated Concentration Calculator",
    "shortDescription": "Calculate second order integrated concentration calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/second-order-integrated-concentration-calculator",
    "keywords": [
      "second order integrated concentration calculator",
      "second order integrated concentration formula",
      "kinetics calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "second-order-integrated-concentration-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "zero-order-reactant-concentration-calculator",
    "name": "Zero Order Reactant Concentration Calculator",
    "shortDescription": "Calculate zero order reactant concentration calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/zero-order-reactant-concentration-calculator",
    "keywords": [
      "zero order reactant concentration calculator",
      "zero order reactant concentration formula",
      "kinetics calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "zero-order-reactant-concentration-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "arrhenius-rate-constant-at-target-temp-calculator",
    "name": "Arrhenius Rate Constant at Target Temp Calculator",
    "shortDescription": "Calculate arrhenius rate constant at target temp calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/arrhenius-rate-constant-at-target-temp-calculator",
    "keywords": [
      "arrhenius rate constant at target temp calculator",
      "arrhenius rate constant at target temp formula",
      "kinetics calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "arrhenius-rate-constant-at-target-temp-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "two-point-activation-energy-estimate-calculator",
    "name": "Two Point Activation Energy Estimate Calculator",
    "shortDescription": "Calculate two point activation energy estimate calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/two-point-activation-energy-estimate-calculator",
    "keywords": [
      "two point activation energy estimate calculator",
      "two point activation energy estimate formula",
      "kinetics calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "two-point-activation-energy-estimate-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "half-life-from-rate-constant-calculator",
    "name": "Half Life From Rate Constant Calculator",
    "shortDescription": "Calculate half life from rate constant calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/half-life-from-rate-constant-calculator",
    "keywords": [
      "half life from rate constant calculator",
      "half life from rate constant formula",
      "kinetics calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "half-life-from-rate-constant-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "time-to-reach-target-fraction-calculator",
    "name": "Time to Reach Target Fraction Calculator",
    "shortDescription": "Calculate time to reach target fraction calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/time-to-reach-target-fraction-calculator",
    "keywords": [
      "time to reach target fraction calculator",
      "time to reach target fraction formula",
      "kinetics calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "time-to-reach-target-fraction-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "initial-rate-from-rate-law-calculator",
    "name": "Initial Rate From Rate Law Calculator",
    "shortDescription": "Calculate initial rate from rate law calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/initial-rate-from-rate-law-calculator",
    "keywords": [
      "initial rate from rate law calculator",
      "initial rate from rate law formula",
      "kinetics calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "initial-rate-from-rate-law-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "pseudo-first-order-observed-rate-calculator",
    "name": "Pseudo First Order Observed Rate Calculator",
    "shortDescription": "Calculate pseudo first order observed rate calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/pseudo-first-order-observed-rate-calculator",
    "keywords": [
      "pseudo first order observed rate calculator",
      "pseudo first order observed rate formula",
      "kinetics calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "pseudo-first-order-observed-rate-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "collision-frequency-temperature-factor-calculator",
    "name": "Collision Frequency Temperature Factor Calculator",
    "shortDescription": "Calculate collision frequency temperature factor calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/collision-frequency-temperature-factor-calculator",
    "keywords": [
      "collision frequency temperature factor calculator",
      "collision frequency temperature factor formula",
      "kinetics calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "collision-frequency-temperature-factor-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "turnover-frequency-catalyst-rate-calculator",
    "name": "Turnover Frequency Catalyst Rate Calculator",
    "shortDescription": "Calculate turnover frequency catalyst rate calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/turnover-frequency-catalyst-rate-calculator",
    "keywords": [
      "turnover frequency catalyst rate calculator",
      "turnover frequency catalyst rate formula",
      "kinetics calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "turnover-frequency-catalyst-rate-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "reaction-quotient-q-calculation-calculator",
    "name": "Reaction Quotient Q Calculation Calculator",
    "shortDescription": "Calculate reaction quotient q calculation calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/reaction-quotient-q-calculation-calculator",
    "keywords": [
      "reaction quotient q calculation calculator",
      "reaction quotient q calculation formula",
      "equilibrium calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "reaction-quotient-q-calculation-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "kp-from-kc-and-delta-n-gas-calculator",
    "name": "Kp From Kc and Delta N Gas Calculator",
    "shortDescription": "Calculate kp from kc and delta n gas calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/kp-from-kc-and-delta-n-gas-calculator",
    "keywords": [
      "kp from kc and delta n gas calculator",
      "kp from kc and delta n gas formula",
      "equilibrium calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "kp-from-kc-and-delta-n-gas-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "weak-acid-h-ion-from-ka-and-c0-calculator",
    "name": "Weak Acid H Ion From Ka and C0 Calculator",
    "shortDescription": "Calculate weak acid h ion from ka and c0 calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/weak-acid-h-ion-from-ka-and-c0-calculator",
    "keywords": [
      "weak acid h ion from ka and c0 calculator",
      "weak acid h ion from ka and c0 formula",
      "equilibrium calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "weak-acid-h-ion-from-ka-and-c0-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "percent-ionization-of-weak-acid-calculator",
    "name": "Percent Ionization of Weak Acid Calculator",
    "shortDescription": "Calculate percent ionization of weak acid calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/percent-ionization-of-weak-acid-calculator",
    "keywords": [
      "percent ionization of weak acid calculator",
      "percent ionization of weak acid formula",
      "equilibrium calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "percent-ionization-of-weak-acid-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "weak-base-oh-ion-from-kb-and-c0-calculator",
    "name": "Weak Base OH Ion From Kb and C0 Calculator",
    "shortDescription": "Calculate weak base oh ion from kb and c0 calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/weak-base-oh-ion-from-kb-and-c0-calculator",
    "keywords": [
      "weak base oh ion from kb and c0 calculator",
      "weak base oh ion from kb and c0 formula",
      "equilibrium calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "weak-base-oh-ion-from-kb-and-c0-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "pka-from-acid-dissociation-ka-calculator",
    "name": "pKa From Acid Dissociation Ka Calculator",
    "shortDescription": "Calculate pka from acid dissociation ka calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/pka-from-acid-dissociation-ka-calculator",
    "keywords": [
      "pka from acid dissociation ka calculator",
      "pka from acid dissociation ka formula",
      "equilibrium calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "pka-from-acid-dissociation-ka-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "pkb-from-base-dissociation-kb-calculator",
    "name": "pKb From Base Dissociation Kb Calculator",
    "shortDescription": "Calculate pkb from base dissociation kb calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/pkb-from-base-dissociation-kb-calculator",
    "keywords": [
      "pkb from base dissociation kb calculator",
      "pkb from base dissociation kb formula",
      "equilibrium calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "pkb-from-base-dissociation-kb-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "buffer-salt-to-acid-ratio-calculator",
    "name": "Buffer Salt to Acid Ratio Calculator",
    "shortDescription": "Calculate buffer salt to acid ratio calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/buffer-salt-to-acid-ratio-calculator",
    "keywords": [
      "buffer salt to acid ratio calculator",
      "buffer salt to acid ratio formula",
      "equilibrium calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "buffer-salt-to-acid-ratio-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "hydroxide-concentration-from-poh-calculator",
    "name": "Hydroxide Concentration From pOH Calculator",
    "shortDescription": "Calculate hydroxide concentration from poh calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/hydroxide-concentration-from-poh-calculator",
    "keywords": [
      "hydroxide concentration from poh calculator",
      "hydroxide concentration from poh formula",
      "equilibrium calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "hydroxide-concentration-from-poh-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "hydrogen-ion-from-ph-value-calculator",
    "name": "Hydrogen Ion From pH Value Calculator",
    "shortDescription": "Calculate hydrogen ion from ph value calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/hydrogen-ion-from-ph-value-calculator",
    "keywords": [
      "hydrogen ion from ph value calculator",
      "hydrogen ion from ph value formula",
      "equilibrium calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "hydrogen-ion-from-ph-value-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "water-ionization-constant-kw-at-temp-calculator",
    "name": "Water Ionization Constant Kw at Temp Calculator",
    "shortDescription": "Calculate water ionization constant kw at temp calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/water-ionization-constant-kw-at-temp-calculator",
    "keywords": [
      "water ionization constant kw at temp calculator",
      "water ionization constant kw at temp formula",
      "equilibrium calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "water-ionization-constant-kw-at-temp-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "polyprotic-step-ratio-adjustment-calculator",
    "name": "Polyprotic Step Ratio Adjustment Calculator",
    "shortDescription": "Calculate polyprotic step ratio adjustment calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/polyprotic-step-ratio-adjustment-calculator",
    "keywords": [
      "polyprotic step ratio adjustment calculator",
      "polyprotic step ratio adjustment formula",
      "equilibrium calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "polyprotic-step-ratio-adjustment-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "standard-cell-potential-from-half-cells-calculator",
    "name": "Standard Cell Potential From Half Cells Calculator",
    "shortDescription": "Calculate standard cell potential from half cells calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/standard-cell-potential-from-half-cells-calculator",
    "keywords": [
      "standard cell potential from half cells calculator",
      "standard cell potential from half cells formula",
      "electrochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "standard-cell-potential-from-half-cells-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "gibbs-energy-from-standard-cell-potential-calculator",
    "name": "Gibbs Energy From Standard Cell Potential Calculator",
    "shortDescription": "Calculate gibbs energy from standard cell potential calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/gibbs-energy-from-standard-cell-potential-calculator",
    "keywords": [
      "gibbs energy from standard cell potential calculator",
      "gibbs energy from standard cell potential formula",
      "electrochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "gibbs-energy-from-standard-cell-potential-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "electrochemical-charge-from-current-and-time-calculator",
    "name": "Electrochemical Charge From Current and Time Calculator",
    "shortDescription": "Calculate electrochemical charge from current and time calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/electrochemical-charge-from-current-and-time-calculator",
    "keywords": [
      "electrochemical charge from current and time calculator",
      "electrochemical charge from current and time formula",
      "electrochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "electrochemical-charge-from-current-and-time-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "moles-of-electrons-transferred-in-electrolysis-calculator",
    "name": "Moles of Electrons Transferred in Electrolysis Calculator",
    "shortDescription": "Calculate moles of electrons transferred in electrolysis calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/moles-of-electrons-transferred-in-electrolysis-calculator",
    "keywords": [
      "moles of electrons transferred in electrolysis calculator",
      "moles of electrons transferred in electrolysis formula",
      "electrochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "moles-of-electrons-transferred-in-electrolysis-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "nernst-potential-shift-at-298-k-calculator",
    "name": "Nernst Potential Shift at 298 K Calculator",
    "shortDescription": "Calculate nernst potential shift at 298 k calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/nernst-potential-shift-at-298-k-calculator",
    "keywords": [
      "nernst potential shift at 298 k calculator",
      "nernst potential shift at 298 k formula",
      "electrochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "nernst-potential-shift-at-298-k-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "radioactive-decay-remaining-amount-calculator",
    "name": "Radioactive Decay Remaining Amount Calculator",
    "shortDescription": "Calculate radioactive decay remaining amount calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/radioactive-decay-remaining-amount-calculator",
    "keywords": [
      "radioactive decay remaining amount calculator",
      "radioactive decay remaining amount formula",
      "electrochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "radioactive-decay-remaining-amount-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "decay-constant-from-half-life-calculator",
    "name": "Decay Constant From Half Life Calculator",
    "shortDescription": "Calculate decay constant from half life calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/decay-constant-from-half-life-calculator",
    "keywords": [
      "decay constant from half life calculator",
      "decay constant from half life formula",
      "electrochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "decay-constant-from-half-life-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "nuclear-binding-energy-mass-defect-calculator",
    "name": "Nuclear Binding Energy Mass Defect Calculator",
    "shortDescription": "Calculate nuclear binding energy mass defect calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/nuclear-binding-energy-mass-defect-calculator",
    "keywords": [
      "nuclear binding energy mass defect calculator",
      "nuclear binding energy mass defect formula",
      "electrochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "nuclear-binding-energy-mass-defect-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "integrated-decay-time-from-ratio-calculator",
    "name": "Integrated Decay Time From Ratio Calculator",
    "shortDescription": "Calculate integrated decay time from ratio calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/integrated-decay-time-from-ratio-calculator",
    "keywords": [
      "integrated decay time from ratio calculator",
      "integrated decay time from ratio formula",
      "electrochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "integrated-decay-time-from-ratio-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "coordination-complex-cfse-split-calculator",
    "name": "Coordination Complex CFSE Split Calculator",
    "shortDescription": "Calculate coordination complex cfse split calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/coordination-complex-cfse-split-calculator",
    "keywords": [
      "coordination complex cfse split calculator",
      "coordination complex cfse split formula",
      "electrochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "coordination-complex-cfse-split-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "beer-lambert-absorbance-calculation-calculator",
    "name": "Beer Lambert Absorbance Calculation Calculator",
    "shortDescription": "Calculate beer lambert absorbance calculation calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/beer-lambert-absorbance-calculation-calculator",
    "keywords": [
      "beer lambert absorbance calculation calculator",
      "beer lambert absorbance calculation formula",
      "electrochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "beer-lambert-absorbance-calculation-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "molar-absorptivity-from-absorbance-calculator",
    "name": "Molar Absorptivity From Absorbance Calculator",
    "shortDescription": "Calculate molar absorptivity from absorbance calculator with step-by-step chemistry formulas and unit checks.",
    "category": "Chemistry",
    "href": "/calculators/molar-absorptivity-from-absorbance-calculator",
    "keywords": [
      "molar absorptivity from absorbance calculator",
      "molar absorptivity from absorbance formula",
      "electrochemistry calculator",
      "chemistry calculator with steps"
    ],
    "relatedCalculators": [
      "molarity-calculator",
      "ph-calculator",
      "stoichiometry-calculator"
    ],
    "relatedFormulas": [
      "molar-absorptivity-from-absorbance-formula",
      "ideal-gas-law",
      "calorimetry-heat"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
];
