import type { Metadata } from "next";
import Link from "next/link";

import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";

import { UncertaintyPropagationCalculator } from "@/components/calculators/uncertainty-propagation-calculator";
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
  "Uncertainty Propagation Calculator";
const pageDescription =
  "Propagate uncertainty through addition, subtraction, multiplication, and division using absolute and relative uncertainty rules.";

const pagePath =
  "/calculators/uncertainty-propagation-calculator";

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
    question:
      "How do you propagate uncertainty in addition and subtraction?",
    answer:
      "For addition and subtraction, add the absolute uncertainties of the measured values.",
  },
  {
    question:
      "How do you propagate uncertainty in multiplication and division?",
    answer:
      "For multiplication and division, add the relative uncertainties, then multiply the combined relative uncertainty by the absolute result to obtain the propagated absolute uncertainty.",
  },
  {
    question:
      "Can uncertainty ever be negative?",
    answer:
      "No. Absolute uncertainty represents a magnitude and must be zero or positive.",
  },
  {
    question:
      "Why is relative uncertainty undefined when the result is zero?",
    answer:
      "Relative uncertainty requires division by the magnitude of the result, so it is undefined when the calculated result equals zero.",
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

export default function UncertaintyPropagationCalculatorPage() {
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
            title="uncertainty-propagation-calculator"
          />

          <div className="tool-page-hero__content">
            <p className="eyebrow">
              Combined measurement uncertainty
            </p>

            <h1>
              Uncertainty Propagation Calculator
            </h1>

            <p>
              Combine uncertainty through arithmetic
              operations using standard laboratory
              propagation rules.
            </p>
          </div>
        </Container>
      </section>

      <section
        className="tool-section"
        aria-label="Uncertainty propagation calculator"
      >
        <Container>
          <UncertaintyPropagationCalculator />
        </Container>
      </section>

      <section className="article-section">
        <Container className="article-layout">
          <article className="article-content">
            <section aria-labelledby="overview-heading">
              <p className="eyebrow">
                Combined uncertainty
              </p>

              <h2 id="overview-heading">
                What is uncertainty propagation?
              </h2>

              <p>
                Uncertainty propagation estimates the
                uncertainty in a calculated result when the
                input measurements each contain uncertainty.
              </p>

              <p>
                The propagation rule depends on whether the
                measurements are added, subtracted,
                multiplied, or divided.
              </p>
            </section>

            <section aria-labelledby="addition-heading">
              <p className="eyebrow">
                Addition and subtraction
              </p>

              <h2 id="addition-heading">
                Add absolute uncertainties
              </h2>

              <div className="formula-card">
                <p>
                  Propagated absolute uncertainty
                  <span>
                    ΔR = ΔA + ΔB
                  </span>
                </p>
              </div>

              <p>
                This rule applies to both addition and
                subtraction because the uncertainty widths
                combine regardless of the operation sign.
              </p>
            </section>

            <section aria-labelledby="multiplication-heading">
              <p className="eyebrow">
                Multiplication and division
              </p>

              <h2 id="multiplication-heading">
                Add relative uncertainties
              </h2>

              <div className="formula-card">
                <p>
                  Combined relative uncertainty
                  <span>
                    ΔR ÷ |R| = ΔA ÷ |A| + ΔB ÷ |B|
                  </span>
                </p>
              </div>

              <p>
                After combining the relative uncertainties,
                multiply by the absolute result to obtain the
                propagated absolute uncertainty.
              </p>
            </section>

            <section aria-labelledby="example-heading">
              <p className="eyebrow">
                Worked example
              </p>

              <h2 id="example-heading">
                Multiply 10 ± 0.2 by 5 ± 0.1
              </h2>

              <ol className="calculation-steps">
                <li>
                  Calculated value: 10 × 5 ={" "}
                  <strong>50</strong>.
                </li>
                <li>
                  First relative uncertainty: 0.2 ÷ 10 ={" "}
                  <strong>0.02</strong>.
                </li>
                <li>
                  Second relative uncertainty: 0.1 ÷ 5 ={" "}
                  <strong>0.02</strong>.
                </li>
                <li>
                  Combined relative uncertainty ={" "}
                  <strong>0.04</strong>.
                </li>
                <li>
                  Propagated absolute uncertainty: 50 × 0.04 ={" "}
                  <strong>2</strong>.
                </li>
                <li>
                  Final result = <strong>50 ± 2</strong>.
                </li>
              </ol>
            </section>

            <section aria-labelledby="zero-heading">
              <p className="eyebrow">
                Zero results
              </p>

              <h2 id="zero-heading">
                Relative uncertainty can be undefined
              </h2>

              <p>
                Addition or subtraction can produce a result
                of zero while still having a valid absolute
                uncertainty. In that case, relative and
                percentage uncertainty are undefined because
                division by zero is not possible.
              </p>
            </section>

            <section aria-labelledby="limitations-heading">
              <p className="eyebrow">
                Scope
              </p>

              <h2 id="limitations-heading">
                Understand the propagation model
              </h2>

              <ul className="article-list">
                <li>
                  The calculator uses standard classroom
                  worst-case propagation rules.
                </li>
                <li>
                  It assumes the input uncertainties are
                  independent estimates.
                </li>
                <li>
                  More advanced statistical analysis may use
                  quadrature or covariance-based methods.
                </li>
                <li>
                  The final uncertainty should be rounded
                  consistently with the reported value.
                </li>
              </ul>
            </section>

            <section aria-labelledby="further-analysis-heading">
              <p className="eyebrow">
                Continue your analysis
              </p>

              <h2 id="further-analysis-heading">
                Report propagated uncertainty clearly
              </h2>

              <p>
                Apply the correct rounding rules with
                our{" "}
                <Link href="/lab-reports/significant-figures-in-lab-reports">
                  significant figures guide
                </Link>
                , then explain the result and its
                limitations using the{" "}
                <Link href="/lab-reports/lab-report-discussion">
                  lab report discussion guide
                </Link>
                .
              </p>
            </section>

            <section aria-labelledby="unc-prop-guide-heading">
              <p className="eyebrow">
                Propagation rules and worked example
              </p>

              <h2 id="unc-prop-guide-heading">
                How uncertainty propagates through sums, products, and powers
              </h2>

              <p>
                Independent random uncertainties combine in quadrature rather than simple worst-case addition when estimating combined lab error:
              </p>

              <ul className="article-list">
                <li>
                  <strong>Addition / subtraction:</strong>{" "}
                  <span>Absolute uncertainties combine in quadrature: δz = √((δx)² + (δy)²).</span>
                </li>
                <li>
                  <strong>Multiplication / division:</strong>{" "}
                  <span>Relative uncertainties combine in quadrature: (δz ÷ |z|) = √((δx ÷ |x|)² + (δy ÷ |y|)²).</span>
                </li>
              </ul>

              <h3>Worked example: combined measurement error</h3>
              <p>
                For two independent measurements x = 20.0 ± 0.4 and y = 10.0 ± 0.3 in a sum/difference z:
              </p>

              <ul className="article-list">
                <li>
                  <strong>Quadrature combination:</strong> √((0.4)² + (0.3)²) = √(0.16 + 0.09) = √0.25 = 0.50.
                </li>
                <li>
                  <strong>Reporting rule:</strong> Keep matching units and round uncertainty to appropriate significant figures.
                </li>
              </ul>
            </section>

            <RelatedCalculators
              currentSlug="uncertainty-propagation-calculator"
              heading="Build a complete uncertainty workflow"
            />

            <section aria-labelledby="faq-heading">
              <p className="eyebrow">
                Questions and answers
              </p>

              <h2 id="faq-heading">
                Uncertainty propagation FAQ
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

              <h2>Propagation rules</h2>

              <ul>
                <li>Addition: add absolute uncertainties</li>
                <li>Subtraction: add absolute uncertainties</li>
                <li>Multiplication: add relative uncertainties</li>
                <li>Division: add relative uncertainties</li>
                <li>Report value ± absolute uncertainty</li>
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
