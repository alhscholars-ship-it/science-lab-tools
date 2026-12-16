import type { Metadata } from "next";
import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";

import { DensityCalculator } from "@/components/calculators/density-calculator";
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

const pageTitle = "Density Calculator (ρ = m/V)";
const pageDescription =
  "Calculate density (ρ = m/V), mass, or volume in kg/m³, g/cm³, and g/mL with instant formula breakdowns and worked physics & chemistry steps.";

const pagePath = "/calculators/density-calculator";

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
    question: "What is the formula for density?",
    answer:
      "Density is calculated by dividing mass by volume. The formula is density equals mass divided by volume.",
  },
  {
    question: "Can this calculator solve for mass or volume?",
    answer:
      "Yes. Select density, mass, or volume as the missing variable and enter the other two known values.",
  },
  {
    question: "Can grams and milliliters be used together?",
    answer:
      "Yes, especially for liquids. When mass is entered in grams and volume in milliliters, density is reported in grams per milliliter.",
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
  sectionName: "Physics Calculators",
  sectionPath: "/physics-calculators",
});

export default function DensityCalculatorPage() {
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
            category="Physics"
            title="Density Calculator"
          />

          <div className="tool-page-hero__content">
            <p className="eyebrow">Physics and laboratory tool</p>
            <h1>Density Calculator</h1>
            <p>
              Calculate density, mass, or volume using common
              laboratory measurement units and clear working steps.
            </p>
          </div>
        </Container>
      </section>

      <section
        className="tool-section"
        aria-label="Density calculator"
      >
        <Container>
          <DensityCalculator />
        </Container>
      </section>

      <section className="article-section">
        <Container className="article-layout">
          <article className="article-content">
            <section aria-labelledby="formula-heading">
              <p className="eyebrow">Formula</p>
              <h2 id="formula-heading">
                How density is calculated
              </h2>

              <div className="formula-card">
                <p>
                  Density formula
                  <span>ρ = m ÷ V</span>
                </p>
              </div>

              <p>
                Density measures the amount of mass contained in a
                given volume. The symbol ρ represents density, m
                represents mass, and V represents volume.
              </p>
            </section>

            <section aria-labelledby="example-heading">
              <p className="eyebrow">Worked example</p>
              <h2 id="example-heading">
                Density calculation example
              </h2>

              <p>
                A sample has a mass of <strong>100 grams</strong> and
                occupies a volume of <strong>20 cubic centimeters</strong>.
              </p>

              <ol className="calculation-steps">
                <li>
                  Write the formula: density = mass ÷ volume
                </li>
                <li>
                  Substitute the values: 100 ÷ 20
                </li>
                <li>
                  Calculate the result: <strong>5</strong>
                </li>
                <li>
                  Report the density as{" "}
                  <strong>5 g/cm³</strong>
                </li>
              </ol>
            </section>

            <section aria-labelledby="units-heading">
              <p className="eyebrow">Unit guidance</p>
              <h2 id="units-heading">
                Use a consistent measurement system
              </h2>

              <p>
                Density units depend on the mass and volume units
                used. Common laboratory combinations include g/cm³,
                g/mL, and kg/m³.
              </p>

              <p>
                This calculator displays a selected unit system but
                does not automatically convert measurements entered
                in mixed units.
              </p>
            </section>

            <section aria-labelledby="mistakes-heading">
              <p className="eyebrow">Laboratory guidance</p>
              <h2 id="mistakes-heading">
                Common density mistakes
              </h2>

              <ul className="article-list">
                <li>Dividing volume by mass instead of mass by volume.</li>
                <li>Mixing incompatible mass and volume units.</li>
                <li>Using a measured container volume instead of sample volume.</li>
                <li>Ignoring significant figures in the final result.</li>
                <li>Rounding intermediate values too early.</li>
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
                <li>The calculation assumes consistent mass and volume units.</li>
                <li>The sample is treated as having uniform density throughout.</li>
                <li>Measured values should come from calibrated laboratory equipment.</li>
                <li>Experimental temperature effects on density are not included.</li>
                <li>Results are only as accurate as the values entered.</li>
              </ul>
            </section>

            <section aria-labelledby="density-guide-heading">
              <p className="eyebrow">
                Formula, SI units and worked example
              </p>

              <h2 id="density-guide-heading">
                How to calculate density (ρ = m ÷ V) in physics and chemistry
              </h2>

              <p>
                Density compares mass per unit volume; keep mass and volume units consistent (such as g and mL/cm³, or kg and m³):
              </p>

              <ul className="article-list">
                <li>
                  <strong>Density formula:</strong>{" "}
                  <span>ρ = mass (m) ÷ volume (V)</span>
                </li>
                <li>
                  <strong>Unit equivalence:</strong>{" "}
                  <span>1 g/cm³ equals 1 g/mL and corresponds to 1000 kg/m³.</span>
                </li>
              </ul>

              <h3>Worked example: solid sample density</h3>
              <p>
                A sample has mass 24.0 g and displaces 8.0 cm³ of liquid:
              </p>

              <ul className="article-list">
                <li>
                  <strong>Density calculation:</strong> 24.0 g ÷ 8.0 cm³ = 3.0 g/cm³.
                </li>
                <li>
                  <strong>SI conversion check:</strong> 3.0 g/cm³ = 3,000 kg/m³.
                </li>
              </ul>
            </section>

            <RelatedCalculators
              currentSlug="density-calculator"
              heading="Continue your measurement analysis"
            />

<section aria-labelledby="faq-heading">
              <p className="eyebrow">Questions and answers</p>
              <h2 id="faq-heading">Density FAQ</h2>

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
              <h2>Density checklist</h2>
              <ul>
                <li>Select the missing variable</li>
                <li>Enter the other two values</li>
                <li>Choose one consistent unit system</li>
                <li>Use mass divided by volume</li>
                <li>Include the correct compound unit</li>
              </ul>
            </div>
          </aside>
        </Container>
        <Container>
          <CalculatorTrustPanel subject="physics" />
        </Container>
      </section>
    </main>
  );
}
