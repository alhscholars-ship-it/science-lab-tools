import fs from "node:fs";
import path from "node:path";

const registryPath = path.resolve("src/content/calculators/registry.ts");
let content = fs.readFileSync(registryPath, "utf8");

const curatedBoosts = {
  "molarity-calculator": [
    "molarity calculator with steps",
    "molarity formula calculator",
    "how to calculate molarity",
    "grams to molarity calculator",
    "solution concentration calculator",
  ],
  "dilution-calculator": [
    "dilution calculator m1v1 m2v2",
    "c1v1 c2v2 dilution calculator",
    "solution dilution calculator with steps",
    "stock solution dilution calculator",
  ],
  "ph-calculator": [
    "ph calculator from concentration",
    "ph and poh calculator",
    "hydrogen ion concentration calculator",
    "acid base ph calculator",
  ],
  "stoichiometry-calculator": [
    "stoichiometry calculator with steps",
    "mole to mole stoichiometry calculator",
    "chemical reaction stoichiometry solver",
    "limiting reagent and yield calculator",
  ],
  "limiting-reactant-calculator": [
    "limiting reagent calculator with steps",
    "excess reactant calculator",
    "theoretical yield and limiting reactant",
  ],
  "percent-yield-calculator": [
    "percent yield calculator with steps",
    "actual vs theoretical yield calculator",
    "chemistry lab percent yield formula",
  ],
  "molecular-weight-calculator": [
    "molar mass calculator",
    "molecular formula weight calculator",
    "chemical formula mass calculator",
  ],
  "ideal-gas-law-calculator": [
    "ideal gas law calculator pv nrt",
    "pv nrt solver with unit conversion",
    "gas pressure volume temperature calculator",
  ],
  "percent-error-calculator": [
    "percent error calculator with steps",
    "experimental vs theoretical percent error",
    "how to calculate percent error in lab",
  ],
  "percent-difference-calculator": [
    "percent difference calculator between two numbers",
    "percentage difference formula calculator",
    "experimental percent difference lab",
  ],
  "significant-figures-calculator": [
    "sig fig calculator with steps",
    "significant digits rounding calculator",
    "sig fig rules counter",
  ],
  "standard-deviation-calculator": [
    "sample and population standard deviation calculator",
    "standard deviation calculator with steps",
    "variance and sd calculator for lab data",
  ],
  "linear-regression-calculator": [
    "least squares linear regression calculator",
    "line of best fit slope intercept calculator",
    "r squared correlation coefficient calculator",
  ],
  "measurement-uncertainty-calculator": [
    "absolute and relative uncertainty calculator",
    "experimental measurement error calculator",
    "lab uncertainty calculator",
  ],
  "uncertainty-propagation-calculator": [
    "error propagation calculator with steps",
    "propagation of uncertainty formula calculator",
  ],
  "projectile-motion-calculator": [
    "projectile motion calculator with steps",
    "trajectory range max height time of flight calculator",
    "2d kinematics projectile solver",
  ],
  "kinematic-equations-calculator": [
    "suvat calculator with steps",
    "kinematics solver physics",
    "constant acceleration equations calculator",
  ],
  "force-calculator": [
    "newtons second law f ma calculator",
    "net force mass acceleration calculator",
    "physics force formula calculator",
  ],
  "ohms-law-calculator": [
    "ohms law calculator voltage current resistance power",
    "v ir electrical circuit calculator",
    "watts amps volts ohms calculator",
  ],
  "density-calculator": [
    "density mass volume calculator",
    "how to find density formula calculator",
    "specific gravity and density calculator",
  ],
  "specific-heat-calculator": [
    "specific heat capacity calculator q mcat",
    "heat energy transfer calculator",
    "calorimetry q mc delta t calculator",
  ],
  "kinetic-energy-calculator": [
    "kinetic energy calculator ke 1 2 mv2",
    "translational kinetic energy solver",
  ],
  "gravitational-potential-energy-calculator": [
    "potential energy calculator pe mgh",
    "gravitational potential energy solver",
  ],
  "centripetal-force-calculator": [
    "centripetal force calculator mv2 r",
    "circular motion force solver",
  ],
  "torque-calculator": [
    "torque calculator force distance angle",
    "rotational torque formula solver",
  ],
  "coulombs-law-calculator": [
    "coulombs law electrostatic force calculator",
    "electric force between two charges calculator",
  ],
  "wave-speed-calculator": [
    "wave speed frequency wavelength calculator",
    "v f lambda physics calculator",
  ],
};

const entryRegex =
  /(\{\s*slug:\s*"([^"]+)",[\s\S]*?category:\s*"([^"]+)",[\s\S]*?keywords:\s*\[)([\s\S]*?)(\],)/g;

let updatedCount = 0;

content = content.replace(entryRegex, (full, prefix, slug, category, kwBlock, suffix) => {
  const existing = [...kwBlock.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  const basePhrase = slug.replace(/-/g, " ");
  const topicPhrase = basePhrase.replace(/\s+calculator$/, "");
  const catLower = category.toLowerCase();

  const generated = [
    basePhrase,
    `${basePhrase} with steps`,
    `${topicPhrase} formula`,
    `how to calculate ${topicPhrase}`,
    `${catLower} ${basePhrase}`,
    ...(curatedBoosts[slug] || []),
  ];

  const seen = new Set();
  const merged = [];
  for (const kw of [...existing, ...generated]) {
    const norm = kw.trim().toLowerCase();
    if (norm && !seen.has(norm)) {
      seen.add(norm);
      merged.push(kw.trim());
    }
  }

  updatedCount++;
  const formatted = merged.map((k) => `\n      ${JSON.stringify(k)},`).join("");
  return `${prefix}${formatted}\n    ${suffix}`;
});

fs.writeFileSync(registryPath, content, "utf8");
console.log(`Updated keywords for ${updatedCount} calculators.`);
