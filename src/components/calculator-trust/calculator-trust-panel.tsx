import Link from "next/link";

import { siteConfig } from "@/config/site";

type CalculatorTrustPanelProps = {
  subject?: string;
};

export function CalculatorTrustPanel({
  subject = "science",
}: CalculatorTrustPanelProps) {
  return (
    <section
      className="calculator-trust-panel rounded-2xl border border-cyan-400/20 bg-[#0b1226]/90 p-6 text-slate-100 shadow-lg"
      aria-labelledby="calculator-trust-heading"
    >
      <div className="calculator-trust-panel__content space-y-3">
        <p className="font-mono text-xs font-bold tracking-widest text-cyan-300 uppercase">
          Accuracy and transparency
        </p>

        <h2
          id="calculator-trust-heading"
          className="text-xl font-extrabold text-white sm:text-2xl"
        >
          Created and maintained by our editorial team
        </h2>

        <p className="text-sm leading-relaxed text-slate-300">
          This {subject} calculator is maintained by the{" "}
          <strong className="font-semibold text-white">{siteConfig.creator}</strong>. Its calculation
          logic is tested with representative inputs, while the
          supporting guidance is checked for formula clarity,
          units, assumptions, and common mistakes.
        </p>

        <p className="text-sm leading-relaxed text-slate-300">
          Learn more about our{" "}
          <Link
            className="font-semibold text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 transition hover:text-cyan-200"
            href="/editorial-policy"
          >
            formula-review and correction process
          </Link>
          , or read{" "}
          <Link
            className="font-semibold text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 transition hover:text-cyan-200"
            href="/about"
          >
            about Science Lab Tools
          </Link>
          .
        </p>
      </div>

      <ul
        className="calculator-trust-panel__checks mt-5 grid gap-2.5 sm:grid-cols-2"
        aria-label="Calculator quality checks"
      >
        <li className="rounded-xl border border-white/10 bg-[#101933] px-3.5 py-2.5 text-xs font-semibold text-emerald-300">
          ✓ Calculation logic tested
        </li>
        <li className="rounded-xl border border-white/10 bg-[#101933] px-3.5 py-2.5 text-xs font-semibold text-cyan-200">
          ✓ Variables and units explained
        </li>
        <li className="rounded-xl border border-white/10 bg-[#101933] px-3.5 py-2.5 text-xs font-semibold text-violet-200">
          ✓ Assumptions stated clearly
        </li>
        <li className="rounded-xl border border-white/10 bg-[#101933] px-3.5 py-2.5 text-xs font-semibold text-slate-200">
          ✓ Corrections handled transparently
        </li>
      </ul>
    </section>
  );
}
