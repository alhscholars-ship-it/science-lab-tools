export const formulaCategories = [
  "Physics",
  "Chemistry",
  "Laboratory",
] as const;

export type FormulaCategory =
  (typeof formulaCategories)[number];

export type ScienceFormula = {
  slug: string;
  name: string;
  equation: string;
  description: string;
  category: FormulaCategory;

  subCategory?: string;
  keywords?: readonly string[];

  variables: readonly string[];
  calculatorHref: `/calculators/${string}`;

  explanation?: string;
  example?: string;

  units?: readonly string[];
  whenToUse?: string;
  rearranged?: readonly string[];

  commonMistakes?: readonly string[];
  applications?: readonly string[];

  relatedFormulas?: readonly string[];
  relatedCalculators?: readonly string[];
  relatedGuides?: readonly string[];
};

export const scienceFormulas: readonly ScienceFormula[] = [
  {
    slug: "newtons-second-law",
    name: "Newton's Second Law",
    equation: "F = m × a",
    description: "Relates net force to mass and acceleration.",
    category: "Physics",
    variables: ["F = force", "m = mass", "a = acceleration"],
    explanation:
      "Newton's Second Law states that the net force acting on an object equals its mass multiplied by its acceleration. It explains how forces change the motion of objects.",
    example:
      "If a 5 kg object accelerates at 2 m/s², the required force is 5 × 2 = 10 N.",
    commonMistakes: [
      "Using total mass incorrectly when calculating net force.",
      "Forgetting that acceleration must use consistent units.",
      "Ignoring the direction of force and acceleration.",
    ],
    applications: [
      "Vehicle acceleration calculations.",
      "Engineering force analysis.",
      "Motion and mechanics experiments.",
    ],
    relatedFormulas: [
      "weight",
      "momentum",
      "kinetic-energy",
      "work",
    ],
    relatedCalculators: [
      "/calculators/force-calculator",
      "/calculators/acceleration-calculator",
    ],
    relatedGuides: [
      "/guides/newtons-laws-of-motion-explained",
      "/guides/force-explained",
      "/guides/acceleration-explained",
      "/guides/physics-fundamentals",
    ],
    units: [
      "Force: Newton (N)",
      "Mass: kilogram (kg)",
      "Acceleration: meters per second squared (m/s²)",
    ],
    whenToUse:
      "Use this formula when calculating the net force acting on an object from its mass and acceleration, especially in mechanics and motion problems.",
    rearranged: [
      "m = F / a",
      "a = F / m",
    ],
    calculatorHref: "/calculators/force-calculator",
  },
  {
    slug: "weight",
    name: "Weight",
    equation: "W = m × g",
    description: "Calculates the gravitational force acting on a mass.",
    category: "Physics",
    variables: ["W = weight", "m = mass", "g = gravitational acceleration"],
    explanation:
      "The weight formula calculates the gravitational force acting on an object. Weight depends on an object's mass and the local gravitational acceleration.",
    example:
      "A 10 kg object on Earth with gravitational acceleration of 9.8 m/s² has a weight of 10 × 9.8 = 98 N.",
    commonMistakes: [
      "Confusing mass with weight because they use different units.",
      "Using the wrong gravitational acceleration value.",
      "Reporting weight in kilograms instead of newtons.",
    ],
    applications: [
      "Calculating forces acting on objects.",
      "Physics and engineering mechanics problems.",
      "Understanding gravity effects on different planets.",
    ],
    relatedFormulas: [
      "newtons-second-law",
      "momentum",
      "density",
    ],
    relatedCalculators: [
      "/calculators/weight-calculator",
      "/calculators/force-calculator",
    ],
    relatedGuides: [
      "/guides/momentum-explained",
      "/guides/kinetic-energy-explained",
      "/guides/newtons-laws-of-motion-explained",
      "/guides/physics-fundamentals",
    ],
    calculatorHref: "/calculators/weight-calculator",
  },
  {
    slug: "momentum",
    name: "Linear Momentum",
    equation: "p = m × v",
    description: "Finds the momentum of an object in linear motion.",
    category: "Physics",
    variables: ["p = momentum", "m = mass", "v = velocity"],
    explanation:
      "Momentum describes the quantity of motion an object has. It depends on both the object's mass and its velocity.",
    example:
      "A 4 kg object moving at 3 m/s has momentum of 4 × 3 = 12 kg·m/s.",
    commonMistakes: [
      "Ignoring the direction of velocity when calculating momentum.",
      "Mixing units for mass and velocity.",
      "Confusing momentum with kinetic energy.",
    ],
    applications: [
      "Collision analysis in physics.",
      "Conservation of momentum problems.",
      "Vehicle safety and impact calculations.",
    ],
    relatedFormulas: [
      "newtons-second-law",
      "kinetic-energy",
      "work",
    ],
    relatedCalculators: [
      "/calculators/momentum-calculator",
      "/calculators/force-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    units: [
      "Momentum: kilogram meter per second (kg·m/s)",
      "Mass: kilogram (kg)",
      "Velocity: meters per second (m/s)",
    ],
    whenToUse:
      "Use this formula when calculating the quantity of motion of an object based on its mass and velocity, especially in collision and motion problems.",
    rearranged: [
      "m = p / v",
      "v = p / m",
    ],
    calculatorHref: "/calculators/momentum-calculator",
  },
  {
    slug: "kinetic-energy",
    name: "Kinetic Energy",
    equation: "Eₖ = ½mv²",
    description: "Calculates energy due to an object's motion.",
    category: "Physics",
    variables: ["Eₖ = kinetic energy", "m = mass", "v = velocity"],
    explanation:
      "Kinetic energy is the energy an object possesses because of its motion. It depends on the object's mass and the square of its velocity.",
    example:
      "A 2 kg object moving at 5 m/s has kinetic energy of ½ × 2 × 5² = 25 J.",
    commonMistakes: [
      "Forgetting that velocity must be squared.",
      "Using mass in incorrect units.",
      "Confusing kinetic energy with total mechanical energy.",
    ],
    applications: [
      "Vehicle motion and collision analysis.",
      "Mechanical engineering calculations.",
      "Studying energy changes in moving systems.",
    ],
    relatedFormulas: [
      "momentum",
      "work",
      "power",
      "newtons-second-law",
    ],
    relatedCalculators: [
      "/calculators/kinetic-energy-calculator",
      "/calculators/momentum-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    units: [
      "Kinetic Energy: Joules (J)",
      "Mass: kilogram (kg)",
      "Velocity: meters per second (m/s)",
    ],
    whenToUse:
      "Use this formula when calculating the energy an object has because of its motion. It is commonly used in mechanics, collisions, and energy analysis.",
    rearranged: [
      "m = 2Eₖ / v²",
      "v = √(2Eₖ / m)",
    ],
    calculatorHref: "/calculators/kinetic-energy-calculator",
  },
  {
    slug: "work",
    name: "Mechanical Work",
    equation: "W = Fd cos θ",
    description: "Calculates work when force acts through a displacement.",
    category: "Physics",
    variables: ["W = work", "F = force", "d = displacement", "θ = angle"],
    explanation:
      "Mechanical work measures energy transferred when a force causes an object to move through a displacement. The amount of work depends on force, distance, and the angle between them.",
    example:
      "A 10 N force moves an object 5 m in the same direction. Work done is 10 × 5 × cos(0°) = 50 J.",
    commonMistakes: [
      "Ignoring the angle between force and displacement.",
      "Confusing work with force alone.",
      "Using incorrect units instead of joules.",
    ],
    applications: [
      "Machine and mechanical system analysis.",
      "Energy transfer calculations.",
      "Physics experiments involving forces and motion.",
    ],
    relatedFormulas: [
      "kinetic-energy",
      "power",
      "newtons-second-law",
      "momentum",
    ],
    relatedCalculators: [
      "/calculators/work-calculator",
      "/calculators/force-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    units: [
      "Work: Joules (J)",
      "Force: Newton (N)",
      "Displacement: meters (m)",
      "Angle: degrees or radians",
    ],
    whenToUse:
      "Use this formula when calculating energy transferred by a force that causes an object to move through a displacement.",
    rearranged: [
      "F = W / (d cos θ)",
      "d = W / (F cos θ)",
    ],
    calculatorHref: "/calculators/work-calculator",
  },
  {
    slug: "power",
    name: "Power",
    equation: "P = W ÷ t",
    description: "Measures how quickly work is done or energy is transferred.",
    category: "Physics",
    variables: ["P = power", "W = work", "t = time"],
    explanation:
      "Power describes the rate at which work is completed or energy is transferred. A higher power value means the same amount of work is done in less time.",
    example:
      "If 200 joules of work are completed in 10 seconds, the power is 200 ÷ 10 = 20 watts.",
    commonMistakes: [
      "Confusing power with total work or energy.",
      "Using incorrect time units.",
      "Forgetting that power measures a rate.",
    ],
    applications: [
      "Electrical and mechanical system analysis.",
      "Comparing machine performance.",
      "Energy efficiency calculations.",
    ],
    relatedFormulas: [
      "work",
      "kinetic-energy",
      "newtons-second-law",
    ],
    relatedCalculators: [
      "/calculators/power-calculator",
      "/calculators/work-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    units: [
      "Power: Watt (W)",
      "Work/Energy: Joule (J)",
      "Time: seconds (s)",
    ],
    whenToUse:
      "Use this formula when calculating how quickly work is completed or how fast energy is transferred over time.",
    rearranged: [
      "W = P × t",
      "t = W / P",
    ],
    calculatorHref: "/calculators/power-calculator",
  },
  {
    slug: "density",
    name: "Density",
    equation: "ρ = m ÷ V",
    description: "Relates the mass of a substance to its volume.",
    category: "Physics",
    variables: ["ρ = density", "m = mass", "V = volume"],
    explanation:
      "Density describes how much mass is contained in a given volume. It helps compare how tightly matter is packed in different substances.",
    example:
      "A substance with a mass of 200 g and volume of 50 cm³ has a density of 200 ÷ 50 = 4 g/cm³.",
    commonMistakes: [
      "Mixing mass and volume units without conversion.",
      "Confusing density with weight.",
      "Using the wrong volume measurement.",
    ],
    applications: [
      "Identifying unknown materials.",
      "Chemistry and laboratory measurements.",
      "Calculating mass or volume from known density.",
    ],
    relatedFormulas: [
      "weight",
      "pressure",
      "ideal-gas-law",
    ],
    relatedCalculators: [
      "/calculators/density-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    calculatorHref: "/calculators/density-calculator",
  },
  {
    slug: "pressure",
    name: "Pressure",
    equation: "P = F ÷ A",
    description: "Calculates force distributed over a surface area.",
    category: "Physics",
    variables: ["P = pressure", "F = normal force", "A = area"],
    explanation:
      "Pressure describes how much force is applied over a given area. The same force creates higher pressure when applied over a smaller area.",
    example:
      "A 100 N force applied over 5 m² creates pressure of 100 ÷ 5 = 20 Pa.",
    commonMistakes: [
      "Confusing pressure with force.",
      "Using incorrect area units.",
      "Forgetting that pressure decreases when area increases.",
    ],
    applications: [
      "Fluid and gas pressure calculations.",
      "Engineering and mechanical systems.",
      "Laboratory measurements involving force distribution.",
    ],
    relatedFormulas: [
      "density",
      "newtons-second-law",
      "ideal-gas-law",
    ],
    relatedCalculators: [
      "/calculators/pressure-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    calculatorHref: "/calculators/pressure-calculator",
  },
  {
    slug: "ohms-law",
    name: "Ohm's Law",
    equation: "V = I × R",
    description: "Connects voltage, current, and electrical resistance.",
    category: "Physics",
    variables: ["V = voltage", "I = current", "R = resistance"],
    explanation:
      "Ohm's Law describes the relationship between voltage, current, and resistance in an electrical circuit. It shows how current changes when voltage or resistance changes.",
    example:
      "A circuit with 12 volts and 4 ohms of resistance has a current of 12 ÷ 4 = 3 amperes.",
    commonMistakes: [
      "Mixing voltage, current, and resistance values.",
      "Using incorrect electrical units.",
      "Assuming resistance stays constant in every component.",
    ],
    applications: [
      "Designing and analyzing electrical circuits.",
      "Calculating current flow in electronics.",
      "Electrical laboratory experiments.",
    ],
    relatedFormulas: [
      "power",
      "newtons-second-law",
      "pressure",
    ],
    relatedCalculators: [
      "/calculators/ohms-law-calculator",
      "/calculators/power-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    calculatorHref: "/calculators/ohms-law-calculator",
  },
  {
    slug: "wave-speed",
    name: "Wave Speed",
    equation: "v = f × λ",
    description: "Relates a wave's speed, frequency, and wavelength.",
    category: "Physics",
    variables: ["v = wave speed", "f = frequency", "λ = wavelength"],
    explanation:
      "The wave speed formula describes how quickly a wave travels through a medium. Wave speed depends on the frequency of the wave and its wavelength.",
    example:
      "A wave with a frequency of 10 Hz and wavelength of 2 m travels at 10 × 2 = 20 m/s.",
    commonMistakes: [
      "Confusing frequency with wavelength.",
      "Using incorrect units for wavelength or speed.",
      "Assuming all waves travel at the same speed in every medium.",
    ],
    applications: [
      "Studying sound and light waves.",
      "Physics experiments involving wave motion.",
      "Analyzing communication and signal systems.",
    ],
    relatedFormulas: [
      "specific-heat",
      "kinetic-energy",
      "power",
    ],
    relatedCalculators: [
      "/calculators/wave-speed-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    calculatorHref: "/calculators/wave-speed-calculator",
  },
  {
    slug: "specific-heat",
    name: "Specific Heat",
    equation: "Q = m × c × ΔT",
    description: "Calculates heat transferred during a temperature change.",
    category: "Physics",
    variables: ["Q = heat", "m = mass", "c = specific heat capacity", "ΔT = temperature change"],
    explanation:
      "The specific heat formula calculates the amount of heat energy required to change the temperature of a substance. It depends on the substance's mass, specific heat capacity, and temperature change.",
    example:
      "Heating 2 kg of a material with specific heat capacity 500 J/kg·°C by 10°C requires 2 × 500 × 10 = 10000 J of heat.",
    commonMistakes: [
      "Using incorrect specific heat values for materials.",
      "Mixing temperature units.",
      "Forgetting that mass affects the required heat energy.",
    ],
    applications: [
      "Thermal engineering calculations.",
      "Laboratory heat transfer experiments.",
      "Studying temperature changes in materials.",
    ],
    relatedFormulas: [
      "wave-speed",
      "power",
      "density",
    ],
    relatedCalculators: [
      "/calculators/specific-heat-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    calculatorHref: "/calculators/specific-heat-calculator",
  },
  {
    slug: "molarity",
    name: "Molarity",
    equation: "M = n ÷ V",
    description: "Expresses solution concentration as moles per liter.",
    category: "Chemistry",
    variables: ["M = molarity", "n = moles of solute", "V = solution volume in liters"],
    explanation:
      "Molarity measures the concentration of a solution by showing how many moles of solute are present in one liter of solution.",
    example:
      "A solution containing 2 moles of solute in 4 liters of solution has a molarity of 2 ÷ 4 = 0.5 M.",
    commonMistakes: [
      "Using milliliters instead of liters without conversion.",
      "Confusing moles of solute with mass of solute.",
      "Using solvent volume instead of total solution volume.",
    ],
    applications: [
      "Preparing laboratory solutions.",
      "Chemical reaction calculations.",
      "Determining solution concentrations in experiments.",
    ],
    relatedFormulas: [
      "molality",
      "dilution",
      "mole-fraction",
      "ideal-gas-law",
    ],
    relatedCalculators: [
      "/calculators/molarity-calculator",
      "/calculators/dilution-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    calculatorHref: "/calculators/molarity-calculator",
  },
  {
    slug: "molality",
    name: "Molality",
    equation: "m = n ÷ kg solvent",
    description: "Expresses concentration as moles per kilogram of solvent.",
    category: "Chemistry",
    variables: ["m = molality", "n = moles of solute", "kg solvent = solvent mass"],
    explanation:
      "Molality describes the concentration of a solution by comparing the number of moles of solute to the mass of the solvent. Unlike molarity, it depends on solvent mass rather than solution volume.",
    example:
      "A solution containing 2 moles of solute dissolved in 4 kg of solvent has a molality of 2 ÷ 4 = 0.5 m.",
    commonMistakes: [
      "Using solution volume instead of solvent mass.",
      "Forgetting to convert grams of solvent into kilograms.",
      "Confusing molality with molarity.",
    ],
    applications: [
      "Calculating concentration changes with temperature.",
      "Studying colligative properties of solutions.",
      "Advanced chemistry laboratory calculations.",
    ],
    relatedFormulas: [
      "molarity",
      "dilution",
      "mole-fraction",
      "percent-yield",
    ],
    relatedCalculators: [
      "/calculators/molality-calculator",
      "/calculators/molarity-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    calculatorHref: "/calculators/molality-calculator",
  },
  {
    slug: "dilution",
    name: "Solution Dilution",
    equation: "C₁V₁ = C₂V₂",
    description: "Relates concentration and volume before and after dilution.",
    category: "Chemistry",
    variables: ["C = concentration", "V = volume", "1 = initial", "2 = final"],
    explanation:
      "The dilution formula describes how the concentration of a solution changes when more solvent is added. The amount of dissolved solute remains constant while the solution volume increases.",
    example:
      "If 100 mL of a 2 M solution is diluted to 500 mL, the final concentration is (2 × 100) ÷ 500 = 0.4 M.",
    commonMistakes: [
      "Mixing initial and final concentration values.",
      "Using inconsistent volume units.",
      "Assuming the amount of solute changes during dilution.",
    ],
    applications: [
      "Preparing laboratory solutions.",
      "Creating standard chemical concentrations.",
      "Analytical chemistry experiments.",
    ],
    relatedFormulas: [
      "molarity",
      "molality",
      "percent-yield",
      "mole-fraction",
    ],
    relatedCalculators: [
      "/calculators/dilution-calculator",
      "/calculators/molarity-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    calculatorHref: "/calculators/dilution-calculator",
  },
  {
    slug: "ideal-gas-law",
    name: "Ideal Gas Law",
    equation: "PV = nRT",
    description: "Relates pressure, volume, amount, and temperature of an ideal gas.",
    category: "Chemistry",
    variables: ["P = pressure", "V = volume", "n = moles", "R = gas constant", "T = temperature"],
    explanation:
      "The Ideal Gas Law describes the relationship between pressure, volume, temperature, and amount of gas. It is used to predict how an ideal gas behaves under different conditions.",
    example:
      "A gas with 1 mole at constant temperature can be analyzed by using pressure, volume, and the gas constant in PV = nRT.",
    commonMistakes: [
      "Using temperature in Celsius instead of Kelvin.",
      "Using inconsistent pressure or volume units.",
      "Confusing moles with mass of gas.",
    ],
    applications: [
      "Gas behavior calculations in chemistry.",
      "Laboratory gas experiments.",
      "Predicting changes in pressure, volume, or temperature.",
    ],
    relatedFormulas: [
      "pressure",
      "density",
      "molarity",
      "mole-fraction",
    ],
    relatedCalculators: [
      "/calculators/ideal-gas-law-calculator",
      "/calculators/pressure-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    calculatorHref: "/calculators/ideal-gas-law-calculator",
  },
  {
    slug: "ph",
    name: "pH",
    equation: "pH = −log₁₀[H⁺]",
    description: "Calculates acidity from the hydrogen ion concentration.",
    category: "Chemistry",
    variables: ["pH = acidity scale value", "[H⁺] = hydrogen ion concentration"],
    explanation:
      "The pH formula measures how acidic or basic a solution is by relating pH to the concentration of hydrogen ions. Lower pH values indicate higher acidity, while higher values indicate greater alkalinity.",
    example:
      "If the hydrogen ion concentration is 1 × 10⁻³ M, the pH is −log₁₀(10⁻³) = 3.",
    commonMistakes: [
      "Using the wrong hydrogen ion concentration value.",
      "Confusing pH with concentration directly.",
      "Forgetting that the pH scale is logarithmic.",
    ],
    applications: [
      "Acid-base chemistry experiments.",
      "Water quality testing.",
      "Laboratory solution preparation.",
    ],
    relatedFormulas: [
      "molarity",
      "molality",
      "dilution",
      "percent-yield",
    ],
    relatedCalculators: [
      "/calculators/ph-calculator",
      "/calculators/molarity-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    calculatorHref: "/calculators/ph-calculator",
  },
  {
    slug: "percent-yield",
    name: "Percent Yield",
    equation: "% yield = actual ÷ theoretical × 100",
    description: "Compares the measured product yield with the theoretical yield.",
    category: "Chemistry",
    variables: ["actual = measured yield", "theoretical = predicted maximum yield"],
    explanation:
      "Percent yield measures the efficiency of a chemical reaction by comparing the actual amount of product obtained with the maximum theoretical amount predicted by calculations.",
    example:
      "If a reaction theoretically produces 10 g of product but the experiment produces 8 g, the percent yield is (8 ÷ 10) × 100 = 80%.",
    commonMistakes: [
      "Swapping actual yield and theoretical yield values.",
      "Using inconsistent measurement units.",
      "Expecting percent yield to always equal 100%.",
    ],
    applications: [
      "Evaluating efficiency of chemical reactions.",
      "Laboratory experiment analysis.",
      "Industrial chemical production calculations.",
    ],
    relatedFormulas: [
      "molarity",
      "molality",
      "dilution",
      "mass-to-moles",
    ],
    relatedCalculators: [
      "/calculators/percent-yield-calculator",
      "/calculators/molarity-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    calculatorHref: "/calculators/percent-yield-calculator",
  },
  {
    slug: "mass-to-moles",
    name: "Mass to Moles",
    equation: "n = m ÷ M",
    description: "Converts sample mass to amount of substance in moles.",
    category: "Chemistry",
    variables: ["n = moles", "m = sample mass", "M = molar mass"],
    explanation:
      "The mass to moles formula converts the measured mass of a substance into the amount of substance in moles. It uses the molar mass as the conversion factor.",
    example:
      "For 18 g of water with a molar mass of 18 g/mol, the number of moles is 18 ÷ 18 = 1 mol.",
    commonMistakes: [
      "Using the wrong molar mass value.",
      "Confusing grams with moles.",
      "Using incorrect mass units.",
    ],
    applications: [
      "Chemical reaction calculations.",
      "Stoichiometry problems.",
      "Laboratory substance measurements.",
    ],
    relatedFormulas: [
      "percent-yield",
      "molarity",
      "molality",
      "mole-fraction",
    ],
    relatedCalculators: [
      "/calculators/mass-moles-calculator",
      "/calculators/molarity-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    calculatorHref: "/calculators/mass-moles-calculator",
  },
  {
    slug: "mole-fraction",
    name: "Mole Fraction",
    equation: "Xᵢ = nᵢ ÷ nₜₒₜₐₗ",
    description: "Finds a component's fraction of the total amount in a mixture.",
    category: "Chemistry",
    variables: ["Xᵢ = mole fraction", "nᵢ = component moles", "nₜₒₜₐₗ = total moles"],
    explanation:
      "Mole fraction represents the ratio of the number of moles of one component to the total number of moles in a mixture. It describes the relative amount of each substance present.",
    example:
      "A mixture containing 2 moles of oxygen and 8 total moles has an oxygen mole fraction of 2 ÷ 8 = 0.25.",
    commonMistakes: [
      "Using mass instead of moles.",
      "Forgetting to include all components in total moles.",
      "Confusing mole fraction with molarity.",
    ],
    applications: [
      "Analyzing gas mixtures.",
      "Solution composition calculations.",
      "Chemical mixture analysis.",
    ],
    relatedFormulas: [
      "molarity",
      "molality",
      "mass-to-moles",
      "ideal-gas-law",
    ],
    relatedCalculators: [
      "/calculators/mole-fraction-calculator",
      "/calculators/molarity-calculator",
    ],
    relatedGuides: [
      "/scientific-method/experimental-design",
    ],
    calculatorHref: "/calculators/mole-fraction-calculator",
  },
  {
    slug: "percent-error",
    name: "Percent Error",
    equation: "% error = |experimental − accepted| ÷ |accepted| × 100",
    description: "Compares an experimental result with an accepted reference value.",
    category: "Laboratory",
    variables: ["experimental = measured value", "accepted = reference value"],
    explanation:
      "Percent error measures how far an experimental result differs from an accepted or theoretical value. It helps evaluate the accuracy of measurements and experiments.",
    example:
      "If the accepted value is 50 and the experimental value is 48, the percent error is |48 − 50| ÷ 50 × 100 = 4%.",
    commonMistakes: [
      "Using the experimental value as the denominator.",
      "Ignoring the absolute value difference.",
      "Mixing accepted and measured values.",
    ],
    applications: [
      "Evaluating laboratory measurement accuracy.",
      "Analyzing experimental results.",
      "Comparing observed values with standards.",
    ],
    relatedFormulas: [
      "percent-difference",
      "percent-yield",
      "arithmetic-mean",
      "sample-standard-deviation",
    ],
    relatedCalculators: [
      "/calculators/percent-error-calculator",
      "/calculators/percent-difference-calculator",
    ],
    relatedGuides: [
      "/scientific-method/analyze-experimental-results",
    ],
    calculatorHref: "/calculators/percent-error-calculator",
  },
  {
    slug: "percent-difference",
    name: "Percent Difference",
    equation: "% difference = |A − B| ÷ ((|A| + |B|) ÷ 2) × 100",
    description: "Compares two experimental values when neither is an accepted value.",
    category: "Laboratory",
    variables: ["A = first value", "B = second value"],
    explanation:
      "Percent difference compares two measured values when there is no known accepted or theoretical value. It shows the relative difference between the two measurements.",
    example:
      "If two measurements are 45 and 50, the percent difference is |45 − 50| ÷ ((45 + 50) ÷ 2) × 100 = 10.53%.",
    commonMistakes: [
      "Using an accepted value instead of the average of both values.",
      "Forgetting to calculate the absolute difference.",
      "Using inconsistent measurement units.",
    ],
    applications: [
      "Comparing repeated laboratory measurements.",
      "Evaluating agreement between experimental results.",
      "Analyzing measurement consistency.",
    ],
    relatedFormulas: [
      "percent-error",
      "arithmetic-mean",
      "sample-standard-deviation",
      "uncertainty-propagation",
    ],
    relatedCalculators: [
      "/calculators/percent-difference-calculator",
      "/calculators/percent-error-calculator",
    ],
    relatedGuides: [
      "/scientific-method/analyze-experimental-results",
    ],
    calculatorHref: "/calculators/percent-difference-calculator",
  },
  {
    slug: "arithmetic-mean",
    name: "Arithmetic Mean",
    equation: "x̄ = Σx ÷ n",
    description: "Calculates the average of a set of observations.",
    category: "Laboratory",
    variables: ["x̄ = mean", "Σx = sum of values", "n = number of values"],
    explanation:
      "The arithmetic mean calculates the average value of a set of measurements by dividing the total sum of values by the number of observations. It is commonly used to represent a typical result from repeated measurements.",
    example:
      "For values 10, 15, and 20, the arithmetic mean is (10 + 15 + 20) ÷ 3 = 15.",
    commonMistakes: [
      "Forgetting to include all data values.",
      "Dividing by the wrong number of observations.",
      "Adding values incorrectly before calculating the average.",
    ],
    applications: [
      "Analyzing repeated laboratory measurements.",
      "Summarizing experimental data.",
      "Calculating average scientific observations.",
    ],
    relatedFormulas: [
      "percent-error",
      "percent-difference",
      "sample-standard-deviation",
      "uncertainty-propagation",
    ],
    relatedCalculators: [
      "/calculators/mean-median-mode-calculator",
      "/calculators/standard-deviation-calculator",
    ],
    relatedGuides: [
      "/scientific-method/analyze-experimental-results",
    ],
    calculatorHref: "/calculators/mean-median-mode-calculator",
  },
  {
    slug: "sample-standard-deviation",
    name: "Sample Standard Deviation",
    equation: "s = √(Σ(xᵢ − x̄)² ÷ (n − 1))",
    description: "Measures the spread of sample observations around their mean.",
    category: "Laboratory",
    variables: ["s = sample standard deviation", "xᵢ = each value", "x̄ = sample mean", "n = sample size"],
    explanation:
      "Sample standard deviation measures how spread out a set of sample measurements are around their average value. It helps describe the variability and consistency of experimental data.",
    example:
      "For sample values 4, 6, and 8, the standard deviation shows how much the measurements vary from their mean value of 6.",
    commonMistakes: [
      "Using population standard deviation when working with a sample.",
      "Dividing by n instead of n − 1 for sample data.",
      "Calculating deviations from the wrong mean value.",
    ],
    applications: [
      "Analyzing experimental measurement variation.",
      "Evaluating precision of laboratory results.",
      "Studying reliability of collected data.",
    ],
    relatedFormulas: [
      "arithmetic-mean",
      "percent-error",
      "percent-difference",
      "coefficient-of-variation",
    ],
    relatedCalculators: [
      "/calculators/standard-deviation-calculator",
      "/calculators/coefficient-variation-calculator",
    ],
    relatedGuides: [
      "/scientific-method/analyze-experimental-results",
    ],
    calculatorHref: "/calculators/standard-deviation-calculator",
  },
  {
    slug: "coefficient-of-variation",
    name: "Coefficient of Variation",
    equation: "CV = s ÷ x̄ × 100",
    description: "Expresses variability relative to the mean as a percentage.",
    category: "Laboratory",
    variables: ["CV = coefficient of variation", "s = standard deviation", "x̄ = mean"],
    explanation:
      "The coefficient of variation compares the standard deviation to the mean value and expresses variability as a percentage. It is useful for comparing the relative spread of different datasets.",
    example:
      "If the standard deviation is 5 and the mean is 50, the coefficient of variation is (5 ÷ 50) × 100 = 10%.",
    commonMistakes: [
      "Using the wrong mean value.",
      "Forgetting to multiply by 100 to convert to percentage.",
      "Comparing datasets with inappropriate or zero means.",
    ],
    applications: [
      "Comparing precision between experiments.",
      "Analyzing variability in scientific measurements.",
      "Evaluating consistency of laboratory data.",
    ],
    relatedFormulas: [
      "sample-standard-deviation",
      "arithmetic-mean",
      "percent-error",
      "percent-difference",
    ],
    relatedCalculators: [
      "/calculators/coefficient-variation-calculator",
      "/calculators/standard-deviation-calculator",
    ],
    relatedGuides: [
      "/scientific-method/analyze-experimental-results",
    ],
    calculatorHref: "/calculators/coefficient-variation-calculator",
  },
  {
    slug: "relative-uncertainty",
    name: "Relative Uncertainty",
    equation: "relative uncertainty = absolute uncertainty ÷ |measured value|",
    description: "Shows measurement uncertainty relative to the measured magnitude.",
    category: "Laboratory",
    variables: ["absolute uncertainty = uncertainty in original units", "measured value = reported result"],
    explanation:
      "Relative uncertainty expresses the size of measurement uncertainty compared with the measured value. It helps evaluate the precision of measurements regardless of the original units.",
    example:
      "If a measurement is 50 cm with an uncertainty of 2 cm, the relative uncertainty is 2 ÷ 50 = 0.04.",
    commonMistakes: [
      "Using the wrong measured value as the denominator.",
      "Confusing absolute uncertainty with relative uncertainty.",
      "Forgetting to keep units consistent.",
    ],
    applications: [
      "Evaluating measurement precision.",
      "Reporting scientific experimental results.",
      "Comparing uncertainty between different measurements.",
    ],
    relatedFormulas: [
      "sample-standard-deviation",
      "coefficient-of-variation",
      "percent-error",
      "percent-difference",
    ],
    relatedCalculators: [
      "/calculators/measurement-uncertainty-calculator",
      "/calculators/standard-deviation-calculator",
    ],
    relatedGuides: [
      "/scientific-method/analyze-experimental-results",
    ],
    calculatorHref: "/calculators/measurement-uncertainty-calculator",
  },
  {
    slug: "rate-of-change",
    name: "Average Rate of Change",
    equation: "rate = (y₂ − y₁) ÷ (x₂ − x₁)",
    description: "Calculates the average change in one variable per unit change in another.",
    category: "Laboratory",
    variables: ["y = dependent variable", "x = independent variable"],
    explanation:
      "Average rate of change measures how much one variable changes compared with another variable over an interval. It describes the overall trend between two points.",
    example:
      "If a value changes from 10 to 30 while the input changes from 2 to 6, the average rate of change is (30 − 10) ÷ (6 − 2) = 5.",
    commonMistakes: [
      "Subtracting values in the wrong order.",
      "Using inconsistent units for variables.",
      "Confusing average rate of change with instantaneous rate.",
    ],
    applications: [
      "Analyzing experimental trends.",
      "Studying changes in scientific measurements.",
      "Comparing variable relationships.",
    ],
    relatedFormulas: [
      "linear-regression",
      "arithmetic-mean",
      "percent-difference",
      "percent-error",
    ],
    relatedCalculators: [
      "/calculators/rate-of-change-calculator",
      "/calculators/linear-regression-calculator",
    ],
    relatedGuides: [
      "/scientific-method/analyze-experimental-results",
    ],
    calculatorHref: "/calculators/rate-of-change-calculator",
  },
  {
    slug: "linear-regression",
    name: "Linear Regression",
    equation: "y = mx + b",
    description: "Models a straight-line relationship between two variables.",
    category: "Laboratory",
    variables: ["m = slope", "b = y-intercept", "x = input", "y = predicted output"],
    explanation:
      "Linear regression finds the best-fitting straight line that represents the relationship between two variables. It is commonly used to identify trends and make predictions from experimental data.",
    example:
      "For a line with slope 2 and y-intercept 3, the predicted value at x = 5 is y = (2 × 5) + 3 = 13.",
    commonMistakes: [
      "Confusing slope with the y-intercept.",
      "Using unrelated variables in the regression model.",
      "Assuming correlation always proves causation.",
    ],
    applications: [
      "Analyzing experimental data trends.",
      "Predicting values from measured observations.",
      "Creating scientific models from datasets.",
    ],
    relatedFormulas: [
      "rate-of-change",
      "arithmetic-mean",
      "sample-standard-deviation",
      "coefficient-of-variation",
    ],
    relatedCalculators: [
      "/calculators/linear-regression-calculator",
      "/calculators/rate-of-change-calculator",
    ],
    relatedGuides: [
      "/scientific-method/analyze-experimental-results",
    ],
    calculatorHref: "/calculators/linear-regression-calculator",
  },

  {
    slug: "velocity-formula",
    name: "Velocity Formula",
    equation: "v = d / t",
    description: "Calculates velocity using displacement divided by time.",
    category: "Physics",
    subCategory: "Kinematics",
    keywords: [
      "velocity equation",
      "physics velocity formula",
      "calculate velocity",
    ],
    variables: [
      "v = velocity",
      "d = displacement",
      "t = time",
    ],
    relatedCalculators: [
      "/calculators/average-velocity-calculator",
      "/calculators/kinematic-equations-calculator",
      "/calculators/average-speed-calculator",
    ],
    calculatorHref: "/calculators/average-velocity-calculator",
    applications: [
      "Motion analysis.",
      "Vehicle speed calculations.",
      "Physics experiments.",
    ],
  },

  {
    slug: "average-speed-formula",
    name: "Average Speed Formula",
    equation: "Average Speed = Total Distance / Total Time",
    description: "Calculates average speed from total distance and total time.",
    category: "Physics",
    subCategory: "Kinematics",
    keywords: [
      "average speed equation",
      "speed formula",
    ],
    variables: [
      "distance = total distance",
      "time = total time",
    ],
    relatedCalculators: [
      "/calculators/average-speed-calculator",
      "/calculators/distance-calculator",
    ],
    calculatorHref: "/calculators/average-speed-calculator",
  },

  {
    slug: "acceleration-formula",
    name: "Acceleration Formula",
    equation: "a = Δv / t",
    description: "Calculates acceleration from change in velocity over time.",
    category: "Physics",
    subCategory: "Kinematics",
    keywords: [
      "acceleration equation",
      "physics acceleration formula",
    ],
    variables: [
      "a = acceleration",
      "Δv = change in velocity",
      "t = time",
    ],
    units: [
      "Acceleration: meters per second squared (m/s²)",
      "Velocity change: meters per second (m/s)",
      "Time: seconds (s)",
    ],
    whenToUse:
      "Use this formula when calculating how quickly an object's velocity changes over a period of time.",
    rearranged: [
      "Δv = a × t",
      "t = Δv / a",
    ],
    relatedCalculators: [
      "/calculators/acceleration-calculator",
      "/calculators/kinematic-equations-calculator",
    ],
    calculatorHref: "/calculators/acceleration-calculator",
  },

  {
    slug: "average-velocity-formula",
    name: "Average Velocity Formula",
    equation: "v_avg = Δx / Δt",
    description: "Calculates average velocity using displacement divided by elapsed time.",
    category: "Physics",
    subCategory: "Kinematics",
    keywords: [
      "average velocity equation",
      "average velocity formula",
      "physics motion formula",
    ],
    variables: [
      "v_avg = average velocity",
      "Δx = displacement",
      "Δt = change in time",
    ],
    units: [
      "Average Velocity: meters per second (m/s)",
      "Displacement: meters (m)",
      "Time: seconds (s)",
    ],
    whenToUse:
      "Use this formula when finding the overall velocity of an object by dividing total displacement by the total time interval.",
    rearranged: [
      "Δx = v_avg × Δt",
      "Δt = Δx / v_avg",
    ],
    relatedCalculators: [
      "/calculators/average-velocity-calculator",
      "/calculators/displacement-calculator",
    ],
    calculatorHref: "/calculators/average-velocity-calculator",
  },

  {
    slug: "distance-formula",
    name: "Distance Formula",
    equation: "d = v × t",
    description: "Calculates distance traveled using velocity and time.",
    category: "Physics",
    subCategory: "Kinematics",
    keywords: [
      "distance equation",
      "distance formula physics",
    ],
    variables: [
      "d = distance",
      "v = velocity",
      "t = time",
    ],
    units: [
      "Distance: meters (m)",
      "Velocity: meters per second (m/s)",
      "Time: seconds (s)",
    ],
    whenToUse:
      "Use this formula when calculating the distance traveled by an object when velocity and time are known.",
    rearranged: [
      "v = d / t",
      "t = d / v",
    ],
    relatedCalculators: [
      "/calculators/distance-calculator",
      "/calculators/average-speed-calculator",
    ],
    calculatorHref: "/calculators/distance-calculator",
  },

  {
    slug: "displacement-formula",
    name: "Displacement Formula",
    equation: "Δx = x₂ - x₁",
    description: "Calculates the change in position between two points.",
    category: "Physics",
    subCategory: "Kinematics",
    keywords: [
      "displacement equation",
      "change in position formula",
    ],
    variables: [
      "Δx = displacement",
      "x₂ = final position",
      "x₁ = initial position",
    ],
    units: [
      "Displacement: meters (m)",
      "Final position: meters (m)",
      "Initial position: meters (m)",
    ],
    whenToUse:
      "Use this formula when calculating the change in position of an object between an initial and final location.",
    rearranged: [
      "x₂ = Δx + x₁",
      "x₁ = x₂ - Δx",
    ],
    relatedCalculators: [
      "/calculators/displacement-calculator",
      "/calculators/kinematic-equations-calculator",
    ],
    calculatorHref: "/calculators/displacement-calculator",
  },

  {
    slug: "final-velocity-formula",
    name: "Final Velocity Formula",
    equation: "v = u + at",
    description: "Calculates final velocity using initial velocity, acceleration, and time.",
    category: "Physics",
    subCategory: "Kinematics",
    keywords: [
      "final velocity equation",
      "first kinematic equation",
      "velocity after acceleration",
    ],
    variables: [
      "v = final velocity",
      "u = initial velocity",
      "a = acceleration",
      "t = time",
    ],
    units: [
      "Velocity: meters per second (m/s)",
      "Acceleration: meters per second squared (m/s²)",
      "Time: seconds (s)",
    ],
    whenToUse:
      "Use this formula to find final velocity when acceleration, initial velocity, and time are known.",
    rearranged: [
      "u = v - at",
      "a = (v - u) / t",
      "t = (v - u) / a",
    ],
    relatedCalculators: [
      "/calculators/kinematic-equations-calculator",
    ],
    calculatorHref: "/calculators/kinematic-equations-calculator",
  },

  {
    slug: "time-formula",
    name: "Time Formula",
    equation: "t = (v - u) / a",
    description: "Calculates time taken when velocity changes under constant acceleration.",
    category: "Physics",
    subCategory: "Kinematics",
    keywords: [
      "time equation physics",
      "motion time formula",
    ],
    variables: [
      "t = time",
      "v = final velocity",
      "u = initial velocity",
      "a = acceleration",
    ],
    units: [
      "Time: seconds (s)",
      "Velocity: meters per second (m/s)",
      "Acceleration: meters per second squared (m/s²)",
    ],
    whenToUse:
      "Use this formula when finding the time required for an object's velocity to change under constant acceleration.",
    rearranged: [
      "v = u + at",
      "u = v - at",
      "a = (v - u) / t",
    ],
    relatedCalculators: [
      "/calculators/kinematic-equations-calculator",
      "/calculators/acceleration-calculator",
    ],
    calculatorHref: "/calculators/kinematic-equations-calculator",
  },

  {
    slug: "kinematic-equations-formula",
    name: "Kinematic Equations Formula",
    equation: "v² = u² + 2as",
    description: "Relates velocity, acceleration, and displacement for motion with constant acceleration.",
    category: "Physics",
    subCategory: "Kinematics",
    keywords: [
      "kinematic equations",
      "equations of motion",
      "physics motion formulas",
    ],
    variables: [
      "v = final velocity",
      "u = initial velocity",
      "a = acceleration",
      "s = displacement",
    ],
    units: [
      "Velocity: meters per second (m/s)",
      "Acceleration: meters per second squared (m/s²)",
      "Displacement: meters (m)",
    ],
    whenToUse:
      "Use this formula when analyzing motion with constant acceleration and when time is not directly required in the calculation.",
    rearranged: [
      "u² = v² - 2as",
      "a = (v² - u²) / 2s",
      "s = (v² - u²) / 2a",
    ],
    relatedCalculators: [
      "/calculators/kinematic-equations-calculator",
      "/calculators/acceleration-calculator",
    ],
    calculatorHref: "/calculators/kinematic-equations-calculator",
  },

  {
    slug: "projectile-motion-formula",
    name: "Projectile Motion Formula",
    equation: "x = v₀t cos(θ), y = v₀t sin(θ) - ½gt²",
    description: "Describes the horizontal and vertical motion of an object launched at an angle.",
    category: "Physics",
    subCategory: "Kinematics",
    keywords: [
      "projectile motion equation",
      "projectile formula physics",
      "trajectory calculation",
    ],
    variables: [
      "v₀ = initial velocity",
      "t = time",
      "θ = launch angle",
      "g = gravitational acceleration",
    ],
    units: [
      "Initial Velocity: meters per second (m/s)",
      "Time: seconds (s)",
      "Launch Angle: degrees (°) or radians",
      "Gravitational Acceleration: meters per second squared (m/s²)",
    ],
    whenToUse:
      "Use this formula when analyzing the horizontal and vertical motion of an object launched at an angle under constant gravitational acceleration.",
    rearranged: [
      "x = v₀t cos(θ)",
      "y = v₀t sin(θ) - ½gt²",
    ],
    relatedCalculators: [
      "/calculators/projectile-motion-calculator",
      "/calculators/kinematic-equations-calculator",
    ],
    calculatorHref: "/calculators/projectile-motion-calculator",
  },

  {
    slug: "free-fall-formula",
    name: "Free Fall Formula",
    equation: "d = ½gt²",
    description: "Calculates distance traveled by an object falling under gravity.",
    category: "Physics",
    subCategory: "Kinematics",
    keywords: [
      "free fall equation",
      "gravity formula",
      "falling object calculation",
    ],
    variables: [
      "d = distance",
      "g = gravitational acceleration",
      "t = time",
    ],
    units: [
      "Distance: meters (m)",
      "Gravitational Acceleration: meters per second squared (m/s²)",
      "Time: seconds (s)",
    ],
    whenToUse:
      "Use this formula when calculating the distance an object falls under gravity with no initial velocity and negligible air resistance.",
    rearranged: [
      "g = 2d / t²",
      "t = √(2d / g)",
    ],
    relatedCalculators: [
      "/calculators/free-fall-calculator",
      "/calculators/acceleration-due-to-gravity-calculator",
    ],
    calculatorHref: "/calculators/free-fall-calculator",
  },

  {
    slug: "centripetal-acceleration-formula",
    name: "Centripetal Acceleration Formula",
    equation: "aᶜ = v² / r",
    description: "Calculates acceleration toward the center of circular motion.",
    category: "Physics",
    subCategory: "Kinematics",
    keywords: [
      "centripetal acceleration equation",
      "circular motion formula",
    ],
    variables: [
      "aᶜ = centripetal acceleration",
      "v = velocity",
      "r = radius",
    ],
    units: [
      "Centripetal Acceleration: meters per second squared (m/s²)",
      "Velocity: meters per second (m/s)",
      "Radius: meters (m)",
    ],
    whenToUse:
      "Use this formula when calculating the acceleration directed toward the center of an object moving in a circular path.",
    rearranged: [
      "v = √(aᶜr)",
      "r = v² / aᶜ",
    ],
    relatedCalculators: [
      "/calculators/centripetal-acceleration-calculator",
      "/calculators/centripetal-force-calculator",
    ],
    calculatorHref: "/calculators/centripetal-acceleration-calculator",
  },

  {
    slug: "centripetal-force-formula",
    name: "Centripetal Force Formula",
    equation: "Fᶜ = mv² / r",
    description: "Calculates the force required to keep an object moving in a circular path.",
    category: "Physics",
    subCategory: "Circular Motion",
    keywords: [
      "centripetal force equation",
      "circular motion force formula",
      "centripetal force physics",
    ],
    variables: [
      "Fᶜ = centripetal force",
      "m = mass",
      "v = velocity",
      "r = radius",
    ],
    relatedCalculators: [
      "/calculators/centripetal-force-calculator",
      "/calculators/circular-velocity-calculator",
    ],
    units: [
      "Force: Newton (N)",
      "Mass: kilogram (kg)",
      "Velocity: meters per second (m/s)",
      "Radius: meters (m)",
    ],
    whenToUse:
      "Use this formula when calculating the inward force needed to keep an object moving along a circular path.",
    rearranged: [
      "m = Fᶜr / v²",
      "v = √(Fᶜr / m)",
      "r = mv² / Fᶜ",
    ],
    calculatorHref: "/calculators/centripetal-force-calculator",
  },

  {
    slug: "angular-velocity-formula",
    name: "Angular Velocity Formula",
    equation: "ω = θ / t",
    description: "Calculates angular velocity from angular displacement over time.",
    category: "Physics",
    subCategory: "Circular Motion",
    keywords: [
      "angular velocity equation",
      "angular speed formula",
      "circular motion angular velocity",
    ],
    variables: [
      "ω = angular velocity",
      "θ = angular displacement",
      "t = time",
    ],
    units: [
      "Angular Velocity: radians per second (rad/s)",
      "Angular Displacement: radians (rad)",
      "Time: seconds (s)",
    ],
    whenToUse:
      "Use this formula when calculating how quickly an object rotates around a fixed axis using angular displacement and time.",
    rearranged: [
      "θ = ω × t",
      "t = θ / ω",
    ],
    relatedCalculators: [
      "/calculators/angular-velocity-calculator",
      "/calculators/rotational-frequency-calculator",
    ],
    calculatorHref: "/calculators/angular-velocity-calculator",
  },

  {
    slug: "angular-frequency-formula",
    name: "Angular Frequency Formula",
    equation: "ω = 2πf",
    description: "Calculates angular frequency from rotational frequency in circular motion.",
    category: "Physics",
    subCategory: "Circular Motion",
    keywords: [
      "angular frequency equation",
      "angular velocity frequency formula",
      "circular motion frequency",
    ],
    variables: [
      "ω = angular frequency",
      "f = rotational frequency",
    ],
    units: [
      "Angular Frequency: radians per second (rad/s)",
      "Frequency: hertz (Hz)",
    ],
    whenToUse:
      "Use this formula when converting between rotational frequency and angular frequency in circular or periodic motion.",
    rearranged: [
      "f = ω / 2π",
    ],
    relatedCalculators: [
      "/calculators/rotational-frequency-calculator",
      "/calculators/rpm-calculator",
    ],
    calculatorHref: "/calculators/rotational-frequency-calculator",
  },

  {
    slug: "rotational-frequency-formula",
    name: "Rotational Frequency Formula",
    equation: "f = ω / 2π",
    description: "Calculates rotational frequency from angular frequency in circular motion.",
    category: "Physics",
    subCategory: "Circular Motion",
    keywords: [
      "rotational frequency equation",
      "rotation frequency formula",
      "angular velocity to frequency",
    ],
    variables: [
      "f = rotational frequency",
      "ω = angular frequency",
    ],
    units: [
      "Frequency: hertz (Hz)",
      "Angular Frequency: radians per second (rad/s)",
    ],
    whenToUse:
      "Use this formula when converting angular velocity or angular frequency into the number of rotations completed per second.",
    rearranged: [
      "ω = 2πf",
    ],
    relatedCalculators: [
      "/calculators/rotational-frequency-calculator",
      "/calculators/angular-velocity-calculator",
    ],
    calculatorHref: "/calculators/rotational-frequency-calculator",
  },

  {
    slug: "rpm-formula",
    name: "RPM Formula",
    equation: "RPM = 60f",
    description: "Calculates revolutions per minute from rotational frequency.",
    category: "Physics",
    subCategory: "Circular Motion",
    keywords: [
      "rpm formula",
      "revolutions per minute equation",
      "rotation speed calculation",
    ],
    variables: [
      "RPM = revolutions per minute",
      "f = rotational frequency",
    ],
    relatedCalculators: [
      "/calculators/rpm-calculator",
      "/calculators/rotational-frequency-calculator",
    ],
    units: [
      "RPM: revolutions per minute",
      "Frequency: hertz (Hz)",
    ],
    whenToUse:
      "Use this formula when converting rotational frequency into revolutions completed per minute.",
    rearranged: [
      "f = RPM / 60",
    ],
    calculatorHref: "/calculators/rpm-calculator",
  },

  {
    slug: "kinetic-energy-formula",
    name: "Kinetic Energy Formula",
    equation: "KE = ½mv²",
    description: "Calculates the energy of an object due to its motion.",
    category: "Physics",
    subCategory: "Energy and Work",
    keywords: [
      "kinetic energy equation",
      "kinetic energy formula physics",
      "motion energy calculation",
    ],
    variables: [
      "KE = kinetic energy",
      "m = mass",
      "v = velocity",
    ],
    relatedCalculators: [
      "/calculators/kinetic-energy-calculator",
      "/calculators/momentum-calculator",
    ],
    calculatorHref: "/calculators/kinetic-energy-calculator",

    relatedGuides: [
      "/guides/kinetic-energy-explained",
      "/guides/momentum-explained",
      "/guides/potential-energy-explained",
    ],
  },

  {
    slug: "gravitational-potential-energy-formula",
    name: "Gravitational Potential Energy Formula",
    equation: "PE = mgh",
    description: "Calculates stored energy due to an object's height in a gravitational field.",
    category: "Physics",
    subCategory: "Energy and Work",
    keywords: [
      "gravitational potential energy equation",
      "potential energy formula",
      "mgh formula",
    ],
    variables: [
      "PE = potential energy",
      "m = mass",
      "g = gravitational acceleration",
      "h = height",
    ],
    relatedCalculators: [
      "/calculators/gravitational-potential-energy-calculator",
      "/calculators/work-calculator",
    ],
    calculatorHref: "/calculators/gravitational-potential-energy-calculator",
  },

  {
    slug: "elastic-potential-energy-formula",
    name: "Elastic Potential Energy Formula",
    equation: "PE = ½kx²",
    description: "Calculates energy stored in a stretched or compressed elastic object.",
    category: "Physics",
    subCategory: "Energy and Work",
    keywords: [
      "elastic potential energy equation",
      "spring energy formula",
      "spring constant formula",
    ],
    variables: [
      "PE = elastic potential energy",
      "k = spring constant",
      "x = displacement",
    ],
    relatedCalculators: [
      "/calculators/elastic-potential-energy-calculator",
      "/calculators/hookes-law-calculator",
    ],
    calculatorHref: "/calculators/elastic-potential-energy-calculator",
  },

  {
    slug: "work-formula",
    name: "Work Formula",
    equation: "W = Fd cos(θ)",
    description: "Calculates work done by a force acting over a displacement.",
    category: "Physics",
    subCategory: "Energy and Work",
    keywords: [
      "work equation physics",
      "work formula",
      "force displacement formula",
    ],
    variables: [
      "W = work",
      "F = force",
      "d = displacement",
      "θ = angle between force and motion",
    ],
    relatedCalculators: [
      "/calculators/work-calculator",
      "/calculators/force-calculator",
    ],
    calculatorHref: "/calculators/work-calculator",
  },

  {
    slug: "power-formula",
    name: "Power Formula",
    equation: "P = W / t",
    description: "Calculates the rate at which work is completed.",
    category: "Physics",
    subCategory: "Energy and Work",
    keywords: [
      "power equation physics",
      "power formula",
      "work rate formula",
    ],
    variables: [
      "P = power",
      "W = work",
      "t = time",
    ],
    relatedCalculators: [
      "/calculators/power-calculator",
      "/calculators/work-calculator",
    ],
    calculatorHref: "/calculators/power-calculator",
  },

  {
    slug: "mechanical-energy-formula",
    name: "Mechanical Energy Formula",
    equation: "ME = KE + PE",
    description: "Calculates total mechanical energy as the sum of kinetic and potential energy.",
    category: "Physics",
    subCategory: "Energy and Work",
    keywords: [
      "mechanical energy equation",
      "total energy formula",
      "physics energy conservation",
    ],
    variables: [
      "ME = mechanical energy",
      "KE = kinetic energy",
      "PE = potential energy",
    ],
    relatedCalculators: [
      "/calculators/kinetic-energy-calculator",
      "/calculators/gravitational-potential-energy-calculator",
    ],
    calculatorHref: "/calculators/kinetic-energy-calculator",
  },

  {
    slug: "conservation-of-energy-formula",
    name: "Conservation of Energy Formula",
    equation: "E_total = KE + PE",
    description: "States that total energy remains constant while energy changes between forms.",
    category: "Physics",
    subCategory: "Energy and Work",
    keywords: [
      "conservation of energy equation",
      "energy conservation formula",
      "total energy physics",
    ],
    variables: [
      "E_total = total energy",
      "KE = kinetic energy",
      "PE = potential energy",
    ],
    relatedCalculators: [
      "/calculators/kinetic-energy-calculator",
      "/calculators/gravitational-potential-energy-calculator",
    ],
    calculatorHref: "/calculators/kinetic-energy-calculator",
  },

  {
    slug: "hookes-law-formula",
    name: "Hooke's Law Formula",
    equation: "F = -kx",
    description: "Calculates the restoring force produced by an elastic spring.",
    category: "Physics",
    subCategory: "Energy and Work",
    keywords: [
      "hookes law equation",
      "spring force formula",
      "elastic force equation",
    ],
    variables: [
      "F = spring force",
      "k = spring constant",
      "x = displacement",
    ],
    relatedCalculators: [
      "/calculators/hookes-law-calculator",
      "/calculators/elastic-potential-energy-calculator",
    ],
    calculatorHref: "/calculators/hookes-law-calculator",
  },

  {
    slug: "spring-force-formula",
    name: "Spring Force Formula",
    equation: "F = kx",
    description: "Calculates the force required to stretch or compress a spring.",
    category: "Physics",
    subCategory: "Energy and Work",
    keywords: [
      "spring force equation",
      "spring constant calculation",
    ],
    variables: [
      "F = force",
      "k = spring constant",
      "x = displacement",
    ],
    relatedCalculators: [
      "/calculators/hookes-law-calculator",
      "/calculators/elastic-potential-energy-calculator",
    ],
    calculatorHref: "/calculators/hookes-law-calculator",
  },

  {
    slug: "ohms-law-formula",
    name: "Ohm's Law Formula",
    equation: "V = IR",
    description: "Relates voltage, current, and resistance in an electrical circuit.",
    category: "Physics",
    subCategory: "Electricity and Magnetism",
    keywords: [
      "ohms law equation",
      "voltage current resistance formula",
      "electrical circuit formula",
    ],
    variables: [
      "V = voltage",
      "I = current",
      "R = resistance",
    ],
    units: [
      "Voltage: volts (V)",
      "Current: amperes (A)",
      "Resistance: ohms (Ω)",
    ],
    whenToUse:
      "Use this formula when analyzing electrical circuits to find voltage, current, or resistance when the other two values are known.",
    rearranged: [
      "I = V / R",
      "R = V / I",
    ],
    relatedCalculators: [
      "/calculators/ohms-law-calculator",
      "/calculators/power-calculator",
    ],
    calculatorHref: "/calculators/ohms-law-calculator",
  },

  {
    slug: "electric-power-formula",
    name: "Electric Power Formula",
    equation: "P = VI",
    description: "Calculates electrical power using voltage and current.",
    category: "Physics",
    subCategory: "Electricity and Magnetism",
    keywords: [
      "electric power equation",
      "electrical power formula",
      "power calculation physics",
    ],
    variables: [
      "P = power",
      "V = voltage",
      "I = current",
    ],
    units: [
      "Power: watts (W)",
      "Voltage: volts (V)",
      "Current: amperes (A)",
    ],
    whenToUse:
      "Use this formula when calculating electrical power consumed or delivered in a circuit using voltage and current.",
    rearranged: [
      "V = P / I",
      "I = P / V",
    ],
    relatedCalculators: [
      "/calculators/power-calculator",
      "/calculators/ohms-law-calculator",
    ],
    calculatorHref: "/calculators/power-calculator",
  },

  {
    slug: "coulombs-law-formula",
    name: "Coulomb's Law Formula",
    equation: "F = kq₁q₂ / r²",
    description: "Calculates the electrostatic force between two charged objects.",
    category: "Physics",
    subCategory: "Electricity and Magnetism",
    keywords: [
      "coulombs law equation",
      "electric force formula",
      "charge force calculation",
    ],
    variables: [
      "F = electric force",
      "k = Coulomb constant",
      "q₁ = first charge",
      "q₂ = second charge",
      "r = distance between charges",
    ],
    units: [
      "Force: Newton (N)",
      "Charge: Coulombs (C)",
      "Distance: meters (m)",
      "Coulomb Constant: N·m²/C²",
    ],
    whenToUse:
      "Use this formula when calculating the electrostatic force between two charged objects based on their charges and separation distance.",
    rearranged: [
      "q₁ = Fr² / (kq₂)",
      "q₂ = Fr² / (kq₁)",
      "r = √(kq₁q₂ / F)",
    ],
    relatedCalculators: [
      "/calculators/coulombs-law-calculator",
      "/calculators/electric-field-calculator",
    ],
    calculatorHref: "/calculators/coulombs-law-calculator",
  },

  {
    slug: "electric-field-formula",
    name: "Electric Field Formula",
    equation: "E = F / q",
    description: "Calculates electric field strength from force and charge.",
    category: "Physics",
    subCategory: "Electricity and Magnetism",
    keywords: [
      "electric field equation",
      "electric field strength formula",
    ],
    variables: [
      "E = electric field",
      "F = electric force",
      "q = charge",
    ],
    units: [
      "Electric Field: newtons per coulomb (N/C) or volts per meter (V/m)",
      "Force: Newton (N)",
      "Charge: Coulomb (C)",
    ],
    whenToUse:
      "Use this formula when calculating the strength of an electric field produced by a force acting on a charge.",
    rearranged: [
      "F = Eq",
      "q = F / E",
    ],
    relatedCalculators: [
      "/calculators/electric-field-calculator",
      "/calculators/coulombs-law-calculator",
    ],
    calculatorHref: "/calculators/electric-field-calculator",
  },

  {
    slug: "electric-potential-formula",
    name: "Electric Potential Formula",
    equation: "V = W / q",
    description: "Calculates electric potential from work done per unit charge.",
    category: "Physics",
    subCategory: "Electricity and Magnetism",
    keywords: [
      "electric potential equation",
      "voltage potential formula",
      "electric potential energy",
    ],
    variables: [
      "V = electric potential",
      "W = work done",
      "q = charge",
    ],
    units: [
      "Electric Potential: volts (V)",
      "Work Done: joules (J)",
      "Charge: coulombs (C)",
    ],
    whenToUse:
      "Use this formula when calculating electric potential or voltage based on the amount of work required to move an electric charge.",
    rearranged: [
      "W = V × q",
      "q = W / V",
    ],
    relatedCalculators: [
      "/calculators/electric-potential-calculator",
      "/calculators/electric-field-calculator",
    ],
    calculatorHref: "/calculators/electric-potential-calculator",
  },

  {
    slug: "voltage-divider-formula",
    name: "Voltage Divider Formula",
    equation: "Vout = Vin × R₂ / (R₁ + R₂)",
    description: "Calculates output voltage across a resistor in a voltage divider circuit.",
    category: "Physics",
    subCategory: "Electricity and Magnetism",
    keywords: [
      "voltage divider equation",
      "resistor voltage formula",
      "circuit divider calculation",
    ],
    variables: [
      "Vout = output voltage",
      "Vin = input voltage",
      "R₁ = first resistance",
      "R₂ = second resistance",
    ],
    units: [
      "Voltage: volts (V)",
      "Resistance: ohms (Ω)",
    ],
    whenToUse:
      "Use this formula when calculating the output voltage across a resistor in a series voltage divider circuit.",
    rearranged: [
      "R₂ = Vout × R₁ / (Vin - Vout)",
      "Vin = Vout × (R₁ + R₂) / R₂",
    ],
    relatedCalculators: [
      "/calculators/voltage-divider-calculator",
      "/calculators/ohms-law-calculator",
    ],
    calculatorHref: "/calculators/voltage-divider-calculator",
  },

  {
    slug: "current-divider-formula",
    name: "Current Divider Formula",
    equation: "I₁ = Itotal × R₂ / (R₁ + R₂)",
    description: "Calculates current distribution between parallel resistors.",
    category: "Physics",
    subCategory: "Electricity and Magnetism",
    keywords: [
      "current divider equation",
      "parallel current formula",
      "circuit current calculation",
    ],
    variables: [
      "I₁ = branch current",
      "Itotal = total current",
      "R₁ = first resistance",
      "R₂ = second resistance",
    ],
    units: [
      "Current: amperes (A)",
      "Resistance: ohms (Ω)",
    ],
    whenToUse:
      "Use this formula when calculating how current divides between parallel resistor branches in an electrical circuit.",
    rearranged: [
      "Itotal = I₁ × (R₁ + R₂) / R₂",
      "R₂ = I₁R₁ / (Itotal - I₁)",
    ],
    relatedCalculators: [
      "/calculators/current-divider-calculator",
      "/calculators/ohms-law-calculator",
    ],
    calculatorHref: "/calculators/current-divider-calculator",
  },

  {
    slug: "capacitance-formula",
    name: "Capacitance Formula",
    equation: "C = Q / V",
    description: "Calculates capacitance from stored charge and voltage.",
    category: "Physics",
    subCategory: "Electricity and Magnetism",
    keywords: [
      "capacitance equation",
      "capacitor formula",
      "charge voltage relationship",
    ],
    variables: [
      "C = capacitance",
      "Q = charge",
      "V = voltage",
    ],
    units: [
      "Capacitance: farads (F)",
      "Charge: coulombs (C)",
      "Voltage: volts (V)",
    ],
    whenToUse:
      "Use this formula when calculating a capacitor's ability to store electric charge based on stored charge and voltage.",
    rearranged: [
      "Q = C × V",
      "V = Q / C",
    ],
    relatedCalculators: [
      "/calculators/capacitance-calculator",
      "/calculators/capacitor-energy-calculator",
      "/calculators/capacitive-reactance-calculator",
    ],
    calculatorHref: "/calculators/capacitance-calculator",
  },

  {
    slug: "capacitor-energy-formula",
    name: "Capacitor Energy Formula",
    equation: "E = ½CV²",
    description: "Calculates the energy stored in a capacitor from capacitance and voltage.",
    category: "Physics",
    subCategory: "Electricity and Magnetism",
    keywords: [
      "capacitor energy equation",
      "capacitor stored energy formula",
      "electrical energy storage",
    ],
    variables: [
      "E = stored energy",
      "C = capacitance",
      "V = voltage",
    ],
    units: [
      "Energy: joules (J)",
      "Capacitance: farads (F)",
      "Voltage: volts (V)",
    ],
    whenToUse:
      "Use this formula when calculating the electrical energy stored in a capacitor based on its capacitance and voltage.",
    rearranged: [
      "C = 2E / V²",
      "V = √(2E / C)",
    ],
    relatedCalculators: [
      "/calculators/capacitor-energy-calculator",
      "/calculators/capacitance-calculator",
    ],
    calculatorHref: "/calculators/capacitor-energy-calculator",
  },

  {
    slug: "inductance-formula",
    name: "Inductance Formula",
    equation: "L = Φ / I",
    description: "Relates magnetic flux linkage to current in an inductor.",
    category: "Physics",
    subCategory: "Electricity and Magnetism",
    keywords: [
      "inductance equation",
      "inductor formula",
      "magnetic flux formula",
    ],
    variables: [
      "L = inductance",
      "Φ = magnetic flux linkage",
      "I = current",
    ],
    units: [
      "Inductance: henries (H)",
      "Magnetic Flux Linkage: webers (Wb)",
      "Current: amperes (A)",
    ],
    whenToUse:
      "Use this formula when calculating the inductance of an inductor based on magnetic flux linkage and current flowing through it.",
    rearranged: [
      "Φ = L × I",
      "I = Φ / L",
    ],
    relatedCalculators: [
      "/calculators/inductance-calculator",
      "/calculators/inductive-reactance-calculator",
    ],
    calculatorHref: "/calculators/inductance-calculator",
  },

  {
    slug: "capacitive-reactance-formula",
    name: "Capacitive Reactance Formula",
    equation: "Xc = 1 / (2πfC)",
    description: "Calculates opposition to alternating current caused by a capacitor.",
    category: "Physics",
    subCategory: "Electricity and Magnetism",
    keywords: [
      "capacitive reactance equation",
      "capacitor AC formula",
      "reactance calculation",
    ],
    variables: [
      "Xc = capacitive reactance",
      "f = frequency",
      "C = capacitance",
    ],
    units: [
      "Reactance: ohms (Ω)",
      "Frequency: hertz (Hz)",
      "Capacitance: farads (F)",
    ],
    whenToUse:
      "Use this formula when calculating how much a capacitor opposes alternating current at a specific frequency.",
    rearranged: [
      "f = 1 / (2πCXc)",
      "C = 1 / (2πfXc)",
    ],
    relatedCalculators: [
      "/calculators/capacitive-reactance-calculator",
      "/calculators/capacitance-calculator",
    ],
    calculatorHref: "/calculators/capacitive-reactance-calculator",
  },

  {
    slug: "inductive-reactance-formula",
    name: "Inductive Reactance Formula",
    equation: "Xl = 2πfL",
    description: "Calculates opposition to alternating current caused by an inductor.",
    category: "Physics",
    subCategory: "Electricity and Magnetism",
    keywords: [
      "inductive reactance equation",
      "inductor AC formula",
      "reactance physics formula",
    ],
    variables: [
      "Xl = inductive reactance",
      "f = frequency",
      "L = inductance",
    ],
    units: [
      "Reactance: ohms (Ω)",
      "Frequency: hertz (Hz)",
      "Inductance: henries (H)",
    ],
    whenToUse:
      "Use this formula when calculating how much an inductor opposes alternating current at a specific frequency.",
    rearranged: [
      "f = Xl / (2πL)",
      "L = Xl / (2πf)",
    ],
    relatedCalculators: [
      "/calculators/inductive-reactance-calculator",
      "/calculators/inductance-calculator",
    ],
    calculatorHref: "/calculators/inductive-reactance-calculator",
  },

  {
    slug: "molarity-formula",
    name: "Molarity Formula",
    equation: "M = n / V",
    description: "Calculates solution concentration using moles of solute divided by solution volume.",
    category: "Chemistry",
    subCategory: "Solutions and Concentration",
    keywords: [
      "molarity equation",
      "molar concentration formula",
      "solution concentration formula",
    ],
    variables: [
      "M = molarity",
      "n = moles of solute",
      "V = volume of solution",
    ],
    units: [
      "Molarity: moles per liter (mol/L or M)",
      "Amount of Solute: moles (mol)",
      "Solution Volume: liters (L)",
    ],
    whenToUse:
      "Use this formula when calculating the concentration of a solution by finding the amount of solute dissolved in a given volume of solution.",
    rearranged: [
      "n = M × V",
      "V = n / M",
    ],
    relatedCalculators: [
      "/calculators/molarity-calculator",
      "/calculators/dilution-calculator",
    ],
    calculatorHref: "/calculators/molarity-calculator",
  },

  {
    slug: "molality-formula",
    name: "Molality Formula",
    equation: "m = n / kg",
    description: "Calculates solution concentration using moles of solute per kilogram of solvent.",
    category: "Chemistry",
    subCategory: "Solutions and Concentration",
    keywords: [
      "molality equation",
      "molal concentration formula",
      "chemistry concentration calculation",
    ],
    variables: [
      "m = molality",
      "n = moles of solute",
      "kg = kilograms of solvent",
    ],
    units: [
      "Molality: moles per kilogram (mol/kg or m)",
      "Amount of Solute: moles (mol)",
      "Solvent Mass: kilograms (kg)",
    ],
    whenToUse:
      "Use this formula when calculating solution concentration based on the amount of solute and the mass of solvent, especially when temperature changes may affect volume.",
    rearranged: [
      "n = m × kg",
      "kg = n / m",
    ],
    relatedCalculators: [
      "/calculators/molality-calculator",
      "/calculators/molarity-calculator",
    ],
    calculatorHref: "/calculators/molality-calculator",
  },

  {
    slug: "mole-fraction-formula",
    name: "Mole Fraction Formula",
    equation: "X = n₁ / n_total",
    description: "Calculates the ratio of component moles to total moles in a mixture.",
    category: "Chemistry",
    subCategory: "Solutions and Concentration",
    keywords: [
      "mole fraction equation",
      "mole ratio formula",
      "chemistry mixture formula",
    ],
    variables: [
      "X = mole fraction",
      "n₁ = moles of component",
      "n_total = total moles",
    ],
    units: [
      "Mole Fraction: dimensionless (no unit)",
      "Component Amount: moles (mol)",
      "Total Amount: moles (mol)",
    ],
    whenToUse:
      "Use this formula when calculating the proportion of one component in a mixture based on its number of moles compared with the total moles.",
    rearranged: [
      "n₁ = X × n_total",
      "n_total = n₁ / X",
    ],
    relatedCalculators: [
      "/calculators/mole-fraction-calculator",
      "/calculators/molarity-calculator",
    ],
    calculatorHref: "/calculators/mole-fraction-calculator",
  },

  {
    slug: "dilution-formula",
    name: "Dilution Formula",
    equation: "M₁V₁ = M₂V₂",
    description: "Calculates concentration changes when a solution is diluted.",
    category: "Chemistry",
    subCategory: "Solutions and Concentration",
    keywords: [
      "dilution equation",
      "molarity dilution formula",
      "solution dilution calculation",
    ],
    variables: [
      "M₁ = initial concentration",
      "V₁ = initial volume",
      "M₂ = final concentration",
      "V₂ = final volume",
    ],
    units: [
      "Concentration: moles per liter (mol/L or M)",
      "Volume: liters (L)",
    ],
    whenToUse:
      "Use this formula when calculating how the concentration of a solution changes after adding solvent while the amount of solute remains constant.",
    rearranged: [
      "M₂ = (M₁ × V₁) / V₂",
      "V₂ = (M₁ × V₁) / M₂",
      "M₁ = (M₂ × V₂) / V₁",
      "V₁ = (M₂ × V₂) / M₁",
    ],
    relatedCalculators: [
      "/calculators/dilution-calculator",
      "/calculators/molarity-calculator",
    ],
    calculatorHref: "/calculators/dilution-calculator",
  },

  {
    slug: "stoichiometry-formula",
    name: "Stoichiometry Formula",
    equation: "n = m / M",
    description: "Relates mass, moles, and molar mass for chemical calculations.",
    category: "Chemistry",
    subCategory: "Chemical Calculations",
    keywords: [
      "stoichiometry equation",
      "mole calculation formula",
      "chemical reaction calculation",
    ],
    variables: [
      "n = number of moles",
      "m = mass",
      "M = molar mass",
    ],
    units: [
      "Amount of Substance: moles (mol)",
      "Mass: grams (g) or kilograms (kg)",
      "Molar Mass: grams per mole (g/mol)",
    ],
    whenToUse:
      "Use this formula when converting between mass, number of moles, and molar mass in chemical reactions and stoichiometric calculations.",
    rearranged: [
      "m = n × M",
      "M = m / n",
    ],
    relatedCalculators: [
      "/calculators/stoichiometry-calculator",
      "/calculators/limiting-reactant-calculator",
      "/calculators/percent-yield-calculator",
    ],
    calculatorHref: "/calculators/stoichiometry-calculator",
  },

  {
    slug: "molecular-weight-formula",
    name: "Molecular Weight Formula",
    equation: "MW = Σ atomic masses",
    description: "Calculates molecular weight by adding the atomic masses of all atoms in a compound.",
    category: "Chemistry",
    subCategory: "Chemical Calculations",
    keywords: [
      "molecular weight equation",
      "molecular mass formula",
      "compound mass calculation",
    ],
    variables: [
      "MW = molecular weight",
      "atomic masses = masses of atoms",
    ],
    units: [
      "Molecular Weight: atomic mass units (u) or grams per mole (g/mol)",
      "Atomic Mass: atomic mass units (u)",
    ],
    whenToUse:
      "Use this formula when calculating the molecular weight of a compound by adding the atomic masses of all atoms present in its chemical formula.",
    rearranged: [
      "Total Atomic Mass = MW",
    ],
    relatedCalculators: [
      "/calculators/molecular-weight-calculator",
      "/calculators/mass-moles-calculator",
      "/calculators/stoichiometry-calculator",
    ],
    calculatorHref: "/calculators/molecular-weight-calculator",
  },

  {
    slug: "mass-moles-formula",
    name: "Mass to Moles Formula",
    equation: "n = m / M",
    description: "Converts between mass and amount of substance using molar mass.",
    category: "Chemistry",
    subCategory: "Chemical Calculations",
    keywords: [
      "mass to moles equation",
      "moles from grams formula",
      "chemistry mole conversion",
    ],
    variables: [
      "n = moles",
      "m = mass",
      "M = molar mass",
    ],
    relatedCalculators: [
      "/calculators/mass-moles-calculator",
      "/calculators/molecular-weight-calculator",
      "/calculators/stoichiometry-calculator",
    ],
    calculatorHref: "/calculators/mass-moles-calculator",
  },

  {
    slug: "percent-yield-formula",
    name: "Percent Yield Formula",
    equation: "% Yield = (Actual Yield / Theoretical Yield) × 100",
    description: "Calculates reaction efficiency by comparing actual and theoretical product amounts.",
    category: "Chemistry",
    subCategory: "Chemical Calculations",
    keywords: [
      "percent yield equation",
      "reaction efficiency formula",
      "chemistry yield calculation",
    ],
    variables: [
      "Actual Yield = measured product",
      "Theoretical Yield = expected product",
    ],
    relatedCalculators: [
      "/calculators/percent-yield-calculator",
      "/calculators/stoichiometry-calculator",
    ],
    calculatorHref: "/calculators/percent-yield-calculator",
  },

  {
    slug: "ph-formula",
    name: "pH Formula",
    equation: "pH = -log[H⁺]",
    description: "Calculates the acidity of a solution using hydrogen ion concentration.",
    category: "Chemistry",
    subCategory: "Acids and Bases",
    keywords: [
      "pH equation",
      "acidity formula",
      "hydrogen ion concentration formula",
    ],
    variables: [
      "pH = acidity measure",
      "[H⁺] = hydrogen ion concentration",
    ],
    relatedCalculators: [
      "/calculators/ph-calculator",
      "/calculators/normality-calculator",
    ],
    calculatorHref: "/calculators/ph-calculator",
  },

  {
    slug: "poh-formula",
    name: "pOH Formula",
    equation: "pOH = -log[OH⁻]",
    description: "Calculates the basicity of a solution using hydroxide ion concentration.",
    category: "Chemistry",
    subCategory: "Acids and Bases",
    keywords: [
      "pOH equation",
      "basicity formula",
      "hydroxide concentration formula",
    ],
    variables: [
      "pOH = basicity measure",
      "[OH⁻] = hydroxide ion concentration",
    ],
    relatedCalculators: [
      "/calculators/ph-calculator",
      "/calculators/normality-calculator",
    ],
    calculatorHref: "/calculators/ph-calculator",
  },

  {
    slug: "ideal-gas-law-formula",
    name: "Ideal Gas Law Formula",
    equation: "PV = nRT",
    description: "Relates pressure, volume, temperature, and amount of gas.",
    category: "Chemistry",
    subCategory: "Gas Laws",
    keywords: [
      "ideal gas equation",
      "PV=nRT formula",
      "gas law calculation",
    ],
    variables: [
      "P = pressure",
      "V = volume",
      "n = moles",
      "R = gas constant",
      "T = temperature",
    ],
    relatedCalculators: [
      "/calculators/ideal-gas-law-calculator",
      "/calculators/density-calculator",
    ],
    calculatorHref: "/calculators/ideal-gas-law-calculator",
  },

  {
    slug: "gas-density-formula",
    name: "Gas Density Formula",
    equation: "ρ = PM / RT",
    description: "Calculates gas density using pressure, molar mass, temperature, and the gas constant.",
    category: "Chemistry",
    subCategory: "Gas Laws",
    keywords: [
      "gas density equation",
      "density of gas formula",
      "ideal gas density",
    ],
    variables: [
      "ρ = gas density",
      "P = pressure",
      "M = molar mass",
      "R = gas constant",
      "T = temperature",
    ],
    relatedCalculators: [
      "/calculators/density-calculator",
      "/calculators/ideal-gas-law-calculator",
    ],
    calculatorHref: "/calculators/ideal-gas-law-calculator",
  },

  {
    slug: "mean-formula",
    name: "Mean Formula",
    equation: "x̄ = Σx / n",
    description: "Calculates the average value of a set of experimental measurements.",
    category: "Laboratory",
    subCategory: "Statistics and Data Analysis",
    keywords: [
      "mean equation",
      "average formula",
      "experimental data average",
    ],
    variables: [
      "x̄ = mean",
      "Σx = sum of values",
      "n = number of values",
    ],
    relatedCalculators: [
      "/calculators/mean-median-mode-calculator",
      "/calculators/standard-deviation-calculator",
      "/calculators/coefficient-variation-calculator",
    ],
    calculatorHref: "/calculators/mean-median-mode-calculator",
  },

  {
    slug: "median-formula",
    name: "Median Formula",
    equation: "Middle value of ordered data",
    description: "Finds the central value of a sorted dataset.",
    category: "Laboratory",
    subCategory: "Statistics and Data Analysis",
    keywords: [
      "median equation",
      "data analysis formula",
      "statistics median calculation",
    ],
    variables: [
      "ordered data = sorted values",
    ],
    relatedCalculators: [
      "/calculators/mean-median-mode-calculator",
    ],
    calculatorHref: "/calculators/mean-median-mode-calculator",
  },

  {
    slug: "standard-deviation-formula",
    name: "Standard Deviation Formula",
    equation: "σ = √(Σ(x - μ)² / N)",
    description: "Measures the spread and variability of experimental data.",
    category: "Laboratory",
    subCategory: "Statistics and Data Analysis",
    keywords: [
      "standard deviation equation",
      "data variability formula",
      "experimental uncertainty statistics",
    ],
    variables: [
      "σ = standard deviation",
      "x = individual value",
      "μ = mean",
      "N = number of values",
    ],
    relatedCalculators: [
      "/calculators/standard-deviation-calculator",
      "/calculators/coefficient-variation-calculator",
    ],
    calculatorHref: "/calculators/standard-deviation-calculator",
  },

  {
    slug: "percent-error-formula",
    name: "Percent Error Formula",
    equation: "% Error = |Experimental - Accepted| / Accepted × 100",
    description: "Measures the difference between an experimental value and an accepted value.",
    category: "Laboratory",
    subCategory: "Experimental Analysis",
    keywords: [
      "percent error equation",
      "experimental error formula",
      "accuracy calculation",
    ],
    variables: [
      "Experimental = measured value",
      "Accepted = reference value",
    ],
    relatedCalculators: [
      "/calculators/percent-error-calculator",
      "/calculators/percent-difference-calculator",
    ],
    calculatorHref: "/calculators/percent-error-calculator",
  },

  {
    slug: "percent-difference-formula",
    name: "Percent Difference Formula",
    equation: "% Difference = |A - B| / ((A + B) / 2) × 100",
    description: "Compares two experimental values without a reference value.",
    category: "Laboratory",
    subCategory: "Experimental Analysis",
    keywords: [
      "percent difference equation",
      "comparison formula",
      "measurement comparison",
    ],
    variables: [
      "A = first value",
      "B = second value",
    ],
    relatedCalculators: [
      "/calculators/percent-difference-calculator",
      "/calculators/percent-error-calculator",
    ],
    calculatorHref: "/calculators/percent-difference-calculator",
  },

  {
    slug: "uncertainty-formula",
    name: "Measurement Uncertainty Formula",
    equation: "U = ± value",
    description: "Represents the range of possible variation in a scientific measurement.",
    category: "Laboratory",
    subCategory: "Experimental Analysis",
    keywords: [
      "measurement uncertainty formula",
      "experimental uncertainty equation",
      "error range calculation",
    ],
    variables: [
      "U = uncertainty",
      "measured value = experimental measurement",
    ],
    relatedCalculators: [
      "/calculators/uncertainty-propagation-calculator",
      "/calculators/significant-figures-calculator",
    ],
    calculatorHref: "/calculators/uncertainty-propagation-calculator",
  },

  {
    slug: "coefficient-of-variation-formula",
    name: "Coefficient of Variation Formula",
    equation: "CV = (σ / μ) × 100",
    description: "Measures relative variability of data compared with its mean.",
    category: "Laboratory",
    subCategory: "Statistics and Data Analysis",
    keywords: [
      "coefficient of variation equation",
      "CV formula",
      "relative standard deviation formula",
    ],
    variables: [
      "CV = coefficient of variation",
      "σ = standard deviation",
      "μ = mean",
    ],
    relatedCalculators: [
      "/calculators/coefficient-variation-calculator",
      "/calculators/standard-deviation-calculator",
    ],
    calculatorHref: "/calculators/coefficient-variation-calculator",
  },

  {
    slug: "significant-figures-formula",
    name: "Significant Figures Rules",
    equation: "Precision depends on reported digits",
    description: "Determines the correct number of significant figures in scientific measurements and calculations.",
    category: "Laboratory",
    subCategory: "Measurement and Reporting",
    keywords: [
      "significant figures rules",
      "sig figs formula",
      "measurement precision rules",
    ],
    variables: [
      "significant digits = meaningful measurement digits",
    ],
    relatedCalculators: [
      "/calculators/significant-figures-calculator",
      "/calculators/uncertainty-propagation-calculator",
    ],
    calculatorHref: "/calculators/significant-figures-calculator",
  },

  {
    slug: "carnot-efficiency",
    name: "Carnot Cycle Efficiency",
    equation: "η_c = 1 - (T_c / T_h)",
    description: "Calculates the maximum theoretical thermal efficiency of a reversible heat engine operating between hot and cold reservoirs.",
    category: "Physics",
    variables: ["η_c = Carnot efficiency","T_c = cold reservoir Kelvin temperature","T_h = hot reservoir Kelvin temperature"],
    calculatorHref: "/calculators/carnot-efficiency-calculator",
    explanation: "Calculates the maximum theoretical thermal efficiency of a reversible heat engine operating between hot and cold reservoirs. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into η_c = 1 - (T_c / T_h) and verify units on the linked calculator.",
    units: ["Efficiency: dimensionless or %","Temperature: Kelvin (K)"],
    whenToUse: "Use when modeling carnot cycle efficiency under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "first-law-of-thermodynamics",
    name: "First Law of Thermodynamics",
    equation: "ΔU = Q - W",
    description: "Relates change in internal energy of a system to heat added and work done by the system.",
    category: "Physics",
    variables: ["ΔU = internal energy change","Q = heat added to system","W = work done by system"],
    calculatorHref: "/calculators/carnot-efficiency-calculator",
    explanation: "Relates change in internal energy of a system to heat added and work done by the system. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into ΔU = Q - W and verify units on the linked calculator.",
    units: ["Internal energy ΔU: Joule (J)","Heat Q: Joule (J)","Work W: Joule (J)"],
    whenToUse: "Use when modeling first law of thermodynamics under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "entropy-change",
    name: "Isothermal Entropy Change",
    equation: "ΔS = Q_rev / T",
    description: "Measures entropy change during reversible heat transfer at constant absolute temperature.",
    category: "Physics",
    variables: ["ΔS = entropy change","Q_rev = reversible heat transfer","T = absolute temperature"],
    calculatorHref: "/calculators/carnot-efficiency-calculator",
    explanation: "Measures entropy change during reversible heat transfer at constant absolute temperature. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into ΔS = Q_rev / T and verify units on the linked calculator.",
    units: ["Entropy: J/K","Heat: Joule (J)","Temperature: Kelvin (K)"],
    whenToUse: "Use when modeling isothermal entropy change under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "linear-thermal-expansion",
    name: "Linear Thermal Expansion",
    equation: "ΔL = α L_0 ΔT",
    description: "Calculates change in length of a solid bar subjected to a temperature change.",
    category: "Physics",
    variables: ["ΔL = change in length","α = linear expansion coefficient","L_0 = initial length","ΔT = temperature change"],
    calculatorHref: "/calculators/thermal-expansion-calculator",
    explanation: "Calculates change in length of a solid bar subjected to a temperature change. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into ΔL = α L_0 ΔT and verify units on the linked calculator.",
    units: ["Length: meter (m)","Coefficient α: 1/K or 1/°C","Temperature: K or °C"],
    whenToUse: "Use when modeling linear thermal expansion under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "volumetric-thermal-expansion",
    name: "Volumetric Thermal Expansion",
    equation: "ΔV = β V_0 ΔT",
    description: "Calculates change in volume of a material across a temperature interval.",
    category: "Physics",
    variables: ["ΔV = change in volume","β = volumetric expansion coefficient","V_0 = initial volume","ΔT = temperature change"],
    calculatorHref: "/calculators/thermal-expansion-calculator",
    explanation: "Calculates change in volume of a material across a temperature interval. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into ΔV = β V_0 ΔT and verify units on the linked calculator.",
    units: ["Volume: cubic meter (m³)","Coefficient β: 1/K or 1/°C"],
    whenToUse: "Use when modeling volumetric thermal expansion under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "heat-conduction-fourier",
    name: "Fourier Heat Conduction Rate",
    equation: "Q / t = k A ΔT / d",
    description: "Finds steady-state heat transfer rate through a slab of thickness d and cross-sectional area A.",
    category: "Physics",
    variables: ["Q/t = heat transfer rate","k = thermal conductivity","A = area","ΔT = temperature difference","d = thickness"],
    calculatorHref: "/calculators/heat-conduction-calculator",
    explanation: "Finds steady-state heat transfer rate through a slab of thickness d and cross-sectional area A. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into Q / t = k A ΔT / d and verify units on the linked calculator.",
    units: ["Heat rate: Watt (W)","Thermal conductivity: W/(m·K)","Length/thickness: meter (m)"],
    whenToUse: "Use when modeling fourier heat conduction rate under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "stefan-boltzmann-law",
    name: "Stefan-Boltzmann Radiation Law",
    equation: "P = ε σ A T^4",
    description: "Calculates total thermal power radiated from a surface at absolute temperature T.",
    category: "Physics",
    variables: ["P = radiated power","ε = emissivity","σ = Stefan-Boltzmann constant","A = surface area","T = Kelvin temperature"],
    calculatorHref: "/calculators/blackbody-radiation-calculator",
    explanation: "Calculates total thermal power radiated from a surface at absolute temperature T. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into P = ε σ A T^4 and verify units on the linked calculator.",
    units: ["Power: Watt (W)","Emissivity: dimensionless (0 to 1)","Temperature: Kelvin (K)"],
    whenToUse: "Use when modeling stefan-boltzmann radiation law under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "wiens-displacement-law",
    name: "Wien's Displacement Law",
    equation: "λ_max T = b",
    description: "Relates peak blackbody emission wavelength to surface temperature.",
    category: "Physics",
    variables: ["λ_max = peak wavelength","T = Kelvin temperature","b = Wien displacement constant"],
    calculatorHref: "/calculators/blackbody-radiation-calculator",
    explanation: "Relates peak blackbody emission wavelength to surface temperature. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into λ_max T = b and verify units on the linked calculator.",
    units: ["Wavelength: meter (m) or nm","Temperature: Kelvin (K)"],
    whenToUse: "Use when modeling wien's displacement law under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "archimedes-buoyant-force",
    name: "Archimedes Buoyant Force",
    equation: "F_b = ρ_f V_d g",
    description: "Calculates upward buoyant force equal to weight of displaced fluid.",
    category: "Physics",
    variables: ["F_b = buoyant force","ρ_f = fluid density","V_d = displaced fluid volume","g = gravitational acceleration"],
    calculatorHref: "/calculators/buoyancy-archimedes-calculator",
    explanation: "Calculates upward buoyant force equal to weight of displaced fluid. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into F_b = ρ_f V_d g and verify units on the linked calculator.",
    units: ["Force: Newton (N)","Density: kg/m³","Volume: m³"],
    whenToUse: "Use when modeling archimedes buoyant force under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "hydrostatic-pressure",
    name: "Hydrostatic Pressure at Depth",
    equation: "P = P_0 + ρ g h",
    description: "Finds fluid pressure at depth h beneath a surface at pressure P_0.",
    category: "Physics",
    variables: ["P = pressure at depth","P_0 = surface pressure","ρ = fluid density","g = gravity","h = depth"],
    calculatorHref: "/calculators/hydrostatic-pressure-calculator",
    explanation: "Finds fluid pressure at depth h beneath a surface at pressure P_0. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into P = P_0 + ρ g h and verify units on the linked calculator.",
    units: ["Pressure: Pascal (Pa)","Density: kg/m³","Depth: meter (m)"],
    whenToUse: "Use when modeling hydrostatic pressure at depth under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "bernoullis-equation",
    name: "Bernoulli's Flow Equation",
    equation: "P + ½ρv² + ρgh = const",
    description: "Expresses mechanical energy conservation along a streamline in steady inviscid incompressible flow.",
    category: "Physics",
    variables: ["P = static pressure","ρ = fluid density","v = flow speed","g = gravity","h = elevation"],
    calculatorHref: "/calculators/bernoulli-flow-calculator",
    explanation: "Expresses mechanical energy conservation along a streamline in steady inviscid incompressible flow. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into P + ½ρv² + ρgh = const and verify units on the linked calculator.",
    units: ["Pressure: Pascal (Pa)","Velocity: m/s","Height: meter (m)"],
    whenToUse: "Use when modeling bernoulli's flow equation under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "continuity-equation-fluid",
    name: "Fluid Continuity Equation",
    equation: "A_1 v_1 = A_2 v_2",
    description: "Relates cross-sectional area and flow speed for steady incompressible fluid flow.",
    category: "Physics",
    variables: ["A_1, A_2 = cross-sectional areas","v_1, v_2 = flow speeds"],
    calculatorHref: "/calculators/bernoulli-flow-calculator",
    explanation: "Relates cross-sectional area and flow speed for steady incompressible fluid flow. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into A_1 v_1 = A_2 v_2 and verify units on the linked calculator.",
    units: ["Area: m²","Speed: m/s"],
    whenToUse: "Use when modeling fluid continuity equation under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "torricelli-efflux-speed",
    name: "Torricelli Efflux Velocity",
    equation: "v = √(2gh)",
    description: "Calculates ideal outflow speed from an open tank hole at depth h below the liquid surface.",
    category: "Physics",
    variables: ["v = efflux speed","g = gravitational acceleration","h = liquid depth above opening"],
    calculatorHref: "/calculators/bernoulli-flow-calculator",
    explanation: "Calculates ideal outflow speed from an open tank hole at depth h below the liquid surface. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into v = √(2gh) and verify units on the linked calculator.",
    units: ["Speed: m/s","Depth: meter (m)"],
    whenToUse: "Use when modeling torricelli efflux velocity under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "reynolds-number",
    name: "Reynolds Number",
    equation: "Re = ρ v D / μ",
    description: "Compares inertial forces to viscous forces to classify laminar or turbulent pipe flow.",
    category: "Physics",
    variables: ["Re = Reynolds number","ρ = fluid density","v = mean flow speed","D = pipe diameter","μ = dynamic viscosity"],
    calculatorHref: "/calculators/reynolds-number-calculator",
    explanation: "Compares inertial forces to viscous forces to classify laminar or turbulent pipe flow. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into Re = ρ v D / μ and verify units on the linked calculator.",
    units: ["Reynolds number: dimensionless","Dynamic viscosity: Pa·s"],
    whenToUse: "Use when modeling reynolds number under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "poiseuille-flow-rate",
    name: "Hagen-Poiseuille Flow Rate",
    equation: "Q = π R^4 ΔP / (8 μ L)",
    description: "Calculates volumetric flow rate of a Newtonian fluid in laminar cylindrical pipe flow.",
    category: "Physics",
    variables: ["Q = volumetric flow rate","R = pipe radius","ΔP = pressure drop","μ = dynamic viscosity","L = pipe length"],
    calculatorHref: "/calculators/poiseuille-flow-calculator",
    explanation: "Calculates volumetric flow rate of a Newtonian fluid in laminar cylindrical pipe flow. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into Q = π R^4 ΔP / (8 μ L) and verify units on the linked calculator.",
    units: ["Flow rate: m³/s","Radius/Length: meter (m)","Pressure drop: Pa"],
    whenToUse: "Use when modeling hagen-poiseuille flow rate under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "snells-law-refraction",
    name: "Snell's Law of Refraction",
    equation: "n_1 sin(θ_1) = n_2 sin(θ_2)",
    description: "Relates angles of incidence and refraction to refractive indices across a boundary.",
    category: "Physics",
    variables: ["n_1, n_2 = refractive indices","θ_1 = angle of incidence","θ_2 = angle of refraction"],
    calculatorHref: "/calculators/snells-law-calculator",
    explanation: "Relates angles of incidence and refraction to refractive indices across a boundary. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into n_1 sin(θ_1) = n_2 sin(θ_2) and verify units on the linked calculator.",
    units: ["Refractive index: dimensionless","Angles: degrees or radians"],
    whenToUse: "Use when modeling snell's law of refraction under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "critical-angle-optics",
    name: "Critical Angle for Total Internal Reflection",
    equation: "sin(θ_c) = n_2 / n_1",
    description: "Finds minimum incident angle in a denser medium (n_1 > n_2) for total internal reflection.",
    category: "Physics",
    variables: ["θ_c = critical angle","n_1 = denser medium index","n_2 = less dense medium index"],
    calculatorHref: "/calculators/snells-law-calculator",
    explanation: "Finds minimum incident angle in a denser medium (n_1 > n_2) for total internal reflection. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into sin(θ_c) = n_2 / n_1 and verify units on the linked calculator.",
    units: ["Angle: degrees or radians","Refractive index: dimensionless"],
    whenToUse: "Use when modeling critical angle for total internal reflection under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "brewsters-angle",
    name: "Brewster's Polarization Angle",
    equation: "tan(θ_B) = n_2 / n_1",
    description: "Gives the angle of incidence where reflected light is completely plane-polarized.",
    category: "Physics",
    variables: ["θ_B = Brewster angle","n_1, n_2 = refractive indices"],
    calculatorHref: "/calculators/snells-law-calculator",
    explanation: "Gives the angle of incidence where reflected light is completely plane-polarized. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into tan(θ_B) = n_2 / n_1 and verify units on the linked calculator.",
    units: ["Angle: degrees or radians","Refractive index: dimensionless"],
    whenToUse: "Use when modeling brewster's polarization angle under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "thin-lens-equation",
    name: "Thin Lens Equation",
    equation: "1/f = 1/v - 1/u",
    description: "Relates focal length, image distance, and object distance for a thin lens.",
    category: "Physics",
    variables: ["f = focal length","v = image distance","u = object distance"],
    calculatorHref: "/calculators/thin-lens-calculator",
    explanation: "Relates focal length, image distance, and object distance for a thin lens. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into 1/f = 1/v - 1/u and verify units on the linked calculator.",
    units: ["Focal length & distances: meter (m) or cm"],
    whenToUse: "Use when modeling thin lens equation under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "lens-magnification",
    name: "Thin Lens Magnification",
    equation: "m = v / u = h_i / h_o",
    description: "Compares image size/distance to object size/distance for a thin lens.",
    category: "Physics",
    variables: ["m = linear magnification","v = image distance","u = object distance","h_i = image height","h_o = object height"],
    calculatorHref: "/calculators/thin-lens-calculator",
    explanation: "Compares image size/distance to object size/distance for a thin lens. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into m = v / u = h_i / h_o and verify units on the linked calculator.",
    units: ["Magnification: dimensionless","Heights/distances: m or cm"],
    whenToUse: "Use when modeling thin lens magnification under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "lens-power-diopters",
    name: "Optical Lens Power",
    equation: "P = 1 / f",
    description: "Expresses converging or diverging strength of a lens in diopters when f is in meters.",
    category: "Physics",
    variables: ["P = optical power","f = focal length in meters"],
    calculatorHref: "/calculators/thin-lens-calculator",
    explanation: "Expresses converging or diverging strength of a lens in diopters when f is in meters. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into P = 1 / f and verify units on the linked calculator.",
    units: ["Power: diopter (D = m⁻¹)","Focal length: meter (m)"],
    whenToUse: "Use when modeling optical lens power under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "double-slit-fringe-spacing",
    name: "Double-Slit Fringe Spacing",
    equation: "Δy = λ L / d",
    description: "Calculates spacing between adjacent bright or dark interference fringes on a distant screen.",
    category: "Physics",
    variables: ["Δy = fringe spacing","λ = wavelength","L = slit-to-screen distance","d = slit separation"],
    calculatorHref: "/calculators/double-slit-interference-calculator",
    explanation: "Calculates spacing between adjacent bright or dark interference fringes on a distant screen. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into Δy = λ L / d and verify units on the linked calculator.",
    units: ["Fringe spacing & distances: meter (m) or mm"],
    whenToUse: "Use when modeling double-slit fringe spacing under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "double-slit-maxima",
    name: "Double-Slit Constructive Interference",
    equation: "d sin(θ) = m λ",
    description: "Determines angles of bright interference fringes for integer order m.",
    category: "Physics",
    variables: ["d = slit separation","θ = angle to fringe","m = fringe order (0, 1, 2...)","λ = wavelength"],
    calculatorHref: "/calculators/double-slit-interference-calculator",
    explanation: "Determines angles of bright interference fringes for integer order m. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into d sin(θ) = m λ and verify units on the linked calculator.",
    units: ["Wavelength & slit spacing: m or nm","Angle: degrees or radians"],
    whenToUse: "Use when modeling double-slit constructive interference under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "diffraction-grating-equation",
    name: "Diffraction Grating Equation",
    equation: "d sin(θ) = m λ",
    description: "Relates grating element spacing, diffraction angle, spectral order, and wavelength.",
    category: "Physics",
    variables: ["d = grating spacing","θ = diffraction angle","m = spectral order","λ = wavelength"],
    calculatorHref: "/calculators/diffraction-grating-calculator",
    explanation: "Relates grating element spacing, diffraction angle, spectral order, and wavelength. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into d sin(θ) = m λ and verify units on the linked calculator.",
    units: ["Wavelength: nm or m","Angle: degrees or radians"],
    whenToUse: "Use when modeling diffraction grating equation under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "braggs-law-diffraction",
    name: "Bragg's Law for X-Ray Diffraction",
    equation: "2 d sin(θ) = n λ",
    description: "Connects atomic plane spacing d in crystals with diffraction angle and X-ray wavelength.",
    category: "Physics",
    variables: ["d = interplanar spacing","θ = Bragg angle","n = diffraction order","λ = X-ray wavelength"],
    calculatorHref: "/calculators/braggs-law-calculator",
    explanation: "Connects atomic plane spacing d in crystals with diffraction angle and X-ray wavelength. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into 2 d sin(θ) = n λ and verify units on the linked calculator.",
    units: ["Spacing & wavelength: nm, Å, or m","Angle: degrees or radians"],
    whenToUse: "Use when modeling bragg's law for x-ray diffraction under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "doppler-effect-wave",
    name: "Acoustic Doppler Frequency Shift",
    equation: "f' = f (v ± v_o) / (v ∓ v_s)",
    description: "Calculates observed wave frequency when observer and/or source move relative to the medium.",
    category: "Physics",
    variables: ["f' = observed frequency","f = emitted frequency","v = wave speed in medium","v_o = observer speed","v_s = source speed"],
    calculatorHref: "/calculators/doppler-shift-calculator",
    explanation: "Calculates observed wave frequency when observer and/or source move relative to the medium. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into f' = f (v ± v_o) / (v ∓ v_s) and verify units on the linked calculator.",
    units: ["Frequency: Hertz (Hz)","Speed: m/s"],
    whenToUse: "Use when modeling acoustic doppler frequency shift under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "decibel-sound-level",
    name: "Decibel Level Formula",
    equation: "L_dB = 10 log_10(I / I_0)",
    description: "Expresses sound intensity or power ratio on a logarithmic decibel scale.",
    category: "Physics",
    variables: ["L_dB = level in decibels","I = measured intensity or power","I_0 = reference intensity or power"],
    calculatorHref: "/calculators/decibel-level-calculator",
    explanation: "Expresses sound intensity or power ratio on a logarithmic decibel scale. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into L_dB = 10 log_10(I / I_0) and verify units on the linked calculator.",
    units: ["Level: decibel (dB)","Intensity: W/m²"],
    whenToUse: "Use when modeling decibel level formula under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "sound-intensity-inverse-square",
    name: "Inverse-Square Intensity Law",
    equation: "I = P / (4 π r²)",
    description: "Calculates isotropic radiated intensity at distance r from a point source of power P.",
    category: "Physics",
    variables: ["I = intensity","P = source power","r = distance from source"],
    calculatorHref: "/calculators/decibel-level-calculator",
    explanation: "Calculates isotropic radiated intensity at distance r from a point source of power P. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into I = P / (4 π r²) and verify units on the linked calculator.",
    units: ["Intensity: W/m²","Power: Watt (W)","Distance: meter (m)"],
    whenToUse: "Use when modeling inverse-square intensity law under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "simple-pendulum-period",
    name: "Simple Pendulum Period",
    equation: "T = 2π √(L / g)",
    description: "Finds oscillation period of a small-angle simple pendulum of length L.",
    category: "Physics",
    variables: ["T = period","L = pendulum length","g = gravitational acceleration"],
    calculatorHref: "/calculators/simple-pendulum-calculator",
    explanation: "Finds oscillation period of a small-angle simple pendulum of length L. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into T = 2π √(L / g) and verify units on the linked calculator.",
    units: ["Period: second (s)","Length: meter (m)","Gravity: m/s²"],
    whenToUse: "Use when modeling simple pendulum period under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "mass-spring-shm-period",
    name: "Mass-Spring SHM Period",
    equation: "T = 2π √(m / k)",
    description: "Calculates oscillation period of an ideal mass attached to a spring with constant k.",
    category: "Physics",
    variables: ["T = period","m = oscillating mass","k = spring constant"],
    calculatorHref: "/calculators/mass-spring-shm-calculator",
    explanation: "Calculates oscillation period of an ideal mass attached to a spring with constant k. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into T = 2π √(m / k) and verify units on the linked calculator.",
    units: ["Period: second (s)","Mass: kg","Spring constant: N/m"],
    whenToUse: "Use when modeling mass-spring shm period under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "circular-orbital-velocity",
    name: "Circular Orbital Velocity",
    equation: "v_o = √(G M / r)",
    description: "Finds speed required for a stable circular orbit at radius r around mass M.",
    category: "Physics",
    variables: ["v_o = orbital speed","G = gravitational constant","M = central body mass","r = orbital radius"],
    calculatorHref: "/calculators/orbital-mechanics-calculator",
    explanation: "Finds speed required for a stable circular orbit at radius r around mass M. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into v_o = √(G M / r) and verify units on the linked calculator.",
    units: ["Speed: m/s","Mass: kg","Radius: meter (m)"],
    whenToUse: "Use when modeling circular orbital velocity under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "keplers-third-law-period",
    name: "Kepler's Third Law Orbital Period",
    equation: "T = 2π √(r³ / (G M))",
    description: "Relates orbital period to semi-major axis / radius and central mass.",
    category: "Physics",
    variables: ["T = orbital period","r = orbital radius","G = gravitational constant","M = central mass"],
    calculatorHref: "/calculators/orbital-mechanics-calculator",
    explanation: "Relates orbital period to semi-major axis / radius and central mass. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into T = 2π √(r³ / (G M)) and verify units on the linked calculator.",
    units: ["Period: second (s)","Radius: meter (m)","Mass: kg"],
    whenToUse: "Use when modeling kepler's third law orbital period under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "escape-velocity",
    name: "Escape Velocity Formula",
    equation: "v_e = √(2 G M / R)",
    description: "Calculates minimum speed needed to escape a gravitational well without further propulsion.",
    category: "Physics",
    variables: ["v_e = escape velocity","G = gravitational constant","M = body mass","R = launch radius"],
    calculatorHref: "/calculators/escape-velocity-calculator",
    explanation: "Calculates minimum speed needed to escape a gravitational well without further propulsion. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into v_e = √(2 G M / R) and verify units on the linked calculator.",
    units: ["Speed: m/s","Mass: kg","Radius: meter (m)"],
    whenToUse: "Use when modeling escape velocity formula under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "newtons-law-of-gravitation",
    name: "Newton's Law of Universal Gravitation",
    equation: "F = G m_1 m_2 / r²",
    description: "Calculates attractive gravitational force between two point or spherical masses.",
    category: "Physics",
    variables: ["F = gravitational force","G = gravitational constant","m_1, m_2 = masses","r = center-to-center distance"],
    calculatorHref: "/calculators/universal-gravitation-calculator",
    explanation: "Calculates attractive gravitational force between two point or spherical masses. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into F = G m_1 m_2 / r² and verify units on the linked calculator.",
    units: ["Force: Newton (N)","Mass: kg","Distance: meter (m)"],
    whenToUse: "Use when modeling newton's law of universal gravitation under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "acceleration-due-to-gravity",
    name: "Gravitational Field Acceleration",
    equation: "g = G M / r²",
    description: "Calculates gravitational acceleration at distance r from a celestial body of mass M.",
    category: "Physics",
    variables: ["g = gravitational acceleration","G = gravitational constant","M = planetary mass","r = distance from center"],
    calculatorHref: "/calculators/acceleration-due-to-gravity-calculator",
    explanation: "Calculates gravitational acceleration at distance r from a celestial body of mass M. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into g = G M / r² and verify units on the linked calculator.",
    units: ["Acceleration: m/s²","Mass: kg","Radius: meter (m)"],
    whenToUse: "Use when modeling gravitational field acceleration under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "faradays-law-emf",
    name: "Faraday's Law of Induction",
    equation: "ε = -N (ΔΦ_B / Δt)",
    description: "Relates induced electromotive force in a coil to rate of change of magnetic flux.",
    category: "Physics",
    variables: ["ε = induced EMF","N = number of turns","ΔΦ_B = change in magnetic flux","Δt = time interval"],
    calculatorHref: "/calculators/faradays-law-calculator",
    explanation: "Relates induced electromotive force in a coil to rate of change of magnetic flux. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into ε = -N (ΔΦ_B / Δt) and verify units on the linked calculator.",
    units: ["EMF: Volt (V)","Magnetic flux: Weber (Wb)","Time: second (s)"],
    whenToUse: "Use when modeling faraday's law of induction under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "magnetic-flux",
    name: "Magnetic Flux Formula",
    equation: "Φ_B = B A cos(θ)",
    description: "Measures magnetic field lines passing through a surface of area A at angle θ to normal.",
    category: "Physics",
    variables: ["Φ_B = magnetic flux","B = magnetic flux density","A = area","θ = angle with surface normal"],
    calculatorHref: "/calculators/faradays-law-calculator",
    explanation: "Measures magnetic field lines passing through a surface of area A at angle θ to normal. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into Φ_B = B A cos(θ) and verify units on the linked calculator.",
    units: ["Flux: Weber (Wb)","Magnetic field: Tesla (T)","Area: m²"],
    whenToUse: "Use when modeling magnetic flux formula under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "self-induced-emf",
    name: "Self-Induced EMF Formula",
    equation: "ε_L = -L (ΔI / Δt)",
    description: "Calculates back-EMF induced in an inductor when current changes over time.",
    category: "Physics",
    variables: ["ε_L = self-induced EMF","L = inductance","ΔI = current change","Δt = time interval"],
    calculatorHref: "/calculators/faradays-law-calculator",
    explanation: "Calculates back-EMF induced in an inductor when current changes over time. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into ε_L = -L (ΔI / Δt) and verify units on the linked calculator.",
    units: ["EMF: Volt (V)","Inductance: Henry (H)","Current: Ampere (A)"],
    whenToUse: "Use when modeling self-induced emf formula under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "lorentz-magnetic-force",
    name: "Magnetic Force on Moving Charge",
    equation: "F_B = |q| v B sin(θ)",
    description: "Finds magnitude of magnetic force acting on a charge moving at speed v in field B.",
    category: "Physics",
    variables: ["F_B = magnetic force","|q| = charge magnitude","v = speed","B = magnetic field","θ = angle between v and B"],
    calculatorHref: "/calculators/lorentz-force-calculator",
    explanation: "Finds magnitude of magnetic force acting on a charge moving at speed v in field B. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into F_B = |q| v B sin(θ) and verify units on the linked calculator.",
    units: ["Force: Newton (N)","Charge: Coulomb (C)","Field: Tesla (T)"],
    whenToUse: "Use when modeling magnetic force on moving charge under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "magnetic-field-force",
    name: "Magnetic Force on Current Wire",
    equation: "F = B I L sin(θ)",
    description: "Calculates force exerted on a straight current-carrying conductor in a magnetic field.",
    category: "Physics",
    variables: ["F = magnetic force","B = magnetic field","I = current","L = wire length","θ = angle between I and B"],
    calculatorHref: "/calculators/lorentz-force-calculator",
    explanation: "Calculates force exerted on a straight current-carrying conductor in a magnetic field. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into F = B I L sin(θ) and verify units on the linked calculator.",
    units: ["Force: Newton (N)","Current: Ampere (A)","Length: meter (m)"],
    whenToUse: "Use when modeling magnetic force on current wire under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "straight-wire-magnetic-field",
    name: "Long Straight Wire Magnetic Field",
    equation: "B = μ_0 I / (2 π r)",
    description: "Calculates magnetic flux density at perpendicular distance r from a long straight current.",
    category: "Physics",
    variables: ["B = magnetic field","μ_0 = permeability of free space","I = current","r = radial distance"],
    calculatorHref: "/calculators/biot-savart-calculator",
    explanation: "Calculates magnetic flux density at perpendicular distance r from a long straight current. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into B = μ_0 I / (2 π r) and verify units on the linked calculator.",
    units: ["Magnetic field: Tesla (T)","Current: Ampere (A)","Distance: meter (m)"],
    whenToUse: "Use when modeling long straight wire magnetic field under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "circular-coil-magnetic-field",
    name: "Circular Current Loop Center Field",
    equation: "B = μ_0 N I / (2 R)",
    description: "Finds magnetic field at the center of a circular coil of N turns and radius R.",
    category: "Physics",
    variables: ["B = magnetic field at center","μ_0 = permeability of free space","N = turns","I = current","R = coil radius"],
    calculatorHref: "/calculators/biot-savart-calculator",
    explanation: "Finds magnetic field at the center of a circular coil of N turns and radius R. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into B = μ_0 N I / (2 R) and verify units on the linked calculator.",
    units: ["Magnetic field: Tesla (T)","Current: Ampere (A)","Radius: meter (m)"],
    whenToUse: "Use when modeling circular current loop center field under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "solenoid-magnetic-field",
    name: "Long Solenoid Interior Field",
    equation: "B = μ_0 n I",
    description: "Calculates uniform axial magnetic field inside a long tightly wound solenoid.",
    category: "Physics",
    variables: ["B = magnetic field","μ_0 = permeability of free space","n = turns per unit length (N/L)","I = current"],
    calculatorHref: "/calculators/biot-savart-calculator",
    explanation: "Calculates uniform axial magnetic field inside a long tightly wound solenoid. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into B = μ_0 n I and verify units on the linked calculator.",
    units: ["Magnetic field: Tesla (T)","Turns per meter: m⁻¹","Current: Ampere (A)"],
    whenToUse: "Use when modeling long solenoid interior field under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "parallel-plate-capacitance",
    name: "Parallel Plate Capacitance",
    equation: "C = ε_0 ε_r A / d",
    description: "Calculates capacitance from plate area, dielectric constant, and plate separation.",
    category: "Physics",
    variables: ["C = capacitance","ε_0 = vacuum permittivity","ε_r = relative permittivity","A = plate area","d = plate spacing"],
    calculatorHref: "/calculators/parallel-plate-capacitor-calculator",
    explanation: "Calculates capacitance from plate area, dielectric constant, and plate separation. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into C = ε_0 ε_r A / d and verify units on the linked calculator.",
    units: ["Capacitance: Farad (F)","Area: m²","Spacing: meter (m)"],
    whenToUse: "Use when modeling parallel plate capacitance under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "de-broglie-wavelength",
    name: "De Broglie Matter Wavelength",
    equation: "λ = h / p = h / (m v)",
    description: "Calculates wave-like wavelength associated with a moving particle of momentum p.",
    category: "Physics",
    variables: ["λ = de Broglie wavelength","h = Planck constant","p = momentum","m = mass","v = velocity"],
    calculatorHref: "/calculators/de-broglie-wavelength-calculator",
    explanation: "Calculates wave-like wavelength associated with a moving particle of momentum p. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into λ = h / p = h / (m v) and verify units on the linked calculator.",
    units: ["Wavelength: meter (m) or nm","Momentum: kg·m/s"],
    whenToUse: "Use when modeling de broglie matter wavelength under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "photon-energy",
    name: "Planck-Einstein Photon Energy",
    equation: "E = h f = h c / λ",
    description: "Calculates energy of a single photon from frequency f or wavelength λ.",
    category: "Physics",
    variables: ["E = photon energy","h = Planck constant","f = frequency","c = speed of light","λ = wavelength"],
    calculatorHref: "/calculators/photon-energy-calculator",
    explanation: "Calculates energy of a single photon from frequency f or wavelength λ. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into E = h f = h c / λ and verify units on the linked calculator.",
    units: ["Energy: Joule (J) or eV","Frequency: Hz","Wavelength: m or nm"],
    whenToUse: "Use when modeling planck-einstein photon energy under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "photoelectric-kinetic-energy",
    name: "Photoelectric Maximum Kinetic Energy",
    equation: "K_max = h f - Φ",
    description: "Relates maximum emitted photoelectron kinetic energy to photon energy and work function.",
    category: "Physics",
    variables: ["K_max = max kinetic energy","h f = incident photon energy","Φ = material work function"],
    calculatorHref: "/calculators/photoelectric-effect-calculator",
    explanation: "Relates maximum emitted photoelectron kinetic energy to photon energy and work function. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into K_max = h f - Φ and verify units on the linked calculator.",
    units: ["Energy: eV or Joule (J)","Frequency: Hz"],
    whenToUse: "Use when modeling photoelectric maximum kinetic energy under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "compton-wavelength-shift",
    name: "Compton Scattering Wavelength Shift",
    equation: "Δλ = (h / (m_e c)) (1 - cosθ)",
    description: "Calculates shift in photon wavelength after scattering off a stationary electron.",
    category: "Physics",
    variables: ["Δλ = wavelength shift","h = Planck constant","m_e = electron mass","c = speed of light","θ = scattering angle"],
    calculatorHref: "/calculators/compton-scattering-calculator",
    explanation: "Calculates shift in photon wavelength after scattering off a stationary electron. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into Δλ = (h / (m_e c)) (1 - cosθ) and verify units on the linked calculator.",
    units: ["Wavelength shift: pm or m","Angle: degrees or radians"],
    whenToUse: "Use when modeling compton scattering wavelength shift under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "bohr-energy-level",
    name: "Bohr Hydrogen-Like Energy Level",
    equation: "E_n = -13.6 Z² / n² eV",
    description: "Gives bound electron energy in quantum level n for atomic number Z.",
    category: "Physics",
    variables: ["E_n = energy of level n","Z = atomic number","n = principal quantum number"],
    calculatorHref: "/calculators/bohr-rydberg-calculator",
    explanation: "Gives bound electron energy in quantum level n for atomic number Z. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into E_n = -13.6 Z² / n² eV and verify units on the linked calculator.",
    units: ["Energy: electron-volt (eV) or Joule (J)"],
    whenToUse: "Use when modeling bohr hydrogen-like energy level under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "rydberg-transition-wavelength",
    name: "Rydberg Spectral Transition Formula",
    equation: "1 / λ = R_H Z² (1/n_1² - 1/n_2²)",
    description: "Calculates wavelength of emitted or absorbed light between energy levels n_2 and n_1.",
    category: "Physics",
    variables: ["λ = transition wavelength","R_H = Rydberg constant","Z = atomic number","n_1 = lower level","n_2 = upper level"],
    calculatorHref: "/calculators/bohr-rydberg-calculator",
    explanation: "Calculates wavelength of emitted or absorbed light between energy levels n_2 and n_1. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into 1 / λ = R_H Z² (1/n_1² - 1/n_2²) and verify units on the linked calculator.",
    units: ["Wavelength: nm or m"],
    whenToUse: "Use when modeling rydberg spectral transition formula under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "radioactive-decay-law",
    name: "Radioactive Decay Law",
    equation: "N(t) = N_0 e^(-λ t)",
    description: "Calculates remaining undecayed nuclei or activity after time t.",
    category: "Physics",
    variables: ["N(t) = remaining quantity","N_0 = initial quantity","λ = decay constant","t = elapsed time"],
    calculatorHref: "/calculators/radioactive-decay-calculator",
    explanation: "Calculates remaining undecayed nuclei or activity after time t. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into N(t) = N_0 e^(-λ t) and verify units on the linked calculator.",
    units: ["Decay constant: s⁻¹, min⁻¹, or yr⁻¹","Time: s, min, hr, or yr"],
    whenToUse: "Use when modeling radioactive decay law under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "half-life-decay-constant",
    name: "Half-Life & Decay Constant Relation",
    equation: "t_{1/2} = ln(2) / λ",
    description: "Connects radioactive half-life directly with exponential decay constant λ.",
    category: "Physics",
    variables: ["t_{1/2} = half-life","λ = decay constant"],
    calculatorHref: "/calculators/radioactive-decay-calculator",
    explanation: "Connects radioactive half-life directly with exponential decay constant λ. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into t_{1/2} = ln(2) / λ and verify units on the linked calculator.",
    units: ["Half-life: s, min, hr, day, or yr","Decay constant: s⁻¹"],
    whenToUse: "Use when modeling half-life & decay constant relation under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "mean-lifetime-decay",
    name: "Mean Radioactive Lifetime",
    equation: "τ = 1 / λ = t_{1/2} / ln(2)",
    description: "Calculates average lifetime of an unstable nucleus before decay.",
    category: "Physics",
    variables: ["τ = mean lifetime","λ = decay constant","t_{1/2} = half-life"],
    calculatorHref: "/calculators/radioactive-decay-calculator",
    explanation: "Calculates average lifetime of an unstable nucleus before decay. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into τ = 1 / λ = t_{1/2} / ln(2) and verify units on the linked calculator.",
    units: ["Lifetime: s or yr"],
    whenToUse: "Use when modeling mean radioactive lifetime under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "lorentz-factor-gamma",
    name: "Relativistic Lorentz Factor",
    equation: "γ = 1 / √(1 - v²/c²)",
    description: "Defines time dilation and length contraction factor for speed v < c.",
    category: "Physics",
    variables: ["γ = Lorentz factor","v = relative speed","c = speed of light"],
    calculatorHref: "/calculators/special-relativity-calculator",
    explanation: "Defines time dilation and length contraction factor for speed v < c. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into γ = 1 / √(1 - v²/c²) and verify units on the linked calculator.",
    units: ["Lorentz factor: dimensionless (γ ≥ 1)","Speed ratio: v/c < 1"],
    whenToUse: "Use when modeling relativistic lorentz factor under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "relativistic-time-dilation",
    name: "Relativistic Time Dilation",
    equation: "Δt = γ Δt_0",
    description: "Relates dilated time interval in moving frame to proper time interval.",
    category: "Physics",
    variables: ["Δt = dilated time interval","γ = Lorentz factor","Δt_0 = proper time interval"],
    calculatorHref: "/calculators/special-relativity-calculator",
    explanation: "Relates dilated time interval in moving frame to proper time interval. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into Δt = γ Δt_0 and verify units on the linked calculator.",
    units: ["Time: second (s)"],
    whenToUse: "Use when modeling relativistic time dilation under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "relativistic-length-contraction",
    name: "Relativistic Length Contraction",
    equation: "L = L_0 / γ",
    description: "Calculates contracted length along direction of relative motion.",
    category: "Physics",
    variables: ["L = contracted length","L_0 = proper length","γ = Lorentz factor"],
    calculatorHref: "/calculators/special-relativity-calculator",
    explanation: "Calculates contracted length along direction of relative motion. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into L = L_0 / γ and verify units on the linked calculator.",
    units: ["Length: meter (m)"],
    whenToUse: "Use when modeling relativistic length contraction under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "hydrostatic-pressure-alt",
    name: "Gauge Pressure in Liquid Column",
    equation: "P_gauge = ρ g h",
    description: "Calculates excess pressure above ambient atmospheric pressure at depth h.",
    category: "Physics",
    variables: ["P_gauge = gauge pressure","ρ = fluid density","g = gravitational acceleration","h = fluid column height"],
    calculatorHref: "/calculators/hydrostatic-pressure-calculator",
    explanation: "Calculates excess pressure above ambient atmospheric pressure at depth h. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into P_gauge = ρ g h and verify units on the linked calculator.",
    units: ["Pressure: Pascal (Pa) or kPa","Depth: meter (m)"],
    whenToUse: "Use when modeling gauge pressure in liquid column under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "electrical-resistivity-resistance",
    name: "Conductor Resistance from Resistivity",
    equation: "R = ρ L / A",
    description: "Calculates electrical resistance of a uniform conductor from resistivity, length, and area.",
    category: "Physics",
    variables: ["R = resistance","ρ = electrical resistivity","L = conductor length","A = cross-sectional area"],
    calculatorHref: "/calculators/resistivity-resistance-calculator",
    explanation: "Calculates electrical resistance of a uniform conductor from resistivity, length, and area. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into R = ρ L / A and verify units on the linked calculator.",
    units: ["Resistance: Ohm (Ω)","Resistivity: Ω·m","Length: meter (m)","Area: m²"],
    whenToUse: "Use when modeling conductor resistance from resistivity under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "ac-power-factor",
    name: "AC Power Factor Relation",
    equation: "PF = cos(φ) = P / S",
    description: "Relates real power P and apparent power S through phase angle φ.",
    category: "Physics",
    variables: ["PF = power factor","φ = voltage-current phase angle","P = real power (W)","S = apparent power (VA)"],
    calculatorHref: "/calculators/power-factor-ac-calculator",
    explanation: "Relates real power P and apparent power S through phase angle φ. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into PF = cos(φ) = P / S and verify units on the linked calculator.",
    units: ["Power factor: 0 to 1","Real power: Watt (W)","Apparent power: VA"],
    whenToUse: "Use when modeling ac power factor relation under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "work-energy-theorem",
    name: "Work-Energy Theorem",
    equation: "W_net = ΔK = ½ m (v² - u²)",
    description: "States that net work done by all forces on a particle equals its change in kinetic energy.",
    category: "Physics",
    variables: ["W_net = net work","ΔK = change in kinetic energy","m = mass","v = final speed","u = initial speed"],
    calculatorHref: "/calculators/work-energy-theorem-calculator",
    explanation: "States that net work done by all forces on a particle equals its change in kinetic energy. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into W_net = ΔK = ½ m (v² - u²) and verify units on the linked calculator.",
    units: ["Work & energy: Joule (J)","Mass: kg","Speed: m/s"],
    whenToUse: "Use when modeling work-energy theorem under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    slug: "center-of-mass-position",
    name: "Center of Mass Coordinates",
    equation: "x_cm = Σ(m_i x_i) / Σ(m_i)",
    description: "Finds mass-weighted average position of a discrete particle system.",
    category: "Physics",
    variables: ["x_cm = center of mass position","m_i = mass of particle i","x_i = position of particle i"],
    calculatorHref: "/calculators/center-of-mass-calculator",
    explanation: "Finds mass-weighted average position of a discrete particle system. Use consistent SI units before substituting values.",
    example: "Substitute known SI quantities into x_cm = Σ(m_i x_i) / Σ(m_i) and verify units on the linked calculator.",
    units: ["Position: meter (m)","Mass: kg"],
    whenToUse: "Use when modeling center of mass coordinates under standard textbook/laboratory assumptions.",
    commonMistakes: ["Mixing non-SI units without converting first.","Rounding intermediate values too early."],
    applications: ["Physics problem solving","Laboratory verification and analysis"],
    relatedGuides: ["/guides/physics-fundamentals"],
  },
  {
    "slug": "boyles-law",
    "name": "Boyle's Law",
    "equation": "P₁ × V₁ = P₂ × V₂",
    "description": "States that gas pressure is inversely proportional to volume at constant temperature and mole count.",
    "category": "Chemistry",
    "subCategory": "Gas Laws",
    "variables": [
      "P₁ = initial pressure",
      "V₁ = initial volume",
      "P₂ = final pressure",
      "V₂ = final volume"
    ],
    "calculatorHref": "/calculators/boyles-law-calculator",
    "explanation": "Because pressure and volume are multiplied on each side, any consistent pressure and volume units work as long as both sides match.",
    "example": "If 4.0 L of gas at 1.0 atm is compressed to 2.0 L at constant T, P₂ = (1.0 × 4.0) / 2.0 = 2.0 atm.",
    "units": [
      "Pressure: atm, kPa, mmHg",
      "Volume: L, mL"
    ],
    "whenToUse": "Use for isothermal compression or expansion of a fixed amount of gas.",
    "commonMistakes": [
      "Assuming temperature stays constant during rapid adiabatic compression."
    ],
    "applications": [
      "Syringe and piston volume scaling",
      "Barometric pressure-volume shifts"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "charles-law",
    "name": "Charles's Law",
    "equation": "V₁ / T₁ = V₂ / T₂",
    "description": "States that gas volume is directly proportional to Kelvin temperature at constant pressure.",
    "category": "Chemistry",
    "subCategory": "Gas Laws",
    "variables": [
      "V₁ = initial volume",
      "T₁ = initial absolute temperature (K)",
      "V₂ = final volume",
      "T₂ = final absolute temperature (K)"
    ],
    "calculatorHref": "/calculators/charles-law-calculator",
    "explanation": "Temperatures must be in Kelvin because volume does not scale linearly with °C.",
    "example": "Heating 2.0 L of gas from 200 K to 400 K at constant pressure yields V₂ = 2.0 × (400 / 200) = 4.0 L.",
    "units": [
      "Volume: L, mL, m³",
      "Temperature: K"
    ],
    "whenToUse": "Use for constant-pressure thermal expansion or contraction of a gas.",
    "commonMistakes": [
      "Using °C in V₁/T₁ = V₂/T₂."
    ],
    "applications": [
      "Thermal expansion of gases",
      "Balloon and cylinder temperature checks"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "combined-gas-law",
    "name": "Combined Gas Law",
    "equation": "(P₁ × V₁) / T₁ = (P₂ × V₂) / T₂",
    "description": "Combines Boyle's and Charles's laws for a fixed quantity of gas undergoing changes in P, V, and T.",
    "category": "Chemistry",
    "subCategory": "Gas Laws",
    "variables": [
      "P₁, P₂ = initial and final pressure",
      "V₁, V₂ = initial and final volume",
      "T₁, T₂ = initial and final temperature (K)"
    ],
    "calculatorHref": "/calculators/combined-gas-law-calculator",
    "explanation": "Assumes moles n remain constant while pressure, volume, and Kelvin temperature change simultaneously.",
    "example": "Convert wet or non-STP gas volumes to STP conditions (273.15 K, 1 atm) when moles are fixed.",
    "units": [
      "Pressure: atm, kPa",
      "Volume: L",
      "Temperature: K"
    ],
    "whenToUse": "Use when moles are constant and two or three of P, V, and T change.",
    "commonMistakes": [
      "Forgetting to convert °C to K."
    ],
    "applications": [
      "STP volume normalization",
      "Weather balloon ascent modeling"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "daltons-law",
    "name": "Dalton's Law of Partial Pressures",
    "equation": "P_total = P₁ + P₂ + ... = x_i × P_total",
    "description": "Total pressure of a non-reacting gas mixture equals the sum of component partial pressures.",
    "category": "Chemistry",
    "subCategory": "Gas Laws",
    "variables": [
      "P_total = total mixture pressure",
      "P_i = partial pressure of gas i",
      "x_i = mole fraction of gas i"
    ],
    "calculatorHref": "/calculators/daltons-law-calculator",
    "explanation": "Each gas exerts pressure as if alone in the container; partial pressure also equals mole fraction times total pressure.",
    "example": "If O₂ has mole fraction 0.21 in air at 1.00 atm, P(O₂) = 0.21 × 1.00 = 0.21 atm.",
    "units": [
      "Pressure: atm, kPa, bar"
    ],
    "whenToUse": "Use for gas mixtures and gas collection over water (subtracting vapor pressure of water).",
    "commonMistakes": [
      "Forgetting to subtract water vapor pressure when collecting gas over water."
    ],
    "applications": [
      "Gas collection over water",
      "Partial pressure calculations in mixtures"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "grahams-law",
    "name": "Graham's Law of Effusion",
    "equation": "r₁ / r₂ = √(M₂ / M₁)",
    "description": "Rates of effusion or diffusion of two gases at equal T and P vary inversely with square root of molar mass.",
    "category": "Chemistry",
    "subCategory": "Gas Laws",
    "variables": [
      "r₁, r₂ = effusion or diffusion rates of gases 1 and 2",
      "M₁, M₂ = molar masses of gases 1 and 2 (g/mol)"
    ],
    "calculatorHref": "/calculators/grahams-law-calculator",
    "explanation": "Lighter gas molecules move faster on average at the same temperature and effuse faster through a pinhole.",
    "example": "He (4.00 g/mol) vs O₂ (32.00 g/mol): r(He)/r(O₂) = √(32/4) = √8 ≈ 2.83 times faster.",
    "units": [
      "Rate ratio: dimensionless",
      "Molar mass: g/mol"
    ],
    "whenToUse": "Use to compare effusion rates, diffusion distances, or estimate unknown molar mass.",
    "commonMistakes": [
      "Putting M₁/M₂ inside the square root instead of M₂/M₁."
    ],
    "applications": [
      "Gas separation and effusion estimates",
      "Molar mass determination"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "poh-relationship",
    "name": "pOH & Autoionization of Water",
    "equation": "pOH = -log₁₀[OH⁻],  pH + pOH = 14.00 (at 25°C)",
    "description": "Relates hydroxide ion concentration to pOH and connects pH and pOH via Kw at 25°C.",
    "category": "Chemistry",
    "subCategory": "Acids & Bases",
    "variables": [
      "[OH⁻] = hydroxide ion molar concentration (mol/L)",
      "pOH = negative base-10 log of [OH⁻]",
      "pH = negative base-10 log of [H₃O⁺]"
    ],
    "calculatorHref": "/calculators/poh-calculator",
    "explanation": "pH + pOH = 14.00 strictly applies at 25°C where Kw = 1.0 × 10⁻¹⁴.",
    "example": "If [OH⁻] = 1.0 × 10⁻³ M at 25°C, pOH = 3.00 and pH = 11.00.",
    "units": [
      "Concentration: mol/L (M)",
      "pH / pOH: dimensionless"
    ],
    "whenToUse": "Use for basic solutions or converting between [OH⁻], pOH, and pH at 25°C.",
    "commonMistakes": [
      "Using pH + pOH = 14 at temperatures far from 25°C without adjusting pKw."
    ],
    "applications": [
      "Base solution preparation",
      "Titration and pH verification"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "henderson-hasselbalch",
    "name": "Henderson-Hasselbalch Equation",
    "equation": "pH = pK_a + log₁₀([A⁻] / [HA])",
    "description": "Estimates the pH of a buffer solution from acid dissociation constant pKa and conjugate base/acid ratio.",
    "category": "Chemistry",
    "subCategory": "Acids & Bases",
    "variables": [
      "pH = buffer solution pH",
      "pK_a = -log₁₀(K_a)",
      "[A⁻] = conjugate base molarity (M)",
      "[HA] = weak acid molarity (M)"
    ],
    "calculatorHref": "/calculators/henderson-hasselbalch-calculator",
    "explanation": "When [A⁻] = [HA], log₁₀(1) = 0 so pH = pKa, giving maximum buffer capacity.",
    "example": "For acetic acid (pKa ≈ 4.76) with equal [CH₃COO⁻] and [CH₃COOH], buffer pH = 4.76.",
    "units": [
      "pH / pKa: dimensionless",
      "Concentrations: mol/L (M)"
    ],
    "whenToUse": "Use for weak acid / conjugate base buffer systems where approximation holds.",
    "commonMistakes": [
      "Swapping [HA] and [A⁻] inside the log ratio."
    ],
    "applications": [
      "Buffer formulation in analytical chemistry",
      "Biochemical pH control"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "percent-composition-mass",
    "name": "Percent Composition by Mass",
    "equation": "% Element = (Mass of element in 1 mol compound / Molar mass of compound) × 100%",
    "description": "Determines the percentage by mass of each element present in a chemical compound.",
    "category": "Chemistry",
    "subCategory": "Stoichiometry",
    "variables": [
      "Mass of element in 1 mol = subscript × atomic mass (g/mol)",
      "Molar mass of compound = total mass of 1 mol (g/mol)"
    ],
    "calculatorHref": "/calculators/percent-composition-calculator",
    "explanation": "Multiply atomic mass by the element's formula subscript before dividing by compound molar mass.",
    "example": "In H₂O (18.02 g/mol), % H = (2 × 1.008 / 18.02) × 100% ≈ 11.19%.",
    "units": [
      "Percentage: %",
      "Mass / Molar mass: g/mol"
    ],
    "whenToUse": "Use for elemental analysis, empirical formula checks, and ore/compound purity.",
    "commonMistakes": [
      "Forgetting to multiply atomic mass by the element subscript."
    ],
    "applications": [
      "Empirical formula determination",
      "Material composition analysis"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "ppm-concentration",
    "name": "Parts Per Million (ppm) & Billion (ppb)",
    "equation": "ppm = (m_solute / m_solution) × 10⁶,  ppb = (m_solute / m_solution) × 10⁹",
    "description": "Expresses trace concentrations in parts per million (ppm) or parts per billion (ppb).",
    "category": "Chemistry",
    "subCategory": "Solutions",
    "variables": [
      "m_solute = mass of solute",
      "m_solution = total mass of solution",
      "ppm / ppb = trace concentration"
    ],
    "calculatorHref": "/calculators/ppm-ppb-calculator",
    "explanation": "In dilute aqueous solutions where density ≈ 1 g/mL, 1 mg/L ≈ 1 ppm.",
    "example": "5 mg of solute in 1 kg (1,000,000 mg) of solution equals 5 ppm.",
    "units": [
      "ppm",
      "ppb",
      "mg/L (dilute aqueous approx.)"
    ],
    "whenToUse": "Use for water quality, environmental testing, and trace analytical standards.",
    "commonMistakes": [
      "Mixing grams and milligrams without converting to the same mass unit first."
    ],
    "applications": [
      "Water quality and environmental analysis",
      "Trace standard preparation"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "calorimetry-heat",
    "name": "Calorimetry Sensible Heat",
    "equation": "q = m × c × ΔT",
    "description": "Calculates heat absorbed or released when a substance of mass m and specific heat c changes temperature by ΔT.",
    "category": "Chemistry",
    "subCategory": "Thermochemistry",
    "variables": [
      "q = heat transferred (J)",
      "m = mass (g or kg)",
      "c = specific heat capacity (J/(g·°C) or J/(kg·K))",
      "ΔT = T_final - T_initial"
    ],
    "calculatorHref": "/calculators/calorimetry-heat-calculator",
    "explanation": "A positive q means endothermic heat absorption; a negative q means exothermic heat release.",
    "example": "Heating 100 g of water (c = 4.184 J/(g·°C)) by 10 °C requires q = 100 × 4.184 × 10 = 4184 J.",
    "units": [
      "Heat: J or kJ",
      "Mass: g or kg",
      "Specific heat: J/(g·°C)"
    ],
    "whenToUse": "Use when temperature changes without a phase transition.",
    "commonMistakes": [
      "Reversing ΔT as T_initial - T_final, which flips the sign of q."
    ],
    "applications": [
      "Coffee-cup calorimetry",
      "Specific heat measurements"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "enthalpy-reaction",
    "name": "Reaction Enthalpy Change",
    "equation": "ΔH_rxn = n × ΔH_molar",
    "description": "Scales molar enthalpy change ΔH by moles n of limiting reactant or reference species.",
    "category": "Chemistry",
    "subCategory": "Thermochemistry",
    "variables": [
      "ΔH_rxn = total enthalpy change (kJ)",
      "n = moles of reference substance (mol)",
      "ΔH_molar = molar enthalpy change (kJ/mol)"
    ],
    "calculatorHref": "/calculators/enthalpy-change-calculator",
    "explanation": "Exothermic reactions have ΔH < 0; endothermic reactions have ΔH > 0.",
    "example": "If ΔH_comb = -890 kJ/mol for CH₄ and 0.50 mol burns, ΔH_rxn = 0.50 × (-890) = -445 kJ.",
    "units": [
      "Enthalpy change: kJ or J",
      "Moles: mol"
    ],
    "whenToUse": "Use to find heat released or absorbed for a given molar amount in a reaction.",
    "commonMistakes": [
      "Forgetting to divide given ΔH by the stoichiometric coefficient if ΔH is per mole of reaction."
    ],
    "applications": [
      "Combustion and thermochemical calculations",
      "Process heat estimation"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "gibbs-free-energy",
    "name": "Gibbs Free Energy Equation",
    "equation": "ΔG = ΔH - T × ΔS",
    "description": "Determines thermodynamic spontaneity at constant temperature and pressure from enthalpy and entropy changes.",
    "category": "Chemistry",
    "subCategory": "Thermodynamics",
    "variables": [
      "ΔG = Gibbs free energy change (kJ)",
      "ΔH = enthalpy change (kJ)",
      "T = absolute temperature (K)",
      "ΔS = entropy change (kJ/K)"
    ],
    "calculatorHref": "/calculators/gibbs-free-energy-calculator",
    "explanation": "Convert ΔS from J/K to kJ/K (divide by 1000) when ΔH and ΔG are in kJ, and use Kelvin for T.",
    "example": "ΔG < 0 indicates a spontaneous forward process at constant T and P.",
    "units": [
      "ΔG, ΔH: kJ",
      "ΔS: kJ/K or J/K",
      "T: K"
    ],
    "whenToUse": "Use to predict reaction spontaneity and equilibrium direction at temperature T.",
    "commonMistakes": [
      "Adding ΔH in kJ and TΔS in J without matching units."
    ],
    "applications": [
      "Reaction spontaneity analysis",
      "Phase change temperature estimation"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "first-order-half-life",
    "name": "First-Order Kinetics & Half-Life",
    "equation": "[A]_t = [A]₀ × e^(-k·t),  t₁/₂ = ln(2) / k",
    "description": "Models exponential reactant decay and concentration-independent half-life in first-order reactions.",
    "category": "Chemistry",
    "subCategory": "Kinetics",
    "variables": [
      "[A]_t = concentration at time t",
      "[A]₀ = initial concentration",
      "k = first-order rate constant (s⁻¹)",
      "t₁/₂ = half-life (s)"
    ],
    "calculatorHref": "/calculators/first-order-kinetics-calculator",
    "explanation": "First-order half-life depends only on rate constant k (t₁/₂ ≈ 0.6931 / k) and does not depend on [A]₀.",
    "example": "If k = 0.010 s⁻¹, t₁/₂ = 0.6931 / 0.010 ≈ 69.3 s.",
    "units": [
      "Rate constant: s⁻¹ or min⁻¹",
      "Time: s or min"
    ],
    "whenToUse": "Use for first-order chemical decompositions and radioactive decay modeling.",
    "commonMistakes": [
      "Using t₁/₂ = 0.693/k for zero-order or second-order reactions."
    ],
    "applications": [
      "Reaction half-life estimation",
      "Concentration vs time decay tracking"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "arrhenius-rate",
    "name": "Arrhenius Equation",
    "equation": "k = A × e^(-E_a / (R × T))",
    "description": "Relates reaction rate constant k to activation energy Ea, pre-exponential factor A, and Kelvin temperature T.",
    "category": "Chemistry",
    "subCategory": "Kinetics",
    "variables": [
      "k = rate constant",
      "A = frequency factor",
      "E_a = activation energy (J/mol)",
      "R = 8.314 J/(mol·K)",
      "T = temperature (K)"
    ],
    "calculatorHref": "/calculators/arrhenius-equation-calculator",
    "explanation": "Higher temperature or lower activation energy increases k exponentially.",
    "example": "Use R = 8.314 J/(mol·K) and express Ea in J/mol when evaluating Ea / (R·T).",
    "units": [
      "Activation energy: J/mol or kJ/mol",
      "Temperature: K"
    ],
    "whenToUse": "Use to model temperature dependence of reaction rate constants and find Ea.",
    "commonMistakes": [
      "Using Ea in kJ/mol while R is in J/(mol·K) without multiplying Ea by 1000."
    ],
    "applications": [
      "Temperature sensitivity of reaction rates",
      "Activation energy determination"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "faraday-electrolysis",
    "name": "Faraday's First Law of Electrolysis",
    "equation": "m = (I × t × M) / (n × F)",
    "description": "Calculates mass of substance liberated or deposited at an electrode during electrolysis.",
    "category": "Chemistry",
    "subCategory": "Electrochemistry",
    "variables": [
      "m = mass deposited (g)",
      "I = current (A)",
      "t = time (s)",
      "M = molar mass (g/mol)",
      "n = moles of electrons per ion",
      "F = Faraday constant (96485 C/mol)"
    ],
    "calculatorHref": "/calculators/faradays-electrolysis-calculator",
    "explanation": "Total charge Q = I × t in coulombs; divide by (n × F) to get moles of substance, then multiply by M.",
    "example": "Convert time from minutes or hours into seconds before calculating Q = I × t.",
    "units": [
      "Mass: g",
      "Current: A",
      "Time: s",
      "F: 96485 C/mol"
    ],
    "whenToUse": "Use for electroplating, electrolysis yield, and coulometry calculations.",
    "commonMistakes": [
      "Leaving time in minutes instead of converting to seconds."
    ],
    "applications": [
      "Electroplating thickness/mass estimates",
      "Electrochemical coulometry"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "nernst-potential",
    "name": "Nernst Equation",
    "equation": "E = E° - ((R × T) / (n × F)) × ln(Q)",
    "description": "Calculates electrochemical cell potential E under non-standard concentrations or pressures.",
    "category": "Chemistry",
    "subCategory": "Electrochemistry",
    "variables": [
      "E = cell potential (V)",
      "E° = standard cell potential (V)",
      "R = 8.314 J/(mol·K)",
      "T = temperature (K)",
      "n = transferred electrons",
      "F = 96485 C/mol",
      "Q = reaction quotient"
    ],
    "calculatorHref": "/calculators/nernst-equation-calculator",
    "explanation": "At 298.15 K (25°C), (R·T)/F ≈ 0.02569 V, so E = E° - (0.02569 / n) × ln(Q).",
    "example": "When Q = 1, ln(1) = 0, so cell potential E equals standard potential E°.",
    "units": [
      "Potential: V",
      "Temperature: K"
    ],
    "whenToUse": "Use when ion activities/concentrations or gas pressures differ from standard 1 M / 1 bar states.",
    "commonMistakes": [
      "Putting reactants over products in reaction quotient Q."
    ],
    "applications": [
      "Concentration cells",
      "Non-standard galvanic cell voltage"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "raoult-vapor-pressure",
    "name": "Raoult's Law (Ideal Solution)",
    "equation": "P_solution = x_solvent × P°_solvent",
    "description": "Relates vapor pressure of an ideal solution to solvent mole fraction and pure solvent vapor pressure.",
    "category": "Chemistry",
    "subCategory": "Solutions",
    "variables": [
      "P_solution = vapor pressure of solution",
      "x_solvent = mole fraction of solvent",
      "P°_solvent = vapor pressure of pure solvent"
    ],
    "calculatorHref": "/calculators/raoults-law-vapor-pressure-calculator",
    "explanation": "Adding a non-volatile solute lowers solvent mole fraction below 1, reducing vapor pressure.",
    "example": "If x_solvent = 0.90 and P°_solvent = 23.8 mmHg, P_solution = 0.90 × 23.8 = 21.42 mmHg.",
    "units": [
      "Pressure: mmHg, kPa, atm",
      "Mole fraction: dimensionless"
    ],
    "whenToUse": "Use for ideal solutions with a volatile solvent and non-volatile or ideal solute.",
    "commonMistakes": [
      "Using solute mole fraction instead of solvent mole fraction."
    ],
    "applications": [
      "Vapor pressure lowering calculations",
      "Colligative property analysis"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "empirical-formula-mass-ratio-formula",
    "name": "Empirical Formula Mass Ratio Formula",
    "equation": "m_ratio = m_element / M_atomic",
    "description": "Calculates molar ratio from element mass and atomic mass.",
    "category": "Chemistry",
    "subCategory": "Stoichiometry",
    "variables": [
      "mass_ratio = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/empirical-formula-mass-ratio-calculator",
    "explanation": "Applies Empirical Formula Mass Ratio Formula for Stoichiometry analysis using consistent units.",
    "example": "Sample input mass_ratio = 1.0 evaluated via mass_ratio / 12.011.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving stoichiometry & mole analysis problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Stoichiometry & Mole Analysis",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "molecular-formula-multiplier-formula",
    "name": "Molecular Formula Multiplier Formula",
    "equation": "n = M_molar / M_empirical",
    "description": "Finds integer multiplier relating empirical formula to molecular formula.",
    "category": "Chemistry",
    "subCategory": "Stoichiometry",
    "variables": [
      "molar_mass_ratio = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/molecular-formula-multiplier-calculator",
    "explanation": "Applies Molecular Formula Multiplier Formula for Stoichiometry analysis using consistent units.",
    "example": "Sample input molar_mass_ratio = 180.16 evaluated via molar_mass_ratio / 30.026.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving stoichiometry & mole analysis problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Stoichiometry & Mole Analysis",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "theoretical-yield-from-limiting-moles-formula",
    "name": "Theoretical Yield From Limiting Moles Formula",
    "equation": "m_theoretical = n_limiting × stoichiometric_ratio × M_product",
    "description": "Calculates theoretical product mass from limiting reactant moles.",
    "category": "Chemistry",
    "subCategory": "Stoichiometry",
    "variables": [
      "limiting_moles = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/theoretical-yield-from-limiting-moles-calculator",
    "explanation": "Applies Theoretical Yield From Limiting Moles Formula for Stoichiometry analysis using consistent units.",
    "example": "Sample input limiting_moles = 2.0 evaluated via limiting_moles * 18.015.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving stoichiometry & mole analysis problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Stoichiometry & Mole Analysis",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "percent-recovery-calculation-formula",
    "name": "Percent Recovery Calculation Formula",
    "equation": "% Recovery = (m_recovered / m_initial) × 100%",
    "description": "Computes percentage of material recovered after purification or separation.",
    "category": "Chemistry",
    "subCategory": "Stoichiometry",
    "variables": [
      "recovered_mass = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/percent-recovery-calculation-calculator",
    "explanation": "Applies Percent Recovery Calculation Formula for Stoichiometry analysis using consistent units.",
    "example": "Sample input recovered_mass = 8.5 evaluated via (recovered_mass / 10.0) * 100.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving stoichiometry & mole analysis problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Stoichiometry & Mole Analysis",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "excess-reactant-remaining-moles-formula",
    "name": "Excess Reactant Remaining Moles Formula",
    "equation": "n_excess_rem = n_excess_init - n_excess_reacted",
    "description": "Determines unreacted moles of excess reagent after completion.",
    "category": "Chemistry",
    "subCategory": "Stoichiometry",
    "variables": [
      "initial_excess_moles = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/excess-reactant-remaining-moles-calculator",
    "explanation": "Applies Excess Reactant Remaining Moles Formula for Stoichiometry analysis using consistent units.",
    "example": "Sample input initial_excess_moles = 1.5 evaluated via Math.max(0, initial_excess_moles - 0.5).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving stoichiometry & mole analysis problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Stoichiometry & Mole Analysis",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "combustion-carbon-moles-from-co2-formula",
    "name": "Combustion Carbon Moles From CO2 Formula",
    "equation": "n_C = n_CO2 × 1",
    "description": "Extracts moles of carbon atoms from moles of carbon dioxide produced.",
    "category": "Chemistry",
    "subCategory": "Stoichiometry",
    "variables": [
      "co2_moles = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/combustion-carbon-moles-from-co2-calculator",
    "explanation": "Applies Combustion Carbon Moles From CO2 Formula for Stoichiometry analysis using consistent units.",
    "example": "Sample input co2_moles = 0.75 evaluated via co2_moles * 1.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving stoichiometry & mole analysis problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Stoichiometry & Mole Analysis",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "combustion-hydrogen-moles-from-h2o-formula",
    "name": "Combustion Hydrogen Moles From H2O Formula",
    "equation": "n_H = n_H2O × 2",
    "description": "Extracts moles of hydrogen atoms from moles of water produced.",
    "category": "Chemistry",
    "subCategory": "Stoichiometry",
    "variables": [
      "h2o_moles = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/combustion-hydrogen-moles-from-h2o-calculator",
    "explanation": "Applies Combustion Hydrogen Moles From H2O Formula for Stoichiometry analysis using consistent units.",
    "example": "Sample input h2o_moles = 1.2 evaluated via h2o_moles * 2.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving stoichiometry & mole analysis problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Stoichiometry & Mole Analysis",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "hydrate-water-moles-loss-formula",
    "name": "Hydrate Water Moles Loss Formula",
    "equation": "n_H2O = Δm_H2O / 18.015",
    "description": "Calculates moles of water driven off from a hydrated salt.",
    "category": "Chemistry",
    "subCategory": "Stoichiometry",
    "variables": [
      "mass_loss_g = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/hydrate-water-moles-loss-calculator",
    "explanation": "Applies Hydrate Water Moles Loss Formula for Stoichiometry analysis using consistent units.",
    "example": "Sample input mass_loss_g = 3.6 evaluated via mass_loss_g / 18.015.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving stoichiometry & mole analysis problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Stoichiometry & Mole Analysis",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "anhydrous-salt-residue-mass-formula",
    "name": "Anhydrous Salt Residue Mass Formula",
    "equation": "m_anhydrous = m_hydrate - m_water",
    "description": "Calculates remaining anhydrous salt mass after dehydration.",
    "category": "Chemistry",
    "subCategory": "Stoichiometry",
    "variables": [
      "hydrate_mass_g = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/anhydrous-salt-residue-mass-calculator",
    "explanation": "Applies Anhydrous Salt Residue Mass Formula for Stoichiometry analysis using consistent units.",
    "example": "Sample input hydrate_mass_g = 24.96 evaluated via hydrate_mass_g - 9.0.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving stoichiometry & mole analysis problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Stoichiometry & Mole Analysis",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "titration-analyte-moles-formula",
    "name": "Titration Analyte Moles Formula",
    "equation": "n_analyte = n_titrant_eq × stoichiometry",
    "description": "Determines moles of analyte from titrant amount at equivalence.",
    "category": "Chemistry",
    "subCategory": "Stoichiometry",
    "variables": [
      "titrant_molarity_x_vol = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/titration-analyte-moles-calculator",
    "explanation": "Applies Titration Analyte Moles Formula for Stoichiometry analysis using consistent units.",
    "example": "Sample input titrant_molarity_x_vol = 0.025 evaluated via titrant_molarity_x_vol * 1.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving stoichiometry & mole analysis problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Stoichiometry & Mole Analysis",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "back-titration-excess-moles-formula",
    "name": "Back Titration Excess Moles Formula",
    "equation": "n_excess = n_reagent_added - n_back_titrated",
    "description": "Finds unreacted excess reagent in back-titration analysis.",
    "category": "Chemistry",
    "subCategory": "Stoichiometry",
    "variables": [
      "total_acid_moles = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/back-titration-excess-moles-calculator",
    "explanation": "Applies Back Titration Excess Moles Formula for Stoichiometry analysis using consistent units.",
    "example": "Sample input total_acid_moles = 0.05 evaluated via Math.max(0, total_acid_moles - 0.018).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving stoichiometry & mole analysis problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Stoichiometry & Mole Analysis",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "gravimetric-precipitate-moles-formula",
    "name": "Gravimetric Precipitate Moles Formula",
    "equation": "n_precipitate = m_precipitate / M_precipitate",
    "description": "Converts isolated precipitate mass into moles.",
    "category": "Chemistry",
    "subCategory": "Stoichiometry",
    "variables": [
      "precipitate_mass_g = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/gravimetric-precipitate-moles-calculator",
    "explanation": "Applies Gravimetric Precipitate Moles Formula for Stoichiometry analysis using consistent units.",
    "example": "Sample input precipitate_mass_g = 1.433 evaluated via precipitate_mass_g / 143.32.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving stoichiometry & mole analysis problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Stoichiometry & Mole Analysis",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "mass-percent-of-solution-formula",
    "name": "Mass Percent of Solution Formula",
    "equation": "w/w % = (m_solute / m_solution) × 100%",
    "description": "Calculates solute mass percentage of total solution mass.",
    "category": "Chemistry",
    "subCategory": "Solutions",
    "variables": [
      "solute_g = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/mass-percent-of-solution-calculator",
    "explanation": "Applies Mass Percent of Solution Formula for Solutions analysis using consistent units.",
    "example": "Sample input solute_g = 15 evaluated via (solute_g / (solute_g + 85)) * 100.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving solutions, colligative & concentration problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Solutions, Colligative & Concentration",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "volume-percent-of-solution-formula",
    "name": "Volume Percent of Solution Formula",
    "equation": "v/v % = (V_solute / V_solution) × 100%",
    "description": "Calculates solute volume percentage of total solution volume.",
    "category": "Chemistry",
    "subCategory": "Solutions",
    "variables": [
      "solute_ml = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/volume-percent-of-solution-calculator",
    "explanation": "Applies Volume Percent of Solution Formula for Solutions analysis using consistent units.",
    "example": "Sample input solute_ml = 25 evaluated via (solute_ml / 100) * 100.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving solutions, colligative & concentration problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Solutions, Colligative & Concentration",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "molarity-from-mass-and-volume-formula",
    "name": "Molarity From Mass and Volume Formula",
    "equation": "M = (m_solute / M_molar) / V_solution(L)",
    "description": "Calculates molar concentration from solute mass, molar mass, and volume.",
    "category": "Chemistry",
    "subCategory": "Solutions",
    "variables": [
      "mass_g = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/molarity-from-mass-and-volume-calculator",
    "explanation": "Applies Molarity From Mass and Volume Formula for Solutions analysis using consistent units.",
    "example": "Sample input mass_g = 58.44 evaluated via (mass_g / 58.44) / 1.0.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving solutions, colligative & concentration problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Solutions, Colligative & Concentration",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "molality-from-mass-and-solvent-kg-formula",
    "name": "Molality From Mass and Solvent Kg Formula",
    "equation": "m = n_solute / m_solvent(kg)",
    "description": "Calculates molality from solute moles and solvent mass in kilograms.",
    "category": "Chemistry",
    "subCategory": "Solutions",
    "variables": [
      "solute_mol = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/molality-from-mass-and-solvent-kg-calculator",
    "explanation": "Applies Molality From Mass and Solvent Kg Formula for Solutions analysis using consistent units.",
    "example": "Sample input solute_mol = 0.5 evaluated via solute_mol / 0.25.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving solutions, colligative & concentration problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Solutions, Colligative & Concentration",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "normality-from-equivalents-and-liters-formula",
    "name": "Normality From Equivalents and Liters Formula",
    "equation": "N = eq_solute / V_solution(L)",
    "description": "Calculates normality from equivalents of solute per liter of solution.",
    "category": "Chemistry",
    "subCategory": "Solutions",
    "variables": [
      "equivalents = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/normality-from-equivalents-and-liters-calculator",
    "explanation": "Applies Normality From Equivalents and Liters Formula for Solutions analysis using consistent units.",
    "example": "Sample input equivalents = 0.2 evaluated via equivalents / 0.5.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving solutions, colligative & concentration problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Solutions, Colligative & Concentration",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "final-molarity-after-dilution-formula",
    "name": "Final Molarity After Dilution Formula",
    "equation": "M₂ = (M₁ × V₁) / V₂",
    "description": "Calculates diluted molarity after increasing solution volume.",
    "category": "Chemistry",
    "subCategory": "Solutions",
    "variables": [
      "v2_ml = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/final-molarity-after-dilution-calculator",
    "explanation": "Applies Final Molarity After Dilution Formula for Solutions analysis using consistent units.",
    "example": "Sample input v2_ml = 250 evaluated via (1.0 * 50) / v2_ml.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving solutions, colligative & concentration problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Solutions, Colligative & Concentration",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "initial-volume-needed-for-dilution-formula",
    "name": "Initial Volume Needed for Dilution Formula",
    "equation": "V₁ = (M₂ × V₂) / M₁",
    "description": "Calculates stock volume required to prepare a target diluted solution.",
    "category": "Chemistry",
    "subCategory": "Solutions",
    "variables": [
      "final_molarity = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/initial-volume-needed-for-dilution-calculator",
    "explanation": "Applies Initial Volume Needed for Dilution Formula for Solutions analysis using consistent units.",
    "example": "Sample input final_molarity = 0.2 evaluated via (final_molarity * 500) / 1.0.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving solutions, colligative & concentration problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Solutions, Colligative & Concentration",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "boiling-point-elevation-formula",
    "name": "Boiling Point Elevation Formula",
    "equation": "ΔT_b = i × K_b × m",
    "description": "Calculates elevation in boiling point from van t Hoff factor, Kb, and molality.",
    "category": "Chemistry",
    "subCategory": "Solutions",
    "variables": [
      "molality_m = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/boiling-point-elevation-calculator",
    "explanation": "Applies Boiling Point Elevation Formula for Solutions analysis using consistent units.",
    "example": "Sample input molality_m = 0.5 evaluated via 0.512 * molality_m.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving solutions, colligative & concentration problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Solutions, Colligative & Concentration",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "freezing-point-depression-formula",
    "name": "Freezing Point Depression Formula",
    "equation": "ΔT_f = i × K_f × m",
    "description": "Calculates depression in freezing point from van t Hoff factor, Kf, and molality.",
    "category": "Chemistry",
    "subCategory": "Solutions",
    "variables": [
      "molality_m = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/freezing-point-depression-calculator",
    "explanation": "Applies Freezing Point Depression Formula for Solutions analysis using consistent units.",
    "example": "Sample input molality_m = 0.5 evaluated via 1.86 * molality_m.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving solutions, colligative & concentration problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Solutions, Colligative & Concentration",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "osmotic-pressure-calculation-formula",
    "name": "Osmotic Pressure Calculation Formula",
    "equation": "Π = i × M × R × T",
    "description": "Calculates osmotic pressure of a solution at Kelvin temperature T.",
    "category": "Chemistry",
    "subCategory": "Solutions",
    "variables": [
      "molarity_M = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/osmotic-pressure-calculation-calculator",
    "explanation": "Applies Osmotic Pressure Calculation Formula for Solutions analysis using consistent units.",
    "example": "Sample input molarity_M = 0.1 evaluated via molarity_M * 0.08206 * 298.15.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving solutions, colligative & concentration problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Solutions, Colligative & Concentration",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "van-t-hoff-osmolarity-formula",
    "name": "Van t Hoff Osmolarity Formula",
    "equation": "Osmolarity = i × M",
    "description": "Calculates total osmotically active molar concentration.",
    "category": "Chemistry",
    "subCategory": "Solutions",
    "variables": [
      "molarity_base = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/van-t-hoff-osmolarity-calculator",
    "explanation": "Applies Van t Hoff Osmolarity Formula for Solutions analysis using consistent units.",
    "example": "Sample input molarity_base = 0.1 evaluated via molarity_base * 2.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving solutions, colligative & concentration problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Solutions, Colligative & Concentration",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "solubility-product-ksp-from-molar-solubility-formula",
    "name": "Solubility Product Ksp From Molar Solubility Formula",
    "equation": "K_sp = s² (or 4s³ for AB₂ salt)",
    "description": "Relates molar solubility s to solubility product constant Ksp.",
    "category": "Chemistry",
    "subCategory": "Solutions",
    "variables": [
      "s_mol_l = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/solubility-product-ksp-from-molar-solubility-calculator",
    "explanation": "Applies Solubility Product Ksp From Molar Solubility Formula for Solutions analysis using consistent units.",
    "example": "Sample input s_mol_l = 0.0001 evaluated via 4 * Math.pow(s_mol_l, 3).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving solutions, colligative & concentration problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Solutions, Colligative & Concentration",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "molar-heat-capacity-from-heat-and-delta-t-formula",
    "name": "Molar Heat Capacity From Heat and Delta T Formula",
    "equation": "C_m = q / (n × ΔT)",
    "description": "Calculates molar heat capacity from heat transfer, moles, and ΔT.",
    "category": "Chemistry",
    "subCategory": "Thermochemistry",
    "variables": [
      "heat_j = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/molar-heat-capacity-from-heat-and-delta-t-calculator",
    "explanation": "Applies Molar Heat Capacity From Heat and Delta T Formula for Thermochemistry analysis using consistent units.",
    "example": "Sample input heat_j = 4184 evaluated via heat_j / (100 * 10).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving thermochemistry & chemical thermodynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Thermochemistry & Chemical Thermodynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "enthalpy-of-fusion-heat-absorbed-formula",
    "name": "Enthalpy of Fusion Heat Absorbed Formula",
    "equation": "q_fus = n × ΔH_fus",
    "description": "Calculates heat absorbed during melting at constant temperature.",
    "category": "Chemistry",
    "subCategory": "Thermochemistry",
    "variables": [
      "moles_solid = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/enthalpy-of-fusion-heat-absorbed-calculator",
    "explanation": "Applies Enthalpy of Fusion Heat Absorbed Formula for Thermochemistry analysis using consistent units.",
    "example": "Sample input moles_solid = 2.0 evaluated via moles_solid * 6.01.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving thermochemistry & chemical thermodynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Thermochemistry & Chemical Thermodynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "enthalpy-of-vaporization-heat-required-formula",
    "name": "Enthalpy of Vaporization Heat Required Formula",
    "equation": "q_vap = n × ΔH_vap",
    "description": "Calculates heat required for vaporization at boiling point.",
    "category": "Chemistry",
    "subCategory": "Thermochemistry",
    "variables": [
      "moles_liquid = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/enthalpy-of-vaporization-heat-required-calculator",
    "explanation": "Applies Enthalpy of Vaporization Heat Required Formula for Thermochemistry analysis using consistent units.",
    "example": "Sample input moles_liquid = 1.5 evaluated via moles_liquid * 40.65.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving thermochemistry & chemical thermodynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Thermochemistry & Chemical Thermodynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "hess-law-step-enthalpy-sum-formula",
    "name": "Hess Law Step Enthalpy Sum Formula",
    "equation": "ΔH_net = Σ ΔH_step",
    "description": "Sums enthalpy changes of elementary reaction steps by Hess law.",
    "category": "Chemistry",
    "subCategory": "Thermochemistry",
    "variables": [
      "step_dh_kj = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/hess-law-step-enthalpy-sum-calculator",
    "explanation": "Applies Hess Law Step Enthalpy Sum Formula for Thermochemistry analysis using consistent units.",
    "example": "Sample input step_dh_kj = -120 evaluated via step_dh_kj - 85.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving thermochemistry & chemical thermodynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Thermochemistry & Chemical Thermodynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "bond-dissociation-net-enthalpy-formula",
    "name": "Bond Dissociation Net Enthalpy Formula",
    "equation": "ΔH_rxn ≈ Σ D(bonds broken) - Σ D(bonds formed)",
    "description": "Estimates reaction enthalpy from bond dissociation energies.",
    "category": "Chemistry",
    "subCategory": "Thermochemistry",
    "variables": [
      "bonds_broken_kj = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/bond-dissociation-net-enthalpy-calculator",
    "explanation": "Applies Bond Dissociation Net Enthalpy Formula for Thermochemistry analysis using consistent units.",
    "example": "Sample input bonds_broken_kj = 1450 evaluated via bonds_broken_kj - 1620.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving thermochemistry & chemical thermodynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Thermochemistry & Chemical Thermodynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "entropy-change-from-reversible-heat-formula",
    "name": "Entropy Change From Reversible Heat Formula",
    "equation": "ΔS = q_rev / T",
    "description": "Calculates entropy change from reversible heat at Kelvin temperature T.",
    "category": "Chemistry",
    "subCategory": "Thermochemistry",
    "variables": [
      "q_rev_j = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/entropy-change-from-reversible-heat-calculator",
    "explanation": "Applies Entropy Change From Reversible Heat Formula for Thermochemistry analysis using consistent units.",
    "example": "Sample input q_rev_j = 2981.5 evaluated via q_rev_j / 298.15.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving thermochemistry & chemical thermodynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Thermochemistry & Chemical Thermodynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "standard-gibbs-energy-from-equilibrium-k-formula",
    "name": "Standard Gibbs Energy From Equilibrium K Formula",
    "equation": "ΔG° = -R × T × ln(K_eq)",
    "description": "Calculates standard Gibbs free energy from equilibrium constant K.",
    "category": "Chemistry",
    "subCategory": "Thermochemistry",
    "variables": [
      "ln_k = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/standard-gibbs-energy-from-equilibrium-k-calculator",
    "explanation": "Applies Standard Gibbs Energy From Equilibrium K Formula for Thermochemistry analysis using consistent units.",
    "example": "Sample input ln_k = 2.3026 evaluated via -8.314 * 298.15 * ln_k / 1000.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving thermochemistry & chemical thermodynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Thermochemistry & Chemical Thermodynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "equilibrium-constant-from-standard-gibbs-formula",
    "name": "Equilibrium Constant From Standard Gibbs Formula",
    "equation": "K_eq = exp(-ΔG° / (R × T))",
    "description": "Computes equilibrium constant from standard Gibbs free energy.",
    "category": "Chemistry",
    "subCategory": "Thermochemistry",
    "variables": [
      "delta_g_kj = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/equilibrium-constant-from-standard-gibbs-calculator",
    "explanation": "Applies Equilibrium Constant From Standard Gibbs Formula for Thermochemistry analysis using consistent units.",
    "example": "Sample input delta_g_kj = -15.0 evaluated via Math.exp(-(delta_g_kj * 1000) / (8.314 * 298.15)).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving thermochemistry & chemical thermodynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Thermochemistry & Chemical Thermodynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "temperature-of-spontaneity-crossover-formula",
    "name": "Temperature of Spontaneity Crossover Formula",
    "equation": "T_eq = ΔH / ΔS",
    "description": "Finds crossover temperature where ΔG changes sign.",
    "category": "Chemistry",
    "subCategory": "Thermochemistry",
    "variables": [
      "delta_h_kj = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/temperature-of-spontaneity-crossover-calculator",
    "explanation": "Applies Temperature of Spontaneity Crossover Formula for Thermochemistry analysis using consistent units.",
    "example": "Sample input delta_h_kj = 60.0 evaluated via (delta_h_kj * 1000) / 150.0.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving thermochemistry & chemical thermodynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Thermochemistry & Chemical Thermodynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "internal-energy-change-from-heat-and-work-formula",
    "name": "Internal Energy Change From Heat and Work Formula",
    "equation": "ΔU = q + w",
    "description": "First law of thermodynamics relating internal energy, heat, and work.",
    "category": "Chemistry",
    "subCategory": "Thermochemistry",
    "variables": [
      "q_j = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/internal-energy-change-from-heat-and-work-calculator",
    "explanation": "Applies Internal Energy Change From Heat and Work Formula for Thermochemistry analysis using consistent units.",
    "example": "Sample input q_j = 500 evaluated via q_j - 200.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving thermochemistry & chemical thermodynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Thermochemistry & Chemical Thermodynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "pressure-volume-expansion-work-formula",
    "name": "Pressure Volume Expansion Work Formula",
    "equation": "w = -P_ext × ΔV",
    "description": "Calculates expansion or compression work against external pressure.",
    "category": "Chemistry",
    "subCategory": "Thermochemistry",
    "variables": [
      "delta_v_l = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/pressure-volume-expansion-work-calculator",
    "explanation": "Applies Pressure Volume Expansion Work Formula for Thermochemistry analysis using consistent units.",
    "example": "Sample input delta_v_l = 2.5 evaluated via -1.0 * delta_v_l * 101.325.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving thermochemistry & chemical thermodynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Thermochemistry & Chemical Thermodynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "molar-enthalpy-from-calorimetry-formula",
    "name": "Molar Enthalpy From Calorimetry Formula",
    "equation": "ΔH_molar = q_rxn / n",
    "description": "Calculates molar enthalpy change from measured calorimetric heat.",
    "category": "Chemistry",
    "subCategory": "Thermochemistry",
    "variables": [
      "q_kj = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/molar-enthalpy-from-calorimetry-calculator",
    "explanation": "Applies Molar Enthalpy From Calorimetry Formula for Thermochemistry analysis using consistent units.",
    "example": "Sample input q_kj = -22.4 evaluated via q_kj / 0.25.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving thermochemistry & chemical thermodynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Thermochemistry & Chemical Thermodynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "average-reaction-rate-over-time-formula",
    "name": "Average Reaction Rate Over Time Formula",
    "equation": "Rate_avg = -Δ[R] / Δt = Δ[P] / Δt",
    "description": "Calculates average rate of concentration change over time interval Δt.",
    "category": "Chemistry",
    "subCategory": "Kinetics",
    "variables": [
      "delta_conc = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/average-reaction-rate-over-time-calculator",
    "explanation": "Applies Average Reaction Rate Over Time Formula for Kinetics analysis using consistent units.",
    "example": "Sample input delta_conc = 0.24 evaluated via delta_conc / 60.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving chemical kinetics & reaction dynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Chemical Kinetics & Reaction Dynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "first-order-rate-constant-from-half-life-formula",
    "name": "First Order Rate Constant From Half Life Formula",
    "equation": "k = ln(2) / t₁/₂",
    "description": "Calculates first-order rate constant from half-life t₁/₂.",
    "category": "Chemistry",
    "subCategory": "Kinetics",
    "variables": [
      "half_life_s = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/first-order-rate-constant-from-half-life-calculator",
    "explanation": "Applies First Order Rate Constant From Half Life Formula for Kinetics analysis using consistent units.",
    "example": "Sample input half_life_s = 120 evaluated via Math.LN2 / half_life_s.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving chemical kinetics & reaction dynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Chemical Kinetics & Reaction Dynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "second-order-integrated-concentration-formula",
    "name": "Second Order Integrated Concentration Formula",
    "equation": "1/[A]_t = 1/[A]₀ + k × t",
    "description": "Models reactant concentration over time for second-order kinetics.",
    "category": "Chemistry",
    "subCategory": "Kinetics",
    "variables": [
      "time_s = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/second-order-integrated-concentration-calculator",
    "explanation": "Applies Second Order Integrated Concentration Formula for Kinetics analysis using consistent units.",
    "example": "Sample input time_s = 50 evaluated via 1 / (1 / 0.2 + 0.05 * time_s).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving chemical kinetics & reaction dynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Chemical Kinetics & Reaction Dynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "zero-order-reactant-concentration-formula",
    "name": "Zero Order Reactant Concentration Formula",
    "equation": "[A]_t = [A]₀ - k × t",
    "description": "Models linear reactant depletion in zero-order kinetics.",
    "category": "Chemistry",
    "subCategory": "Kinetics",
    "variables": [
      "time_s = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/zero-order-reactant-concentration-calculator",
    "explanation": "Applies Zero Order Reactant Concentration Formula for Kinetics analysis using consistent units.",
    "example": "Sample input time_s = 20 evaluated via Math.max(0, 1.0 - 0.02 * time_s).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving chemical kinetics & reaction dynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Chemical Kinetics & Reaction Dynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "arrhenius-rate-constant-at-target-temp-formula",
    "name": "Arrhenius Rate Constant at Target Temp Formula",
    "equation": "k = A × exp(-E_a / (R × T))",
    "description": "Calculates reaction rate constant at specified Kelvin temperature.",
    "category": "Chemistry",
    "subCategory": "Kinetics",
    "variables": [
      "temp_k = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/arrhenius-rate-constant-at-target-temp-calculator",
    "explanation": "Applies Arrhenius Rate Constant at Target Temp Formula for Kinetics analysis using consistent units.",
    "example": "Sample input temp_k = 310 evaluated via 1e11 * Math.exp(-65000 / (8.314 * temp_k)).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving chemical kinetics & reaction dynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Chemical Kinetics & Reaction Dynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "two-point-activation-energy-estimate-formula",
    "name": "Two Point Activation Energy Estimate Formula",
    "equation": "E_a = R × ln(k₂/k₁) / (1/T₁ - 1/T₂)",
    "description": "Estimates activation energy from rate constants at two temperatures.",
    "category": "Chemistry",
    "subCategory": "Kinetics",
    "variables": [
      "ln_k_ratio = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/two-point-activation-energy-estimate-calculator",
    "explanation": "Applies Two Point Activation Energy Estimate Formula for Kinetics analysis using consistent units.",
    "example": "Sample input ln_k_ratio = 1.45 evaluated via (8.314 * ln_k_ratio) / (1/298 - 1/318).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving chemical kinetics & reaction dynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Chemical Kinetics & Reaction Dynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "half-life-from-rate-constant-formula",
    "name": "Half Life From Rate Constant Formula",
    "equation": "t₁/₂ = ln(2) / k",
    "description": "Calculates half-life from first-order rate constant k.",
    "category": "Chemistry",
    "subCategory": "Kinetics",
    "variables": [
      "rate_k_s = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/half-life-from-rate-constant-calculator",
    "explanation": "Applies Half Life From Rate Constant Formula for Kinetics analysis using consistent units.",
    "example": "Sample input rate_k_s = 0.005 evaluated via Math.LN2 / rate_k_s.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving chemical kinetics & reaction dynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Chemical Kinetics & Reaction Dynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "time-to-reach-target-fraction-formula",
    "name": "Time to Reach Target Fraction Formula",
    "equation": "t = -ln([A]_t / [A]₀) / k",
    "description": "Finds elapsed time for first-order decay to a target fraction.",
    "category": "Chemistry",
    "subCategory": "Kinetics",
    "variables": [
      "remaining_frac = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/time-to-reach-target-fraction-calculator",
    "explanation": "Applies Time to Reach Target Fraction Formula for Kinetics analysis using consistent units.",
    "example": "Sample input remaining_frac = 0.25 evaluated via -Math.log(remaining_frac) / 0.01.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving chemical kinetics & reaction dynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Chemical Kinetics & Reaction Dynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "initial-rate-from-rate-law-formula",
    "name": "Initial Rate From Rate Law Formula",
    "equation": "Rate₀ = k × [A]^m × [B]^n",
    "description": "Calculates initial reaction rate from rate law and concentrations.",
    "category": "Chemistry",
    "subCategory": "Kinetics",
    "variables": [
      "conc_a = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/initial-rate-from-rate-law-calculator",
    "explanation": "Applies Initial Rate From Rate Law Formula for Kinetics analysis using consistent units.",
    "example": "Sample input conc_a = 0.4 evaluated via 0.02 * Math.pow(conc_a, 2).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving chemical kinetics & reaction dynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Chemical Kinetics & Reaction Dynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "pseudo-first-order-observed-rate-formula",
    "name": "Pseudo First Order Observed Rate Formula",
    "equation": "k_obs = k' × [Excess]_0",
    "description": "Calculates observed pseudo-first-order rate constant.",
    "category": "Chemistry",
    "subCategory": "Kinetics",
    "variables": [
      "excess_b_conc = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/pseudo-first-order-observed-rate-calculator",
    "explanation": "Applies Pseudo First Order Observed Rate Formula for Kinetics analysis using consistent units.",
    "example": "Sample input excess_b_conc = 1.0 evaluated via 0.15 * excess_b_conc.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving chemical kinetics & reaction dynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Chemical Kinetics & Reaction Dynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "collision-frequency-temperature-factor-formula",
    "name": "Collision Frequency Temperature Factor Formula",
    "equation": "Z(T₂)/Z(T₁) = √(T₂ / T₁)",
    "description": "Compares gas-phase collision frequency ratio across temperatures.",
    "category": "Chemistry",
    "subCategory": "Kinetics",
    "variables": [
      "temp_k = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/collision-frequency-temperature-factor-calculator",
    "explanation": "Applies Collision Frequency Temperature Factor Formula for Kinetics analysis using consistent units.",
    "example": "Sample input temp_k = 300 evaluated via Math.sqrt(temp_k / 298.15).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving chemical kinetics & reaction dynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Chemical Kinetics & Reaction Dynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "turnover-frequency-catalyst-rate-formula",
    "name": "Turnover Frequency Catalyst Rate Formula",
    "equation": "TOF = n_product / (n_catalyst × t)",
    "description": "Calculates catalytic turnover frequency per unit time.",
    "category": "Chemistry",
    "subCategory": "Kinetics",
    "variables": [
      "product_mol = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/turnover-frequency-catalyst-rate-calculator",
    "explanation": "Applies Turnover Frequency Catalyst Rate Formula for Kinetics analysis using consistent units.",
    "example": "Sample input product_mol = 3.6 evaluated via product_mol / (0.01 * 3600).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving chemical kinetics & reaction dynamics problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Chemical Kinetics & Reaction Dynamics",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "reaction-quotient-q-calculation-formula",
    "name": "Reaction Quotient Q Calculation Formula",
    "equation": "Q = [Products]^ν / [Reactants]^ν",
    "description": "Calculates reaction quotient Q from current activities/concentrations.",
    "category": "Chemistry",
    "subCategory": "Equilibrium",
    "variables": [
      "product_term = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/reaction-quotient-q-calculation-calculator",
    "explanation": "Applies Reaction Quotient Q Calculation Formula for Equilibrium analysis using consistent units.",
    "example": "Sample input product_term = 0.04 evaluated via product_term / 0.16.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving equilibrium, acids, bases & buffers problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Equilibrium, Acids, Bases & Buffers",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "kp-from-kc-and-delta-n-gas-formula",
    "name": "Kp From Kc and Delta N Gas Formula",
    "equation": "K_p = K_c × (R × T)^(Δn_gas)",
    "description": "Converts concentration equilibrium constant Kc to pressure constant Kp.",
    "category": "Chemistry",
    "subCategory": "Equilibrium",
    "variables": [
      "kc_val = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/kp-from-kc-and-delta-n-gas-calculator",
    "explanation": "Applies Kp From Kc and Delta N Gas Formula for Equilibrium analysis using consistent units.",
    "example": "Sample input kc_val = 2.5 evaluated via kc_val * Math.pow(0.08206 * 298.15, 1).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving equilibrium, acids, bases & buffers problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Equilibrium, Acids, Bases & Buffers",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "weak-acid-h-ion-from-ka-and-c0-formula",
    "name": "Weak Acid H Ion From Ka and C0 Formula",
    "equation": "[H⁺] ≈ √(K_a × C₀)",
    "description": "Estimates equilibrium [H⁺] for weak monoprotic acid in dilute solution.",
    "category": "Chemistry",
    "subCategory": "Equilibrium",
    "variables": [
      "ka_val = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/weak-acid-h-ion-from-ka-and-c0-calculator",
    "explanation": "Applies Weak Acid H Ion From Ka and C0 Formula for Equilibrium analysis using consistent units.",
    "example": "Sample input ka_val = 1.8e-5 evaluated via Math.sqrt(ka_val * 0.1).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving equilibrium, acids, bases & buffers problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Equilibrium, Acids, Bases & Buffers",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "percent-ionization-of-weak-acid-formula",
    "name": "Percent Ionization of Weak Acid Formula",
    "equation": "% Ionization = ([H⁺]_eq / C₀) × 100%",
    "description": "Calculates percentage of weak acid ionized at equilibrium.",
    "category": "Chemistry",
    "subCategory": "Equilibrium",
    "variables": [
      "h_conc = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/percent-ionization-of-weak-acid-calculator",
    "explanation": "Applies Percent Ionization of Weak Acid Formula for Equilibrium analysis using consistent units.",
    "example": "Sample input h_conc = 0.00134 evaluated via (h_conc / 0.1) * 100.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving equilibrium, acids, bases & buffers problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Equilibrium, Acids, Bases & Buffers",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "weak-base-oh-ion-from-kb-and-c0-formula",
    "name": "Weak Base OH Ion From Kb and C0 Formula",
    "equation": "[OH⁻] ≈ √(K_b × C₀)",
    "description": "Estimates equilibrium [OH⁻] for weak base in dilute solution.",
    "category": "Chemistry",
    "subCategory": "Equilibrium",
    "variables": [
      "kb_val = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/weak-base-oh-ion-from-kb-and-c0-calculator",
    "explanation": "Applies Weak Base OH Ion From Kb and C0 Formula for Equilibrium analysis using consistent units.",
    "example": "Sample input kb_val = 1.8e-5 evaluated via Math.sqrt(kb_val * 0.1).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving equilibrium, acids, bases & buffers problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Equilibrium, Acids, Bases & Buffers",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "pka-from-acid-dissociation-ka-formula",
    "name": "pKa From Acid Dissociation Ka Formula",
    "equation": "pK_a = -log₁₀(K_a)",
    "description": "Converts acid dissociation constant Ka to pKa.",
    "category": "Chemistry",
    "subCategory": "Equilibrium",
    "variables": [
      "ka_val = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/pka-from-acid-dissociation-ka-calculator",
    "explanation": "Applies pKa From Acid Dissociation Ka Formula for Equilibrium analysis using consistent units.",
    "example": "Sample input ka_val = 1.8e-5 evaluated via -Math.log10(ka_val).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving equilibrium, acids, bases & buffers problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Equilibrium, Acids, Bases & Buffers",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "pkb-from-base-dissociation-kb-formula",
    "name": "pKb From Base Dissociation Kb Formula",
    "equation": "pK_b = -log₁₀(K_b)",
    "description": "Converts base dissociation constant Kb to pKb.",
    "category": "Chemistry",
    "subCategory": "Equilibrium",
    "variables": [
      "kb_val = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/pkb-from-base-dissociation-kb-calculator",
    "explanation": "Applies pKb From Base Dissociation Kb Formula for Equilibrium analysis using consistent units.",
    "example": "Sample input kb_val = 1.8e-5 evaluated via -Math.log10(kb_val).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving equilibrium, acids, bases & buffers problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Equilibrium, Acids, Bases & Buffers",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "buffer-salt-to-acid-ratio-formula",
    "name": "Buffer Salt to Acid Ratio Formula",
    "equation": "[A⁻]/[HA] = 10^(pH - pK_a)",
    "description": "Calculates conjugate base to weak acid ratio for target buffer pH.",
    "category": "Chemistry",
    "subCategory": "Equilibrium",
    "variables": [
      "delta_ph = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/buffer-salt-to-acid-ratio-calculator",
    "explanation": "Applies Buffer Salt to Acid Ratio Formula for Equilibrium analysis using consistent units.",
    "example": "Sample input delta_ph = 0.3 evaluated via Math.pow(10, delta_ph).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving equilibrium, acids, bases & buffers problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Equilibrium, Acids, Bases & Buffers",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "hydroxide-concentration-from-poh-formula",
    "name": "Hydroxide Concentration From pOH Formula",
    "equation": "[OH⁻] = 10^(-pOH)",
    "description": "Calculates hydroxide molarity from pOH.",
    "category": "Chemistry",
    "subCategory": "Equilibrium",
    "variables": [
      "poh_val = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/hydroxide-concentration-from-poh-calculator",
    "explanation": "Applies Hydroxide Concentration From pOH Formula for Equilibrium analysis using consistent units.",
    "example": "Sample input poh_val = 3.0 evaluated via Math.pow(10, -poh_val).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving equilibrium, acids, bases & buffers problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Equilibrium, Acids, Bases & Buffers",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "hydrogen-ion-from-ph-value-formula",
    "name": "Hydrogen Ion From pH Value Formula",
    "equation": "[H⁺] = 10^(-pH)",
    "description": "Calculates hydrogen-ion molarity from pH.",
    "category": "Chemistry",
    "subCategory": "Equilibrium",
    "variables": [
      "ph_val = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/hydrogen-ion-from-ph-value-calculator",
    "explanation": "Applies Hydrogen Ion From pH Value Formula for Equilibrium analysis using consistent units.",
    "example": "Sample input ph_val = 4.0 evaluated via Math.pow(10, -ph_val).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving equilibrium, acids, bases & buffers problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Equilibrium, Acids, Bases & Buffers",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "water-ionization-constant-kw-at-temp-formula",
    "name": "Water Ionization Constant Kw at Temp Formula",
    "equation": "K_w = 10^(-pK_w)",
    "description": "Calculates autoionization constant of water from pKw.",
    "category": "Chemistry",
    "subCategory": "Equilibrium",
    "variables": [
      "pk_w = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/water-ionization-constant-kw-at-temp-calculator",
    "explanation": "Applies Water Ionization Constant Kw at Temp Formula for Equilibrium analysis using consistent units.",
    "example": "Sample input pk_w = 14.0 evaluated via Math.pow(10, -pk_w).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving equilibrium, acids, bases & buffers problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Equilibrium, Acids, Bases & Buffers",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "polyprotic-step-ratio-adjustment-formula",
    "name": "Polyprotic Step Ratio Adjustment Formula",
    "equation": "pK_a2 = -log₁₀(K_a2)",
    "description": "Calculates second dissociation pKa for polyprotic acid.",
    "category": "Chemistry",
    "subCategory": "Equilibrium",
    "variables": [
      "ka2_val = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/polyprotic-step-ratio-adjustment-calculator",
    "explanation": "Applies Polyprotic Step Ratio Adjustment Formula for Equilibrium analysis using consistent units.",
    "example": "Sample input ka2_val = 6.2e-8 evaluated via -Math.log10(ka2_val).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving equilibrium, acids, bases & buffers problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Equilibrium, Acids, Bases & Buffers",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "standard-cell-potential-from-half-cells-formula",
    "name": "Standard Cell Potential From Half Cells Formula",
    "equation": "E°_cell = E°_cathode - E°_anode",
    "description": "Calculates standard electrochemical cell potential from half-cell potentials.",
    "category": "Chemistry",
    "subCategory": "Electrochemistry",
    "variables": [
      "e_cathode = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/standard-cell-potential-from-half-cells-calculator",
    "explanation": "Applies Standard Cell Potential From Half Cells Formula for Electrochemistry analysis using consistent units.",
    "example": "Sample input e_cathode = 0.80 evaluated via e_cathode - (-0.76).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving electrochemistry, nuclear & coordination problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Electrochemistry, Nuclear & Coordination",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "gibbs-energy-from-standard-cell-potential-formula",
    "name": "Gibbs Energy From Standard Cell Potential Formula",
    "equation": "ΔG° = -n × F × E°_cell",
    "description": "Relates standard cell potential E° to standard Gibbs free energy.",
    "category": "Chemistry",
    "subCategory": "Electrochemistry",
    "variables": [
      "e_cell_v = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/gibbs-energy-from-standard-cell-potential-calculator",
    "explanation": "Applies Gibbs Energy From Standard Cell Potential Formula for Electrochemistry analysis using consistent units.",
    "example": "Sample input e_cell_v = 1.10 evaluated via -2 * 96485 * e_cell_v / 1000.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving electrochemistry, nuclear & coordination problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Electrochemistry, Nuclear & Coordination",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "electrochemical-charge-from-current-and-time-formula",
    "name": "Electrochemical Charge From Current and Time Formula",
    "equation": "Q = I × t",
    "description": "Calculates total electric charge passed in coulombs.",
    "category": "Chemistry",
    "subCategory": "Electrochemistry",
    "variables": [
      "current_a = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/electrochemical-charge-from-current-and-time-calculator",
    "explanation": "Applies Electrochemical Charge From Current and Time Formula for Electrochemistry analysis using consistent units.",
    "example": "Sample input current_a = 5.0 evaluated via current_a * 600.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving electrochemistry, nuclear & coordination problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Electrochemistry, Nuclear & Coordination",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "moles-of-electrons-transferred-in-electrolysis-formula",
    "name": "Moles of Electrons Transferred in Electrolysis Formula",
    "equation": "n_e⁻ = Q / F",
    "description": "Calculates moles of electrons transferred from total charge Q.",
    "category": "Chemistry",
    "subCategory": "Electrochemistry",
    "variables": [
      "charge_c = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/moles-of-electrons-transferred-in-electrolysis-calculator",
    "explanation": "Applies Moles of Electrons Transferred in Electrolysis Formula for Electrochemistry analysis using consistent units.",
    "example": "Sample input charge_c = 96485 evaluated via charge_c / 96485.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving electrochemistry, nuclear & coordination problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Electrochemistry, Nuclear & Coordination",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "nernst-potential-shift-at-298-k-formula",
    "name": "Nernst Potential Shift at 298 K Formula",
    "equation": "E = E° - (0.02569 / n) × ln(Q)",
    "description": "Calculates cell potential at 298.15 K for non-standard Q.",
    "category": "Chemistry",
    "subCategory": "Electrochemistry",
    "variables": [
      "ln_q = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/nernst-potential-shift-at-298-k-calculator",
    "explanation": "Applies Nernst Potential Shift at 298 K Formula for Electrochemistry analysis using consistent units.",
    "example": "Sample input ln_q = 2.3026 evaluated via 1.10 - (0.02569 / 2) * ln_q.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving electrochemistry, nuclear & coordination problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Electrochemistry, Nuclear & Coordination",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "radioactive-decay-remaining-amount-formula",
    "name": "Radioactive Decay Remaining Amount Formula",
    "equation": "N(t) = N₀ × (1/2)^(t / t₁/₂)",
    "description": "Calculates remaining nuclei or mass after n half-lives.",
    "category": "Chemistry",
    "subCategory": "Electrochemistry",
    "variables": [
      "half_lives = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/radioactive-decay-remaining-amount-calculator",
    "explanation": "Applies Radioactive Decay Remaining Amount Formula for Electrochemistry analysis using consistent units.",
    "example": "Sample input half_lives = 3.0 evaluated via 100 * Math.pow(0.5, half_lives).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving electrochemistry, nuclear & coordination problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Electrochemistry, Nuclear & Coordination",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "decay-constant-from-half-life-formula",
    "name": "Decay Constant From Half Life Formula",
    "equation": "λ = ln(2) / t₁/₂",
    "description": "Calculates first-order radioactive decay constant λ.",
    "category": "Chemistry",
    "subCategory": "Electrochemistry",
    "variables": [
      "t_half_yr = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/decay-constant-from-half-life-calculator",
    "explanation": "Applies Decay Constant From Half Life Formula for Electrochemistry analysis using consistent units.",
    "example": "Sample input t_half_yr = 5730 evaluated via Math.LN2 / t_half_yr.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving electrochemistry, nuclear & coordination problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Electrochemistry, Nuclear & Coordination",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "nuclear-binding-energy-mass-defect-formula",
    "name": "Nuclear Binding Energy Mass Defect Formula",
    "equation": "E_b = Δm (u) × 931.494 MeV/u",
    "description": "Converts mass defect in unified atomic mass units to binding energy.",
    "category": "Chemistry",
    "subCategory": "Electrochemistry",
    "variables": [
      "mass_defect_u = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/nuclear-binding-energy-mass-defect-calculator",
    "explanation": "Applies Nuclear Binding Energy Mass Defect Formula for Electrochemistry analysis using consistent units.",
    "example": "Sample input mass_defect_u = 0.0304 evaluated via mass_defect_u * 931.494.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving electrochemistry, nuclear & coordination problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Electrochemistry, Nuclear & Coordination",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "integrated-decay-time-from-ratio-formula",
    "name": "Integrated Decay Time From Ratio Formula",
    "equation": "t = ln(N₀ / N_t) / λ",
    "description": "Calculates elapsed decay time from initial and remaining amounts.",
    "category": "Chemistry",
    "subCategory": "Electrochemistry",
    "variables": [
      "ln_ratio = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/integrated-decay-time-from-ratio-calculator",
    "explanation": "Applies Integrated Decay Time From Ratio Formula for Electrochemistry analysis using consistent units.",
    "example": "Sample input ln_ratio = 0.6931 evaluated via ln_ratio / 0.000121.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving electrochemistry, nuclear & coordination problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Electrochemistry, Nuclear & Coordination",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "coordination-complex-cfse-split-formula",
    "name": "Coordination Complex CFSE Split Formula",
    "equation": "CFSE = (-0.4 × n_t2g + 0.6 × n_eg) × Δ_o",
    "description": "Calculates crystal field stabilization energy for octahedral complex.",
    "category": "Chemistry",
    "subCategory": "Electrochemistry",
    "variables": [
      "dq_val = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/coordination-complex-cfse-split-calculator",
    "explanation": "Applies Coordination Complex CFSE Split Formula for Electrochemistry analysis using consistent units.",
    "example": "Sample input dq_val = 1200 evaluated via -0.4 * dq_val.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving electrochemistry, nuclear & coordination problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Electrochemistry, Nuclear & Coordination",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "beer-lambert-absorbance-calculation-formula",
    "name": "Beer Lambert Absorbance Calculation Formula",
    "equation": "A = ε × l × c",
    "description": "Calculates absorbance from molar absorptivity, path length, and concentration.",
    "category": "Chemistry",
    "subCategory": "Electrochemistry",
    "variables": [
      "conc_m = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/beer-lambert-absorbance-calculation-calculator",
    "explanation": "Applies Beer Lambert Absorbance Calculation Formula for Electrochemistry analysis using consistent units.",
    "example": "Sample input conc_m = 0.002 evaluated via 850 * 1.0 * conc_m.",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving electrochemistry, nuclear & coordination problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Electrochemistry, Nuclear & Coordination",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
  {
    "slug": "molar-absorptivity-from-absorbance-formula",
    "name": "Molar Absorptivity From Absorbance Formula",
    "equation": "ε = A / (l × c)",
    "description": "Calculates molar absorptivity ε from measured absorbance.",
    "category": "Chemistry",
    "subCategory": "Electrochemistry",
    "variables": [
      "absorbance_a = primary input quantity",
      "result = calculated chemistry output"
    ],
    "calculatorHref": "/calculators/molar-absorptivity-from-absorbance-calculator",
    "explanation": "Applies Molar Absorptivity From Absorbance Formula for Electrochemistry analysis using consistent units.",
    "example": "Sample input absorbance_a = 0.425 evaluated via absorbance_a / (1.0 * 0.0005).",
    "units": [
      "SI / standard laboratory units"
    ],
    "whenToUse": "Use when solving electrochemistry, nuclear & coordination problems.",
    "commonMistakes": [
      "Mixing incompatible unit scales before substituting values."
    ],
    "applications": [
      "Electrochemistry, Nuclear & Coordination",
      "Laboratory verification and coursework"
    ],
    "relatedGuides": [
      "/guides/chemistry-fundamentals"
    ]
  },
];
