import type { Metadata } from "next";
import Link from "next/link";
import ScientificCalculatorClient from "@/components/calculators/ScientificCalculatorClient";
import { CalculatorTrustPanel } from "@/components/calculator-trust";
import { absoluteUrl } from "@/lib/seo/url";
import { createFaqSchema } from "@/lib/seo/schema";

const pagePath = "/calculators/scientific-calculator";
const pageTitle = "Scientific Calculator | ALH Science Hub";
const pageDescription =
  "Free online scientific calculator with DEG/RAD, trig, log, powers, factorials, memory, and SCI notation.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "scientific calculator",
    "calculator scientific online",
    "calculator scientific 570",
    "calculator scientific classwiz",
    "calculator science",
  ],
  alternates: {
    canonical: pagePath,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: absoluteUrl(pagePath),
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const faqItems = [
  {
    question: "How do I switch between degrees and radians?",
    answer: "Use the DEG / RAD toggle button at the top of the calculator keypad before evaluating trigonometric expressions.",
  },
  {
    question: "Does this calculator support scientific notation?",
    answer: "Yes, toggle SCI mode for exponential formatting or use the dedicated Scientific Notation Calculator for step conversions.",
  },
];

export default function ScientificCalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: pageTitle,
    url: absoluteUrl(pagePath),
    applicationCategory: "EducationalApplication",
  };
  const faqSchema = createFaqSchema(faqItems);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <nav className="mb-4 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:underline">Home</Link> /{" "}
        <Link href="/calculators" className="hover:underline">Calculators</Link> /{" "}
        <span className="text-slate-900 dark:text-white">Scientific Calculator</span>
      </nav>

      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Online Scientific Calculator
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
          Fast scientific calculator inspired by fx-570 and ClassWiz workflows with DEG/RAD, SCI notation, and history tape.
        </p>
      </header>

      <ScientificCalculatorClient />

      <section aria-labelledby="formula-heading" className="mt-10 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 id="formula-heading" className="text-lg font-bold text-slate-900 dark:text-white">
          Formula &amp; Calculation Method
        </h2>
        <div className="formula-card mt-3 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
          <h3>x_rad = x_deg × π / 180</h3>
        </div>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Worked example: sin(30°) + log(100) = 0.5 + 2 = 2.5.
        </p>
      </section>

      <section aria-labelledby="assumptions-heading">
        <h2 id="assumptions-heading">Assumptions &amp; Limitations</h2>
        <p>
          IEEE-754 floating-point precision applies; factorials above 170 overflow to Infinity, and symbolic algebra is outside scope.
        </p>
      </section>

      <section aria-labelledby="faq-heading" className="mt-6 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 id="faq-heading" className="text-lg font-bold text-slate-900 dark:text-white">FAQ</h2>
        <div className="mt-3 space-y-3 text-sm">
          {faqItems.map((item) => (
            <details key={item.question} className="faq-item rounded-lg border border-slate-200 p-3 dark:border-slate-700">
              <summary className="cursor-pointer font-semibold text-slate-900 dark:text-white">{item.question}</summary>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-6">
        <CalculatorTrustPanel subject="physics" />
      </div>

      <section className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Related Science Tools</h2>
          <ul className="mt-3 space-y-2 text-sm text-indigo-600 dark:text-indigo-400">
            <li><Link href="/calculators/scientific-notation-calculator" className="hover:underline">Scientific Notation Calculator</Link></li>
            <li><Link href="/calculators/significant-figures-calculator" className="hover:underline">Significant Figures Calculator</Link></li>
            <li><Link href="/calculators/scientific-unit-converter" className="hover:underline">Scientific Unit Converter</Link></li>
            <li><Link href="/experiment-lab" className="hover:underline">Virtual Experiment Lab</Link></li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Quick Keyboard Tips</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
            <li>Use number keys and + - * / ^ ! directly.</li>
            <li>Press Enter to evaluate, Backspace to delete, and Esc to clear.</li>
            <li>Click any history tape entry to reuse its result.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
