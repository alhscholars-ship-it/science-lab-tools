export function ScienceCalculatorGuide() {
  const sections = [
    {
      tag: "PHYSICS",
      title: "Physics Calculators",
      body: "Solve kinematics, forces, work and energy, rotational motion, electricity, waves, and thermodynamics problems with standard SI units, clear formula breakdowns, and step-by-step verification.",
    },
    {
      tag: "CHEMISTRY",
      title: "Chemistry Calculators",
      body: "Calculate molarity, molality, normality, dilutions, stoichiometry, limiting reactants, gas laws, and pH accurately for laboratory preparation and quantitative problem solving.",
    },
    {
      tag: "LABORATORY",
      title: "Laboratory & Measurement Calculators",
      body: "Analyze measurement uncertainty, uncertainty propagation, percent error, percent difference, significant figures, mean, and standard deviation before writing lab reports.",
    },
    {
      tag: "WORKFLOW",
      title: "Accurate Calculation Workflow",
      body: "Convert all inputs to matching SI or stated units first, check physical bounds (such as non-zero denominators and non-negative uncertainty), review the worked formula, and round according to instrument precision.",
    },
  ];

  return (
    <section
      aria-labelledby="science-calculator-guide"
      className="mt-16 rounded-2xl border border-white/10 bg-[#090f20] p-6 sm:p-8"
    >
      <div className="border-b border-white/10 pb-6">
        <p className="font-mono text-xs font-bold tracking-widest text-cyan-300 uppercase">
          Reference &amp; Methodology
        </p>
        <h2
          id="science-calculator-guide"
          className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl"
        >
          Complete Guide to Science Calculators
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">
          Science calculators help students, educators, and laboratory researchers verify numerical results using tested equations, explicit unit handling, and practical worked examples across physics, chemistry, statistics, and experimental science.
        </p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {sections.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-white/10 bg-[#060a14] p-5"
          >
            <span className="font-mono text-[10px] font-bold tracking-widest text-fuchsia-300 uppercase">
              {item.tag}
            </span>
            <h3 className="mt-1.5 text-base font-extrabold text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {item.body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-5">
        <h3 className="text-base font-extrabold text-cyan-200">
          Units, Precision &amp; Lab Quality Standard
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
          Always pair calculated values with appropriate units and uncertainty limits. Pair your numerical results with the{" "}
          <a
            href="/templates/data-table-template"
            className="underline decoration-cyan-400/60 underline-offset-2 hover:text-white"
          >
            Scientific Data Table Template
          </a>{" "}
          and{" "}
          <a
            href="/templates/experiment-planning-template"
            className="underline decoration-cyan-400/60 underline-offset-2 hover:text-white"
          >
            Experiment Planning Template
          </a>{" "}
          for complete experimental documentation.
        </p>
      </div>
    </section>
  );
}
