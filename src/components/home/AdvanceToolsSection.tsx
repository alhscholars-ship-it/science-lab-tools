import Link from "next/link";

const ADVANCE_TOOLS = [
  {
    slug: "multi-var-regression-lab",
    title: "Multi-Variable & Curve-Fitting Lab",
    formula: "y = ax² + bx + c (±σ)",
  },
  {
    slug: "error-propagation-lab",
    title: "Error Propagation & Pendulum Lab",
    formula: "Δg = g·√((2ΔT/T)² + (ΔL/L)²)",
  },
  {
    slug: "quantum-interference-lab",
    title: "Quantum Double-Slit Lab",
    formula: "Δy = λ·L / d",
  },
  {
    slug: "chemical-kinetics-lab",
    title: "Chemical Kinetics & Titration Lab",
    formula: "rate = k[A]^m[B]^n",
  },
  {
    slug: "thermodynamics-cycle-lab",
    title: "Thermodynamics Cycle Lab",
    formula: "η = 1 − T_c / T_h",
  },
  {
    slug: "bilingual-a4-worksheet-studio",
    title: "Bilingual A4 Exam & Worksheet Studio",
    formula: "Logo + Answer Key + Variants",
  },
] as const;

interface AdvanceToolsSectionProps {
  coreCalculatorCount: number;
  biologyCalculatorCount: number;
}

export default function AdvanceToolsSection({
  coreCalculatorCount,
  biologyCalculatorCount,
}: AdvanceToolsSectionProps) {
  const totalCount = coreCalculatorCount + biologyCalculatorCount;

  return (
    <section
      id="advance-tools"
      aria-label="Advance Tools and Labs"
      className="mx-auto mt-6 mb-10 max-w-6xl px-4 sm:px-6"
    >
      <div className="rounded-3xl border border-cyan-400/35 bg-slate-900/80 p-6 shadow-xl backdrop-blur-md sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-cyan-500/20 pb-5">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
              02 • Advance Tools &amp; Virtual Labs
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              6 Advance Labs &amp; {totalCount}+ Science Calculators
            </h2>
            <p className="text-sm text-slate-300">
              Separate showcase alongside Biology OS ({biologyCalculatorCount} tools) and{" "}
              <span className="font-semibold text-white">{coreCalculatorCount}</span> Physics,
              Chemistry &amp; Lab calculators.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/advance-labs"
              className="rounded-xl bg-cyan-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-500"
            >
              Open Advance Labs
            </Link>
            <Link
              href="/calculators"
              className="rounded-xl border border-cyan-400/40 bg-slate-950/60 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-slate-800/80"
            >
              All {coreCalculatorCount} Calculators
            </Link>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANCE_TOOLS.map((tool) => (
            <Link
              key={tool.slug}
              href={`/advance-labs?lab=${tool.slug}`}
              className="group rounded-2xl border border-slate-700/70 bg-slate-950/60 p-4 transition hover:border-cyan-400/60"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-cyan-300">
                <span>{tool.formula}</span>
                <span className="transition group-hover:translate-x-0.5">→</span>
              </div>
              <div className="mt-1 text-sm font-bold text-white">{tool.title}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
