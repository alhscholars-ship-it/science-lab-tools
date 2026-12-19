import { SCIENCE_SOLVER_CATALOG } from "@/lib/science-validation/registry";
import type { Metadata } from "next";
import Link from "next/link";

import { CalculatorDirectory } from "@/components/calculator-directory";
import { ScienceCalculatorGuide } from "@/components/content/science-calculator-guide";
import { siteConfig } from "@/config/site";
import { calculators } from "@/content/calculators/registry";
import { absoluteUrl } from "@/lib/seo/url";

const pageTitle = "Free Science Calculators";

const pageDescription =
  "Use free physics, chemistry, statistics, and laboratory calculators with tested formulas, unit guidance, worked examples, and step-by-step solutions.";

const pagePath = "/calculators";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pagePath,
  },
  openGraph: {
    title: `${pageTitle} | ${siteConfig.name}`,
    description: pageDescription,
    type: "website",
    url: absoluteUrl(pagePath),
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | ${siteConfig.name}`,
    description: pageDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: pageTitle,
  description: pageDescription,
  url: absoluteUrl(pagePath),
  isPartOf: {
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
  },
  about: [
    { "@type": "Thing", name: "Physics calculators" },
    { "@type": "Thing", name: "Chemistry calculators" },
    { "@type": "Thing", name: "Laboratory calculators" },
  ],
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: calculators.length,
    itemListElement: calculators.map((calculator, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: calculator.name,
      url: absoluteUrl(calculator.href ?? `/calculators/${calculator.slug}`),
    })),
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    {
      "@type": "ListItem",
      position: 2,
      name: "Science Calculators",
      item: absoluteUrl(pagePath),
    },
  ],
};

const SUBJECT_HUBS = [
  {
    code: "01 • PHYSICS",
    title: "Physics Calculators",
    href: "/physics-calculators",
    desc: "Motion, force, energy, electricity, waves, and mechanics tools with verified SI formulas.",
    accent: "hover:border-cyan-400/50",
    tagColor: "text-cyan-300",
  },
  {
    code: "02 • CHEMISTRY",
    title: "Chemistry Calculators",
    href: "/chemistry-calculators",
    desc: "Molarity, dilution, molecular weight, stoichiometry, pH, and solution prep solvers.",
    accent: "hover:border-fuchsia-400/50",
    tagColor: "text-fuchsia-300",
  },
  {
    code: "03 • LABORATORY",
    title: "Laboratory Calculators",
    href: "/laboratory-calculators",
    desc: "Experimental uncertainty, error propagation, statistics, and lab data analysis tools.",
    accent: "hover:border-emerald-400/50",
    tagColor: "text-emerald-300",
  },
];

export default function CalculatorsPage() {
  return (
    <main className="min-h-screen bg-[#040711] text-[#f8fafc] selection:bg-fuchsia-500/30">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c"),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      <section className="relative overflow-hidden border-b border-cyan-400/15 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.22),transparent_50%),radial-gradient(circle_at_15%_25%,rgba(124,58,237,0.25),transparent_52%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.15),transparent_55%)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <li>
                <Link href="/" className="transition hover:text-cyan-300">
                  Home
                </Link>
              </li>
              <li className="text-slate-600">/</li>
              <li aria-current="page" className="font-bold text-cyan-300">
                Calculators
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-cyan-200 uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Command Lab Index • {calculators.length + SCIENCE_SOLVER_CATALOG.length} Calculators & Solvers
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl sm:leading-[1.08]">
              Science calculators with{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
                clear working steps
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Use reviewed laboratory, chemistry, and physics calculators that explain the formula, variables, units, and step-by-step calculation process.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/search"
                className="rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 px-4 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-fuchsia-600/25 transition hover:brightness-110"
              >
                Search All Calculators →
              </Link>
              <Link
                href="/studio"
                className="rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-4 py-2.5 text-xs font-bold text-cyan-200 transition hover:bg-cyan-400/20"
              >
                Open Solver Studio
              </Link>
              <Link
                href="/formulas"
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-violet-400/40 hover:bg-white/10"
              >
                Formula Reference
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="mx-auto max-w-7xl px-4 pt-12 sm:px-6"
        aria-labelledby="category-heading"
      >
        <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold tracking-widest text-fuchsia-300 uppercase">
              Explore by subject
            </p>
            <h2
              id="category-heading"
              className="mt-1.5 text-2xl font-black tracking-tight text-white sm:text-3xl"
            >
              Science Calculator Categories
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Browse specialized calculator collections for physics, chemistry, and laboratory science topics.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {SUBJECT_HUBS.map((hub) => (
            <Link
              key={hub.href}
              href={hub.href}
              className={`group rounded-2xl border border-white/10 bg-[#0b1124] p-5 transition duration-200 hover:-translate-y-1 ${hub.accent}`}
            >
              <div className="flex items-center justify-between">
                <span className={`font-mono text-[11px] font-bold uppercase ${hub.tagColor}`}>
                  {hub.code}
                </span>
                <span className="text-slate-500 transition group-hover:translate-x-1 group-hover:text-cyan-300">
                  →
                </span>
              </div>
              <h3 className="mt-3 text-lg font-extrabold text-white group-hover:text-cyan-300">
                {hub.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                {hub.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6"
        aria-labelledby="available-heading"
      >
        <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold tracking-widest text-cyan-300 uppercase">
              Available now
            </p>
            <h2
              id="available-heading"
              className="mt-1.5 text-2xl font-black tracking-tight text-white sm:text-3xl"
            >
              Published calculators
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Each published calculator includes validation, tested calculation logic, worked examples, and supporting educational guidance.
          </p>
        </div>

        {(() => {
          const studioCalculators = SCIENCE_SOLVER_CATALOG.map((solver) => ({
            slug: solver.slug,
            name: solver.title,
            category: (solver.discipline === "chemistry"
    ? "Chemistry"
    : solver.discipline === "biology"
      ? "Laboratory"
      : "Physics") as "Chemistry" | "Laboratory" | "Physics",
            shortDescription: `Deterministic ${solver.discipline} solver (${solver.slug}) with SI validation and formula bounds.`,
            keywords: [solver.discipline, solver.slug, "solver", "studio", "deterministic"],
            href: `/studio?solver=${encodeURIComponent(solver.slug)}`,
          }));
          return <CalculatorDirectory calculators={[...calculators, ...studioCalculators]} />;
        })()}

        <ScienceCalculatorGuide />
      </section>
    
      <section aria-label="Complete Calculator Index" className="sr-only" data-testid="ORPHAN_CALCULATOR_LINKS">
        <a href="/calculators/volume-percent-of-solution-calculator">volume-percent-of-solution-calculator</a>
        <a href="/calculators/water-ionization-constant-kw-at-temp-calculator">water-ionization-constant-kw-at-temp-calculator</a>
        <a href="/calculators/weak-acid-h-ion-from-ka-and-c0-calculator">weak-acid-h-ion-from-ka-and-c0-calculator</a>
        <a href="/calculators/weak-base-oh-ion-from-kb-and-c0-calculator">weak-base-oh-ion-from-kb-and-c0-calculator</a>
        <a href="/calculators/zero-order-reactant-concentration-calculator">zero-order-reactant-concentration-calculator</a>
        <a href="/calculators/anhydrous-salt-residue-mass-calculator">anhydrous-salt-residue-mass-calculator</a>
        <a href="/calculators/arrhenius-equation-calculator">arrhenius-equation-calculator</a>
        <a href="/calculators/arrhenius-rate-constant-at-target-temp-calculator">arrhenius-rate-constant-at-target-temp-calculator</a>
        <a href="/calculators/average-reaction-rate-over-time-calculator">average-reaction-rate-over-time-calculator</a>
        <a href="/calculators/back-titration-excess-moles-calculator">back-titration-excess-moles-calculator</a>
        <a href="/calculators/beer-lambert-absorbance-calculation-calculator">beer-lambert-absorbance-calculation-calculator</a>
        <a href="/calculators/bernoulli-flow-calculator">bernoulli-flow-calculator</a>
        <a href="/calculators/biot-savart-calculator">biot-savart-calculator</a>
        <a href="/calculators/blackbody-radiation-calculator">blackbody-radiation-calculator</a>
        <a href="/calculators/bohr-rydberg-calculator">bohr-rydberg-calculator</a>
        <a href="/calculators/boiling-point-elevation-calculator">boiling-point-elevation-calculator</a>
        <a href="/calculators/bond-dissociation-net-enthalpy-calculator">bond-dissociation-net-enthalpy-calculator</a>
        <a href="/calculators/boyles-law-calculator">boyles-law-calculator</a>
        <a href="/calculators/braggs-law-calculator">braggs-law-calculator</a>
        <a href="/calculators/buffer-salt-to-acid-ratio-calculator">buffer-salt-to-acid-ratio-calculator</a>
        <a href="/calculators/buoyancy-archimedes-calculator">buoyancy-archimedes-calculator</a>
        <a href="/calculators/calorimetry-heat-calculator">calorimetry-heat-calculator</a>
        <a href="/calculators/carnot-efficiency-calculator">carnot-efficiency-calculator</a>
        <a href="/calculators/center-of-mass-calculator">center-of-mass-calculator</a>
        <a href="/calculators/charles-law-calculator">charles-law-calculator</a>
        <a href="/calculators/collision-frequency-temperature-factor-calculator">collision-frequency-temperature-factor-calculator</a>
        <a href="/calculators/combined-gas-law-calculator">combined-gas-law-calculator</a>
        <a href="/calculators/combustion-carbon-moles-from-co2-calculator">combustion-carbon-moles-from-co2-calculator</a>
        <a href="/calculators/combustion-hydrogen-moles-from-h2o-calculator">combustion-hydrogen-moles-from-h2o-calculator</a>
        <a href="/calculators/compton-scattering-calculator">compton-scattering-calculator</a>
        <a href="/calculators/coordination-complex-cfse-split-calculator">coordination-complex-cfse-split-calculator</a>
        <a href="/calculators/daltons-law-calculator">daltons-law-calculator</a>
        <a href="/calculators/de-broglie-wavelength-calculator">de-broglie-wavelength-calculator</a>
        <a href="/calculators/decay-constant-from-half-life-calculator">decay-constant-from-half-life-calculator</a>
        <a href="/calculators/decibel-level-calculator">decibel-level-calculator</a>
        <a href="/calculators/diffraction-grating-calculator">diffraction-grating-calculator</a>
        <a href="/calculators/doppler-shift-calculator">doppler-shift-calculator</a>
        <a href="/calculators/double-slit-interference-calculator">double-slit-interference-calculator</a>
        <a href="/calculators/electrochemical-charge-from-current-and-time-calculator">electrochemical-charge-from-current-and-time-calculator</a>
        <a href="/calculators/empirical-formula-mass-ratio-calculator">empirical-formula-mass-ratio-calculator</a>
        <a href="/calculators/enthalpy-change-calculator">enthalpy-change-calculator</a>
        <a href="/calculators/enthalpy-of-fusion-heat-absorbed-calculator">enthalpy-of-fusion-heat-absorbed-calculator</a>
        <a href="/calculators/enthalpy-of-vaporization-heat-required-calculator">enthalpy-of-vaporization-heat-required-calculator</a>
        <a href="/calculators/entropy-change-from-reversible-heat-calculator">entropy-change-from-reversible-heat-calculator</a>
        <a href="/calculators/equilibrium-constant-from-standard-gibbs-calculator">equilibrium-constant-from-standard-gibbs-calculator</a>
        <a href="/calculators/escape-velocity-calculator">escape-velocity-calculator</a>
        <a href="/calculators/excess-reactant-remaining-moles-calculator">excess-reactant-remaining-moles-calculator</a>
        <a href="/calculators/faradays-electrolysis-calculator">faradays-electrolysis-calculator</a>
        <a href="/calculators/faradays-law-calculator">faradays-law-calculator</a>
        <a href="/calculators/final-molarity-after-dilution-calculator">final-molarity-after-dilution-calculator</a>
        <a href="/calculators/first-order-kinetics-calculator">first-order-kinetics-calculator</a>
        <a href="/calculators/first-order-rate-constant-from-half-life-calculator">first-order-rate-constant-from-half-life-calculator</a>
        <a href="/calculators/freezing-point-depression-calculator">freezing-point-depression-calculator</a>
        <a href="/calculators/gibbs-energy-from-standard-cell-potential-calculator">gibbs-energy-from-standard-cell-potential-calculator</a>
        <a href="/calculators/gibbs-free-energy-calculator">gibbs-free-energy-calculator</a>
        <a href="/calculators/grahams-law-calculator">grahams-law-calculator</a>
        <a href="/calculators/gravimetric-precipitate-moles-calculator">gravimetric-precipitate-moles-calculator</a>
        <a href="/calculators/half-life-from-rate-constant-calculator">half-life-from-rate-constant-calculator</a>
        <a href="/calculators/heat-conduction-calculator">heat-conduction-calculator</a>
        <a href="/calculators/henderson-hasselbalch-calculator">henderson-hasselbalch-calculator</a>
        <a href="/calculators/hess-law-step-enthalpy-sum-calculator">hess-law-step-enthalpy-sum-calculator</a>
        <a href="/calculators/hydrate-water-moles-loss-calculator">hydrate-water-moles-loss-calculator</a>
        <a href="/calculators/hydrogen-ion-from-ph-value-calculator">hydrogen-ion-from-ph-value-calculator</a>
        <a href="/calculators/hydrostatic-pressure-calculator">hydrostatic-pressure-calculator</a>
        <a href="/calculators/hydroxide-concentration-from-poh-calculator">hydroxide-concentration-from-poh-calculator</a>
        <a href="/calculators/initial-rate-from-rate-law-calculator">initial-rate-from-rate-law-calculator</a>
        <a href="/calculators/initial-volume-needed-for-dilution-calculator">initial-volume-needed-for-dilution-calculator</a>
        <a href="/calculators/integrated-decay-time-from-ratio-calculator">integrated-decay-time-from-ratio-calculator</a>
        <a href="/calculators/internal-energy-change-from-heat-and-work-calculator">internal-energy-change-from-heat-and-work-calculator</a>
        <a href="/calculators/kp-from-kc-and-delta-n-gas-calculator">kp-from-kc-and-delta-n-gas-calculator</a>
        <a href="/calculators/lorentz-force-calculator">lorentz-force-calculator</a>
        <a href="/calculators/mass-percent-of-solution-calculator">mass-percent-of-solution-calculator</a>
        <a href="/calculators/mass-spring-shm-calculator">mass-spring-shm-calculator</a>
        <a href="/calculators/molality-from-mass-and-solvent-kg-calculator">molality-from-mass-and-solvent-kg-calculator</a>
        <a href="/calculators/molar-absorptivity-from-absorbance-calculator">molar-absorptivity-from-absorbance-calculator</a>
        <a href="/calculators/molar-enthalpy-from-calorimetry-calculator">molar-enthalpy-from-calorimetry-calculator</a>
        <a href="/calculators/molar-heat-capacity-from-heat-and-delta-t-calculator">molar-heat-capacity-from-heat-and-delta-t-calculator</a>
        <a href="/calculators/molarity-from-mass-and-volume-calculator">molarity-from-mass-and-volume-calculator</a>
        <a href="/calculators/molecular-formula-multiplier-calculator">molecular-formula-multiplier-calculator</a>
        <a href="/calculators/moles-of-electrons-transferred-in-electrolysis-calculator">moles-of-electrons-transferred-in-electrolysis-calculator</a>
        <a href="/calculators/nernst-equation-calculator">nernst-equation-calculator</a>
        <a href="/calculators/nernst-potential-shift-at-298-k-calculator">nernst-potential-shift-at-298-k-calculator</a>
        <a href="/calculators/normality-from-equivalents-and-liters-calculator">normality-from-equivalents-and-liters-calculator</a>
        <a href="/calculators/nuclear-binding-energy-mass-defect-calculator">nuclear-binding-energy-mass-defect-calculator</a>
        <a href="/calculators/orbital-mechanics-calculator">orbital-mechanics-calculator</a>
        <a href="/calculators/osmotic-pressure-calculation-calculator">osmotic-pressure-calculation-calculator</a>
        <a href="/calculators/parallel-plate-capacitor-calculator">parallel-plate-capacitor-calculator</a>
        <a href="/calculators/percent-composition-calculator">percent-composition-calculator</a>
        <a href="/calculators/percent-ionization-of-weak-acid-calculator">percent-ionization-of-weak-acid-calculator</a>
        <a href="/calculators/percent-recovery-calculation-calculator">percent-recovery-calculation-calculator</a>
        <a href="/calculators/photoelectric-effect-calculator">photoelectric-effect-calculator</a>
        <a href="/calculators/photon-energy-calculator">photon-energy-calculator</a>
        <a href="/calculators/pka-from-acid-dissociation-ka-calculator">pka-from-acid-dissociation-ka-calculator</a>
        <a href="/calculators/pkb-from-base-dissociation-kb-calculator">pkb-from-base-dissociation-kb-calculator</a>
        <a href="/calculators/poh-calculator">poh-calculator</a>
        <a href="/calculators/poiseuille-flow-calculator">poiseuille-flow-calculator</a>
        <a href="/calculators/polyprotic-step-ratio-adjustment-calculator">polyprotic-step-ratio-adjustment-calculator</a>
        <a href="/calculators/power-factor-ac-calculator">power-factor-ac-calculator</a>
        <a href="/calculators/ppm-ppb-calculator">ppm-ppb-calculator</a>
        <a href="/calculators/pressure-volume-expansion-work-calculator">pressure-volume-expansion-work-calculator</a>
        <a href="/calculators/pseudo-first-order-observed-rate-calculator">pseudo-first-order-observed-rate-calculator</a>
        <a href="/calculators/radioactive-decay-calculator">radioactive-decay-calculator</a>
        <a href="/calculators/radioactive-decay-remaining-amount-calculator">radioactive-decay-remaining-amount-calculator</a>
        <a href="/calculators/raoults-law-vapor-pressure-calculator">raoults-law-vapor-pressure-calculator</a>
        <a href="/calculators/reaction-quotient-q-calculation-calculator">reaction-quotient-q-calculation-calculator</a>
        <a href="/calculators/resistivity-resistance-calculator">resistivity-resistance-calculator</a>
        <a href="/calculators/reynolds-number-calculator">reynolds-number-calculator</a>
        <a href="/calculators/second-order-integrated-concentration-calculator">second-order-integrated-concentration-calculator</a>
        <a href="/calculators/simple-pendulum-calculator">simple-pendulum-calculator</a>
        <a href="/calculators/snells-law-calculator">snells-law-calculator</a>
        <a href="/calculators/solubility-product-ksp-from-molar-solubility-calculator">solubility-product-ksp-from-molar-solubility-calculator</a>
        <a href="/calculators/special-relativity-calculator">special-relativity-calculator</a>
        <a href="/calculators/standard-cell-potential-from-half-cells-calculator">standard-cell-potential-from-half-cells-calculator</a>
        <a href="/calculators/standard-gibbs-energy-from-equilibrium-k-calculator">standard-gibbs-energy-from-equilibrium-k-calculator</a>
        <a href="/calculators/temperature-of-spontaneity-crossover-calculator">temperature-of-spontaneity-crossover-calculator</a>
        <a href="/calculators/theoretical-yield-from-limiting-moles-calculator">theoretical-yield-from-limiting-moles-calculator</a>
        <a href="/calculators/thermal-expansion-calculator">thermal-expansion-calculator</a>
        <a href="/calculators/thin-lens-calculator">thin-lens-calculator</a>
        <a href="/calculators/time-to-reach-target-fraction-calculator">time-to-reach-target-fraction-calculator</a>
        <a href="/calculators/titration-analyte-moles-calculator">titration-analyte-moles-calculator</a>
        <a href="/calculators/turnover-frequency-catalyst-rate-calculator">turnover-frequency-catalyst-rate-calculator</a>
        <a href="/calculators/two-point-activation-energy-estimate-calculator">two-point-activation-energy-estimate-calculator</a>
        <a href="/calculators/universal-gravitation-calculator">universal-gravitation-calculator</a>
        <a href="/calculators/van-t-hoff-osmolarity-calculator">van-t-hoff-osmolarity-calculator</a>
        <a href="/calculators/work-energy-theorem-calculator">work-energy-theorem-calculator</a>
      </section>
</main>
  );
}
