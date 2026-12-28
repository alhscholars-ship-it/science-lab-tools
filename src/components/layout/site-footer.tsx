import React from "react";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#050811] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <div className="text-sm font-extrabold tracking-tight text-white">ALH Science Hub</div>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            Structured calculators, formula references, experiment planning, and laboratory reporting tools.
          </p>
        </div>

        <div>
          <div className="font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">Workspace</div>
          <ul className="mt-3 space-y-2 text-xs">
            <li><Link href="/calculators" className="hover:text-cyan-300">All Calculators</Link></li>
            <li><Link href="/formulas" className="hover:text-cyan-300">Formula Reference</Link></li>
              <li><Link href="/guides" className="hover:text-cyan-300">Science Guides</Link></li>
            <li><Link href="/experiment-lab" className="hover:text-cyan-300">Experiment Lab</Link></li>
            <li><Link href="/studio" className="hover:text-cyan-300">Solver Studio</Link></li>
            <li><Link href="/ai-tools" className="hover:text-cyan-300">AI Science Tools</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">Lab &amp; Templates</div>
          <ul className="mt-3 space-y-2 text-xs">
            <li><Link href="/lab-reports" className="hover:text-cyan-300">Lab Report Guides</Link></li>
            <li><Link href="/templates/printable-lab-report-template" className="hover:text-cyan-300">Printable Lab PDF</Link></li>
            <li><Link href="/templates" className="hover:text-cyan-300">Worksheets &amp; Tables</Link></li>
            <li><Link href="/scientific-method" className="hover:text-cyan-300">Scientific Method</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-mono text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">Platform</div>
          <ul className="mt-3 space-y-2 text-xs">
            <li><Link href="/about" className="hover:text-cyan-300">About</Link></li>
            <li><Link href="/editorial-policy" className="hover:text-cyan-300">Editorial Policy</Link></li>
            <li><Link href="/authors" className="hover:text-cyan-300">Authors</Link></li>
            <li><Link href="/methodology" className="hover:text-cyan-300">Methodology</Link></li>
            <li><Link href="/references" className="hover:text-cyan-300">References</Link></li>
            <li><Link href="/disclaimer" className="hover:text-cyan-300">Disclaimer</Link></li>
            <li><Link href="/contact" className="hover:text-cyan-300">Contact</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-cyan-300">Privacy Policy</Link></li>
            <li><Link href="/terms-of-use" className="hover:text-cyan-300">Terms of Use</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center font-mono text-[11px] text-slate-500">
        ALH Science Hub • Think • Test • Explain
      </div>
    
      <div className="sr-only">
        <a href="/physics/class-9">Class 9 Physics</a>
        <a href="/physics/class-10">Class 10 Physics</a>
        <a href="/physics/class-11">Class 11 Physics</a>
        <Link href="/embed/scientific-calculator">Embed Scientific Calculator</Link>
      </div>
</footer>
  );
}

export default SiteFooter;
