export function ScienceCalculatorGuide() {
  const sections = [
    {
      tag: "PHYSICS",
      title: "Physics Calculators",
      body: "Physics calculators support calculations involving motion, forces, energy, electricity, waves, and rotational systems. Each calculator explains formulas, variables, and units to help users understand the underlying science.",
    },
    {
      tag: "CHEMISTRY",
      title: "Chemistry Calculators",
      body: "Chemistry calculators help with molarity, dilution, molecular weight, stoichiometry, pH, and other common laboratory calculations used in chemistry studies and experiments.",
    },
    {
      tag: "LABORATORY",
      title: "Laboratory Calculators",
      body: "Laboratory calculators support scientific measurements, uncertainty analysis, statistics, significant figures, and experimental data processing.",
    },
    {
      tag: "WORKFLOW",
      title: "How To Use Science Calculators",
      body: "Enter the required values, check the units, review the formula, and examine the worked result. Understanding the calculation process helps users apply scientific concepts correctly.",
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
          Science calculators help students, researchers, and laboratory users solve mathematical problems using tested formulas and clear calculation steps across physics, chemistry, statistics, and experimental science.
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
          Why Use Our Science Calculators?
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
          Our calculators are designed around validated formulas, educational explanations, and practical examples to support accurate science learning.
        </p>
      </div>
    </section>
  );
}
