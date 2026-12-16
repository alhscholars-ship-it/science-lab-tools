import type { Metadata } from "next";
import Link from "next/link";

import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";

import { MeasurementUncertaintyCalculator } from "@/components/calculators/measurement-uncertainty-calculator";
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

const pageTitle =
  "Measurement Uncertainty Calculator (± & %)";
const pageDescription =
  "Calculate relative uncertainty, percentage uncertainty (%), ± notation, and min–max range instantly with SI units and step-by-step lab formulas.";

const pagePath =
  "/calculators/measurement-uncertainty-calculator";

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
    question: "What is absolute uncertainty?",
    answer:
      "Absolute uncertainty is the plus-or-minus amount attached to a measured value and is normally written in the same unit as the measurement.",
  },
  {
    question: "How is relative uncertainty calculated?",
    answer:
      "Relative uncertainty equals absolute uncertainty divided by the absolute measured value.",
  },
  {
    question: "How is percentage uncertainty calculated?",
    answer:
      "Percentage uncertainty equals relative uncertainty multiplied by 100 percent.",
  },
  {
    question: "Why can the measured value not be zero?",
    answer:
      "Relative and percentage uncertainty require division by the measured value, so they are undefined when the measured value is zero.",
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

export default function MeasurementUncertaintyCalculatorPage() {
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
            title="Measurement Uncertainty Calculator"
          />

          <div className="tool-page-hero__content">
            <p className="eyebrow">
              Laboratory uncertainty tool
            </p>

            <h1>
              Measurement Uncertainty Calculator
            </h1>

            <p>
              Convert absolute uncertainty into relative
              uncertainty, percentage uncertainty, and a
              measurement range.
            </p>
          </div>
        </Container>
      </section>

      <section
        className="tool-section"
        aria-label="Measurement uncertainty calculator"
      >
        <Container>
          <MeasurementUncertaintyCalculator />
        </Container>
      </section>

      <section className="article-section">
        <Container className="article-layout">
          <article className="article-content">
            <section aria-labelledby="overview-heading">
              <p className="eyebrow">
                Measurement quality
              </p>

              <h2 id="overview-heading">
                What is measurement uncertainty?
              </h2>

              <p>
                Measurement uncertainty describes the
                estimated range around a reported value. It
                communicates that an experimental
                measurement is not perfectly exact.
              </p>
            </section>

            <section aria-labelledby="notation-heading">
              <p className="eyebrow">
                Reporting format
              </p>

              <h2 id="notation-heading">
                Plus-or-minus notation
              </h2>

              <div className="formula-card">
                <p>
                  Measurement notation
                  <span>
                    measured value ± absolute uncertainty
                  </span>
                </p>
              </div>

              <p>
                The measured value and absolute uncertainty
                should normally use the same unit.
              </p>
            </section>

            <section aria-labelledby="relative-heading">
              <p className="eyebrow">
                Relative uncertainty
              </p>

              <h2 id="relative-heading">
                Compare uncertainty to the measurement
              </h2>

              <div className="formula-card">
                <p>
                  Relative uncertainty
                  <span>
                    absolute uncertainty ÷ |measured value|
                  </span>
                </p>
              </div>

              <p>
                Relative uncertainty expresses the
                uncertainty as a fraction of the measurement
                size.
              </p>
            </section>

            <section aria-labelledby="percentage-heading">
              <p className="eyebrow">
                Percentage form
              </p>

              <h2 id="percentage-heading">
                Percentage uncertainty formula
              </h2>

              <div className="formula-card">
                <p>
                  Percentage uncertainty
                  <span>
                    relative uncertainty × 100%
                  </span>
                </p>
              </div>
            </section>

            <section aria-labelledby="example-heading">
              <p className="eyebrow">
                Worked example
              </p>

              <h2 id="example-heading">
                Calculate uncertainty for 50 ± 2
              </h2>

              <ol className="calculation-steps">
                <li>
                  Measured value = <strong>50</strong>.
                </li>
                <li>
                  Absolute uncertainty ={" "}
                  <strong>2</strong>.
                </li>
                <li>
                  Relative uncertainty = 2 ÷ 50 ={" "}
                  <strong>0.04</strong>.
                </li>
                <li>
                  Percentage uncertainty ={" "}
                  <strong>4%</strong>.
                </li>
                <li>
                  Measurement range ={" "}
                  <strong>48 to 52</strong>.
                </li>
              </ol>
            </section>

            <section aria-labelledby="interpret-heading">
              <p className="eyebrow">
                Interpretation
              </p>

              <h2 id="interpret-heading">
                What does a lower uncertainty mean?
              </h2>

              <p>
                A lower relative or percentage uncertainty
                indicates that the uncertainty is small
                compared with the measured value. This often
                suggests greater measurement precision.
              </p>

              <p>
                Uncertainty should still be interpreted in
                relation to the instrument, experimental
                method, sample size, and research question.
              </p>
            </section>

            <section aria-labelledby="reporting-heading">
              <p className="eyebrow">
                Scientific reporting
              </p>

              <h2 id="reporting-heading">
                Report uncertainty clearly
              </h2>

              <ul className="article-list">
                <li>
                  Include the correct measurement unit.
                </li>
                <li>
                  Use consistent decimal places.
                </li>
                <li>
                  State how the uncertainty was estimated.
                </li>
                <li>
                  Add error bars when uncertainty is shown
                  on a graph.
                </li>
                <li>
                  Discuss important sources of uncertainty
                  in the lab report discussion.
                </li>
              </ul>
            </section>

            <section aria-labelledby="limitations-heading">
              <p className="eyebrow">
                Model assumptions
              </p>

              <h2 id="limitations-heading">
                Calculator assumptions and limitations
              </h2>

              <ul className="article-list">
                <li>The calculation assumes measured values and uncertainty use the same unit.</li>
                <li>Reported uncertainty should come from appropriate experimental methods.</li>
                <li>The calculator does not identify systematic measurement errors.</li>
                <li>Instrument calibration and sampling quality are not evaluated.</li>
                <li>Results depend entirely on the accuracy of the entered values.</li>
              </ul>
            </section>

            <section aria-labelledby="formula-worked-example-heading">
              <p className="eyebrow">
                Formula, units and worked example
              </p>

              <h2 id="formula-worked-example-heading">
                How to calculate relative and percentage uncertainty
              </h2>

              <p>
                Keep the measured value and absolute uncertainty in matching units before computing fractions or percentages:
              </p>

              <ul className="article-list">
                <li>
                  <strong>Relative uncertainty:</strong>{" "}
                  <span>Relative uncertainty = absolute uncertainty ÷ |measured value|</span>
                </li>
                <li>
                  <strong>Percentage uncertainty (%):</strong>{" "}
                  <span>Percentage uncertainty = relative uncertainty × 100%</span>
                </li>
                <li>
                  <strong>Range bounds:</strong>{" "}
                  <span>Minimum = measured value − absolute uncertainty; Maximum = measured value + absolute uncertainty</span>
                </li>
              </ul>

              <h3>Worked example: pendulum or length measurement</h3>
              <p>
                Suppose a length measurement is reported as <strong>50.0 ± 0.5 cm</strong> (or <strong>50 ± 2</strong> in a quick lab check):
              </p>

              <ul className="article-list">
                <li>
                  <strong>Worked example 1 (50.0 ± 0.5 cm):</strong> Relative uncertainty = 0.5 ÷ 50.0 = 0.01, Percentage uncertainty = 1.0%, range = 49.5 cm to 50.5 cm.
                </li>
                <li>
                  <strong>Worked example 2 (50 ± 2 units):</strong> Relative uncertainty = 2 ÷ 50 = 0.04, Percentage uncertainty = 4%, range = 48 to 52.
                </li>
              </ul>
            </section>

            <section aria-labelledby="further-analysis-heading">
              <p className="eyebrow">
                Continue your analysis
              </p>

              <h2 id="further-analysis-heading">
                Report and interpret measurement uncertainty
              </h2>

              <p>
                Round measured results appropriately
                with the{" "}
                <Link href="/lab-reports/significant-figures-in-lab-reports">
                  significant figures guide
                </Link>
                , and explain uncertainty with the{" "}
                <Link href="/lab-reports/lab-report-discussion">
                  lab report discussion guide
                </Link>
                .
              </p>

              <p>
                Present repeated measurements using
                the{" "}
                <Link href="/lab-reports/tables-and-graphs">
                  scientific tables and graphs guide
                </Link>
                , or compare a measured result with
                an accepted value using the{" "}
                <Link href="/calculators/percent-error-calculator">
                  percent error calculator
                </Link>
                .
              </p>
            </section>

            <RelatedCalculators
              currentSlug="measurement-uncertainty-calculator"
              heading="Continue your measurement-quality analysis"
            />

            <section aria-labelledby="faq-heading">
              <p className="eyebrow">
                Questions and answers
              </p>

              <h2 id="faq-heading">
                Measurement uncertainty FAQ
              </h2>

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
              <p className="sidebar-card__label">
                Quick reference
              </p>

              <h2>Uncertainty checklist</h2>

              <ul>
                <li>Use matching units</li>
                <li>Enter a non-zero measured value</li>
                <li>Use a non-negative uncertainty</li>
                <li>Report the plus-or-minus notation</li>
                <li>Explain the uncertainty source</li>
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
