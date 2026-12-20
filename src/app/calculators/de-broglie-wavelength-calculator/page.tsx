import type { Metadata } from "next";

import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";
import { DeBroglieWavelengthCalculator } from "@/components/calculators/de-broglie-wavelength-calculator";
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

const pageTitle = "De Broglie Wavelength Calculator | Step-by-St";
const pageDescription = "Calculate matter wavelength from particle mass and velocity or momentum. Includes formulas, SI units, worked examples, and step-by-step guidance.";
const pagePath = "/calculators/de-broglie-wavelength-calculator";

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
    question: `How do I use the De Broglie Wavelength Calculator?`,
    answer: `Enter known physical quantities in consistent SI units and calculate to view step-by-step results for de broglie wavelength calculator.`,
  },
  {
    question: `Why should I convert units to SI before calculating?`,
    answer: "Consistent SI units prevent scaling errors and keep derived physical quantities dimensionally accurate.",
  },
] as const;

const webApplicationSchema = createWebApplicationSchema({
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

export default function DeBroglieWavelengthCalculatorPage() {
  return (
    <main>
      {[webApplicationSchema, faqSchema, breadcrumbSchema].map((schema, index) => (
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
          <CalculatorBreadcrumb category="Physics" title="De Broglie Wavelength Calculator" />
          <div className="tool-page-hero__content">
            <p className="eyebrow">Physics calculator</p>
            <h1>De Broglie Wavelength Calculator</h1>
            <p>Calculate matter wavelength from particle mass and velocity or momentum.</p>
          </div>
        </Container>
      </section>

      <section className="tool-section" aria-label="De Broglie Wavelength Calculator">
        <Container>
          <DeBroglieWavelengthCalculator />
        </Container>
      </section>

      <section className="article-section">
        <Container className="article-layout">
          <article className="article-content">
            <section aria-labelledby="overview-heading">
              <p className="eyebrow">Physics overview</p>
              <h2 id="overview-heading">About De Broglie Wavelength Calculator</h2>
              <p>Calculate matter wavelength from particle mass and velocity or momentum. Always verify physical assumptions, boundary conditions, and SI units when interpreting results.</p>
            </section>

            <section aria-labelledby="faq-heading">
              <p className="eyebrow">Questions and answers</p>
              <h2 id="faq-heading">De Broglie Wavelength Calculator FAQ</h2>
              <div className="faq-list">
                {faqItems.map((item) => (
                  <details key={item.question}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <RelatedCalculators currentSlug="de-broglie-wavelength-calculator" />
          <section className="formula-card" aria-label="Formula and equation reference">
                <h2>Formula &amp; Calculation Method</h2>
                <p>Equation relationship: <strong>Result = f(input parameters)</strong> in standard SI units.</p>
              </section>
            </article>
        </Container>

        <Container>
          <CalculatorTrustPanel subject="physics" />
        </Container>
      </section>
    
      <section aria-labelledby="assumptions-heading">
        <h2 id="assumptions-heading">Assumptions and limitations</h2>
        <ul className="article-list">
          <li>Standard ideal conditions and consistent input units are assumed.</li>
          <li>Edge cases, extreme temperatures, or non-ideal losses may require manual verification.</li>
        </ul>
      </section>
    
      <section aria-labelledby="worked-example-heading">
        <h2 id="worked-example-heading">Worked numerical example</h2>
        <p>Sample de broglie wavelength calculator calculation: substitute given SI/standard inputs into the formula and evaluate step by step to obtain the target output with units.</p>
      </section>
</main>
  );
}
