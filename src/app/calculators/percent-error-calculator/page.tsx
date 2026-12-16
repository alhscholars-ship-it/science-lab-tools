import type { Metadata } from "next";
import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";

import { PercentErrorCalculator } from "@/components/calculators/percent-error-calculator";
import { CalculatorTrustPanel } from "@/components/calculator-trust";
import { RelatedCalculators } from "@/components/related-calculators";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import {
  createBreadcrumbSchema,
  createFaqSchema,
  createWebApplicationSchema,
  serializeJsonLd,
} from "@/lib/seo/schema";
import { absoluteUrl } from "@/lib/seo/url";

const pageTitle = "Percent Error Calculator";
const pageDescription =
  "Calculate percent error from experimental and accepted values. See the formula, calculation steps, worked examples, and common laboratory mistakes.";

const pagePath =
  "/calculators/percent-error-calculator";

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

const faqItems = [
  {
    question: "What is percent error?",
    answer:
      "Percent error measures how far an experimental value is from an accepted or theoretical value, expressed as a percentage of the accepted value.",
  },
  {
    question: "Can percent error be negative?",
    answer:
      "Percent error is normally reported as a non-negative value because the difference is converted to an absolute value before division.",
  },
  {
    question: "Why can the accepted value not be zero?",
    answer:
      "The accepted value is used as the denominator. Dividing by zero is undefined, so the standard percent-error formula cannot be used when the accepted value is zero.",
  },
] as const;

const webApplicationSchema =
  createWebApplicationSchema({
    name: pageTitle,
    description: pageDescription,
    path: pagePath,
  });

const faqSchema = createFaqSchema(faqItems);

const breadcrumbSchema = createBreadcrumbSchema({
  pageName: pageTitle,
  pagePath,
  sectionName: "Laboratory Calculators",
  sectionPath: "/laboratory-calculators",
});

export default function PercentErrorCalculatorPage() {
  return (
    <main>
      {[
        webApplicationSchema,
        faqSchema,
        breadcrumbSchema,
      ].map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(schema),
          }}
        />
      ))}

      <section className="tool-page-hero">
        <Container>
          <CalculatorBreadcrumb
            category="Laboratory"
            title="Percent Error Calculator"
          />

          <div className="tool-page-hero__content">
            <p className="eyebrow">Laboratory calculation tool</p>
            <h1>Percent Error Calculator</h1>
            <p>
              Compare an experimental measurement with an accepted value and
              calculate percent error with clear working steps.
            </p>
          </div>
        </Container>
      </section>

      <section className="tool-section" aria-label="Percent error calculator">
        <Container>
          <PercentErrorCalculator />
        </Container>
      </section>

      <section className="article-section">
        <Container className="article-layout">
          <article className="article-content">
            <section aria-labelledby="formula-heading">
              <p className="eyebrow">Formula</p>
              <h2 id="formula-heading">How percent error is calculated</h2>

              <div className="formula-card">
                <p>
                  Percent error =
                  <span>
                    |experimental value − accepted value| ÷ |accepted value| ×
                    100
                  </span>
                </p>
              </div>

              <p>
                First find the absolute difference between the experimental and
                accepted values. Divide that difference by the absolute
                accepted value, then multiply the result by 100.
              </p>
            </section>

            <section aria-labelledby="example-heading">
              <p className="eyebrow">Worked example</p>
              <h2 id="example-heading">Percent error example</h2>

              <p>
                A student measures a substance at <strong>9.8 grams</strong>.
                The accepted value is <strong>10 grams</strong>.
              </p>

              <ol className="calculation-steps">
                <li>
                  Find the difference: |9.8 − 10| = <strong>0.2</strong>
                </li>
                <li>
                  Divide by the accepted value: 0.2 ÷ 10 ={" "}
                  <strong>0.02</strong>
                </li>
                <li>
                  Multiply by 100: 0.02 × 100 = <strong>2%</strong>
                </li>
              </ol>

              <p>
                The experimental measurement therefore has a percent error of{" "}
                <strong>2%</strong>.
              </p>
            </section>

            <section aria-labelledby="mistakes-heading">
              <p className="eyebrow">Laboratory guidance</p>
              <h2 id="mistakes-heading">Common percent-error mistakes</h2>

              <ul className="article-list">
                <li>
                  Dividing by the experimental value instead of the accepted
                  value.
                </li>
                <li>
                  Forgetting to use the absolute value of the difference.
                </li>
                <li>Forgetting to multiply the decimal result by 100.</li>
                <li>
                  Mixing values that use different measurement units.
                </li>
                <li>Rounding too early during the calculation.</li>
              </ul>
            </section>

            <section aria-labelledby="percent-error-guide-heading">
              <p className="eyebrow">
                Formula, units and worked example
              </p>

              <h2 id="percent-error-guide-heading">
                How to calculate percent error in laboratory data
              </h2>

              <p>
                Always keep the experimental value and accepted value in the same measurement unit before computing percent error:
              </p>

              <ul className="article-list">
                <li>
                  <strong>Percent error formula:</strong>{" "}
                  <span>Percent Error = (|Experimental Value − Accepted Value| ÷ |Accepted Value|) × 100%</span>
                </li>
                <li>
                  <strong>Unit and sign rule:</strong>{" "}
                  <span>Absolute bars keep percent error non-negative, while units cancel out in the final percentage.</span>
                </li>
              </ul>

              <h3>Worked example: density or titration measurement</h3>
              <p>
                Suppose an experimental density is <strong>0.92 g/mL</strong> and the accepted reference value is <strong>1.00 g/mL</strong>:
              </p>

              <ul className="article-list">
                <li>
                  <strong>Step 1 (Absolute difference):</strong> |0.92 − 1.00| = 0.08 g/mL.
                </li>
                <li>
                  <strong>Step 2 (Divide and multiply by 100%):</strong> (0.08 ÷ 1.00) × 100% = <strong>8.0%</strong> percent error.
                </li>
              </ul>
            </section>

            <RelatedCalculators
              currentSlug="percent-error-calculator"
              heading="Compare and evaluate experimental results"
            />

            <section aria-labelledby="assumptions-heading">
              <p className="eyebrow">Interpretation limits</p>
              <h2 id="assumptions-heading">
                Assumptions and limitations
              </h2>
              <p>
                Percent error assumes that a meaningful accepted or
                reference value is available. The experimental and
                accepted values must represent the same quantity and
                use compatible units.
              </p>
              <p>
                A small percent error does not prove that a method is
                precise, and a large value does not identify the source
                of error. The calculation also becomes undefined when
                the accepted value equals zero.
              </p>
            </section>

            <section aria-labelledby="faq-heading">
              <p className="eyebrow">Questions and answers</p>
              <h2 id="faq-heading">Percent error FAQ</h2>

              <div className="faq-list">
                {faqItems.map((item) => (
                  <details key={item.question}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </article>

          <aside className="article-sidebar">
            <div className="sidebar-card">
              <p className="sidebar-card__label">Quick reference</p>
              <h2>Percent error checklist</h2>
              <ul>
                <li>Use matching units</li>
                <li>Use the accepted value as denominator</li>
                <li>Take the absolute difference</li>
                <li>Multiply the result by 100</li>
                <li>Round only the final answer</li>
              </ul>
            </div>
          </aside>
        </Container>

        <Container>
          <CalculatorTrustPanel subject="laboratory" />
        </Container>
      </section>
    </main>
  );
}
