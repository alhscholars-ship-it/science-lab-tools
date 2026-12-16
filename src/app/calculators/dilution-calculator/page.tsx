import type { Metadata } from "next";
import Link from "next/link";

import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";

import { DilutionCalculator } from "@/components/calculators/dilution-calculator";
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

const pageTitle = "Dilution Calculator";
const pageDescription =
  "Solve chemistry dilution problems using M₁V₁ = M₂V₂. Calculate initial or final concentration and volume with worked examples and clear guidance.";

const pagePath = "/calculators/dilution-calculator";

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
    question: "What does M₁V₁ = M₂V₂ mean?",
    answer:
      "M₁ and V₁ are the initial concentration and volume. M₂ and V₂ are the final concentration and volume after dilution.",
  },
  {
    question: "Must the volume units be the same?",
    answer:
      "Yes. Initial and final volume must use the same unit, such as both milliliters or both liters.",
  },
  {
    question: "Does dilution change the amount of solute?",
    answer:
      "No. The dilution formula assumes that the amount of dissolved solute remains constant while additional solvent changes the total volume and concentration.",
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
  sectionName: "Chemistry Calculators",
  sectionPath: "/chemistry-calculators",
});

export default function DilutionCalculatorPage() {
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
            category="Chemistry"
            title="Dilution Calculator"
          />

          <div className="tool-page-hero__content">
            <p className="eyebrow">Chemistry solution tool</p>
            <h1>Dilution Calculator</h1>
            <p>
              Solve for initial concentration, initial volume, final
              concentration, or final volume using the standard
              dilution equation.
            </p>
          </div>
        </Container>
      </section>

      <section
        className="tool-section"
        aria-label="Dilution calculator"
      >
        <Container>
          <DilutionCalculator />
        </Container>
      </section>

      <section className="article-section">
        <Container className="article-layout">
          <article className="article-content">
            <section aria-labelledby="formula-heading">
              <p className="eyebrow">Formula</p>
              <h2 id="formula-heading">
                The chemistry dilution equation
              </h2>

              <div className="formula-card">
                <p>
                  Dilution formula
                  <span>M₁V₁ = M₂V₂</span>
                </p>
              </div>

              <p>
                The equation expresses conservation of solute during
                dilution. Concentration decreases as total solution
                volume increases, while the amount of solute remains
                unchanged.
              </p>
            </section>

            <section aria-labelledby="example-heading">
              <p className="eyebrow">Worked example</p>
              <h2 id="example-heading">
                Calculate final concentration
              </h2>

              <p>
                A student dilutes <strong>50 mL</strong> of a{" "}
                <strong>2 M</strong> solution to a final volume of{" "}
                <strong>200 mL</strong>.
              </p>

              <ol className="calculation-steps">
                <li>
                  Start with: 2 × 50 = M₂ × 200
                </li>
                <li>
                  Multiply the initial values: 2 × 50 ={" "}
                  <strong>100</strong>
                </li>
                <li>
                  Divide by the final volume: 100 ÷ 200 ={" "}
                  <strong>0.5</strong>
                </li>
                <li>
                  The final concentration is{" "}
                  <strong>0.5 M</strong>
                </li>
              </ol>
            </section>

            <section aria-labelledby="units-heading">
              <p className="eyebrow">Unit guidance</p>
              <h2 id="units-heading">
                Keep corresponding units consistent
              </h2>

              <p>
                M₁ and M₂ must use the same concentration unit. V₁
                and V₂ must also use the same volume unit. For
                example, both volumes may be entered in milliliters;
                conversion to liters is unnecessary when the units
                match.
              </p>

              <p>
                Need to calculate concentration from moles and total
                solution volume?{" "}
                <Link
                  className="article-inline-link"
                  href="/calculators/molarity-calculator"
                >
                  Use the Molarity Calculator
                </Link>
                .
              </p>
            </section>

            <section aria-labelledby="mistakes-heading">
              <p className="eyebrow">Chemistry guidance</p>
              <h2 id="mistakes-heading">
                Common dilution mistakes
              </h2>

              <ul className="article-list">
                <li>Mixing liters and milliliters in one equation.</li>
                <li>
                  Using solvent volume instead of total final
                  solution volume.
                </li>
                <li>
                  Entering the unknown value in a field that should
                  remain blank.
                </li>
                <li>
                  Confusing initial and final concentration values.
                </li>
                <li>
                  Applying the formula when solute amount changes
                  during the process.
                </li>
              </ul>
            </section>

            <section aria-labelledby="assumptions-heading">
              <p className="eyebrow">Calculation limits</p>
              <h2 id="assumptions-heading">
                Assumptions and limitations
              </h2>
              <p>
                The dilution equation assumes that the amount of
                dissolved solute remains unchanged while solvent is
                added. Concentration and volume units must also be
                compatible before values are entered.
              </p>
              <p>
                The result may not represent real laboratory behavior
                when a reaction occurs, the solution volume is not
                additive, evaporation changes the concentration, or
                the solute is not distributed uniformly.
              </p>
            </section>

            <section aria-labelledby="related-calculators-heading">
              <p className="eyebrow">Related tools</p>
              <h2 id="related-calculators-heading">
                Related chemistry calculators
              </h2>
              <p>
                Calculate solution concentration from solute amount
                and volume with the{" "}
                <Link
                  className="article-inline-link"
                  href="/calculators/molarity-calculator"
                >
                  Molarity Calculator
                </Link>
                .
              </p>
              <p>
                Convert between sample mass and chemical amount with
                the{" "}
                <Link
                  className="article-inline-link"
                  href="/calculators/mass-moles-calculator"
                >
                  Mass to Moles Calculator
                </Link>
                .
              </p>
            </section>

            <section aria-labelledby="dilution-guide-heading">
              <p className="eyebrow">
                Formula, units and worked example
              </p>

              <h2 id="dilution-guide-heading">
                How to apply the dilution equation (M1V1 = M2V2)
              </h2>

              <p>
                Dilution adds solvent without changing total moles of solute, provided concentration units match on both sides and volume units match on both sides:
              </p>

              <ul className="article-list">
                <li>
                  <strong>Dilution formula:</strong>{" "}
                  <span>C1 × V1 = C2 × V2 (for matching concentration and volume units)</span>
                </li>
                <li>
                  <strong>Solvent volume note:</strong>{" "}
                  <span>V2 is total final solution volume; volume of solvent added equals V2 − V1 when volumes are additive.</span>
                </li>
              </ul>

              <h3>Worked example: diluting a stock solution</h3>
              <p>
                To prepare 500 mL of 0.10 M solution from a 2.0 M stock solution:
              </p>

              <ul className="article-list">
                <li>
                  <strong>Required stock volume (V1):</strong> (0.10 M × 500 mL) ÷ 2.0 M = 25 mL of stock.
                </li>
                <li>
                  <strong>Final volume check:</strong> Dilute 25 mL stock up to 500 mL total solution volume.
                </li>
              </ul>
            </section>

            <RelatedCalculators
              currentSlug="dilution-calculator"
              heading="Continue your chemistry calculations"
            />

            <section aria-labelledby="faq-heading">
              <p className="eyebrow">Questions and answers</p>
              <h2 id="faq-heading">Dilution FAQ</h2>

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
              <h2>Dilution checklist</h2>
              <ul>
                <li>Select the missing variable</li>
                <li>Enter the other three values</li>
                <li>Use matching concentration units</li>
                <li>Use matching volume units</li>
                <li>Confirm that solute amount stays constant</li>
              </ul>
            </div>
          </aside>
        </Container>
        <Container>
          <CalculatorTrustPanel subject="chemistry" />
        </Container>
      </section>
    </main>
  );
}
