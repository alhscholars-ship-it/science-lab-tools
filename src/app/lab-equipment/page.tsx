import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Science Lab Equipment Guide | ALH Science Hub",
  description:
    "Lab equipment and apparatus guide for students and teachers: beakers, burettes, pipettes, volumetric flasks, and safety rules.",
  keywords: [
    "science lab equipment",
    "science laboratory apparatus",
    "science laboratory technology",
    "science lab tools",
    "science website for students",
    "science website for teachers",
  ],
  alternates: {
    canonical: "https://sciencecalchub.com/lab-equipment",
  },
};

const APPARATUS_ITEMS = [
  {
    name: "Beaker (Borosilicate Glass)",
    category: "Glassware & Mixing",
    use: "Mixing, heating, and rough volume estimation of aqueous solutions.",
    safety: "Do not use for high-precision titration measurements; inspect for star cracks before heating.",
  },
  {
    name: "Volumetric Flask",
    category: "Quantitative Chemistry",
    use: "Preparing exact standard solutions at a single calibrated volume.",
    safety: "Never heat on a direct flame or hotplate; meniscus must align at eye level.",
  },
  {
    name: "Burette & Pipette",
    category: "Titration & Aliquots",
    use: "Delivering variable (burette) or fixed (pipette) liquid volumes accurately.",
    safety: "Always use a pipette bulb/filler; never pipette by mouth.",
  },
  {
    name: "Erlenmeyer Flask",
    category: "Titration & Swirl Mixing",
    use: "Swirling reagents without splashing during acid-base titrations and culturing.",
    safety: "Clamp securely when heating; vent stoppered vessels to avoid pressure buildup.",
  },
  {
    name: "Analytical & Digital Balance",
    category: "Mass Measurement",
    use: "Measuring sample masses down to milligram or sub-milligram precision.",
    safety: "Close draft shields, keep pan dry, and tare weighing boats before adding solids.",
  },
  {
    name: "Vernier Caliper & Micrometer Screw Gauge",
    category: "Physics Metrology",
    use: "Measuring internal/external diameters, depths, and wire thickness.",
    safety: "Check zero error before recording readings; avoid over-tightening the ratchet.",
  },
];

export default function LabEquipmentPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Science Lab Equipment Guide", url: "https://sciencecalchub.com/lab-equipment" }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Science Lab Equipment Guide", url: "https://sciencecalchub.com/lab-equipment" }) }} />
      <nav className="mb-4 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:underline">Home</Link> /{" "}
        <span className="text-slate-900 dark:text-white">Lab Equipment</span>
      </nav>

      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Science Lab Equipment &amp; Apparatus Guide
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
          Practical reference for school, college, and science laboratory technology workflows.
          Pair apparatus selection with our{" "}
          <Link href="/experiment-lab" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            Virtual Experiment Lab
          </Link>{" "}
          and{" "}
          <Link href="/calculators/measurement-uncertainty-calculator" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            Measurement Uncertainty Calculator
          </Link>
          .
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {APPARATUS_ITEMS.map((item) => (
          <article
            key={item.name}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
              {item.category}
            </div>
            <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">{item.name}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.use}</p>
            <p className="mt-3 rounded-lg bg-slate-50 p-2.5 text-xs text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
              <strong>Safety:</strong> {item.safety}
            </p>
          </article>
        ))}
      </div>

      <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/60">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          For Students, Teachers &amp; Lab Tech Workflows
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3 text-sm">
          <Link href="/lab-reports" className="rounded-xl border border-slate-200 bg-white p-4 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900">
            <div className="font-bold text-slate-900 dark:text-white">Lab Reports &amp; Templates</div>
            <div className="mt-1 text-slate-600 dark:text-slate-400">Structured formats, tables, graphs, and sig-fig rules.</div>
          </Link>
          <Link href="/calculators/scientific-calculator" className="rounded-xl border border-slate-200 bg-white p-4 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900">
            <div className="font-bold text-slate-900 dark:text-white">Scientific Calculator</div>
            <div className="mt-1 text-slate-600 dark:text-slate-400">DEG/RAD, trig, logs, powers, and SCI notation.</div>
          </Link>
          <Link href="/templates/printable-lab-report-template" className="rounded-xl border border-slate-200 bg-white p-4 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900">
            <div className="font-bold text-slate-900 dark:text-white">Printable Worksheets</div>
            <div className="mt-1 text-slate-600 dark:text-slate-400">Ready-to-print lab sheets for classes and exams.</div>
          </Link>
        </div>
      </section>
    </main>
  );
}
