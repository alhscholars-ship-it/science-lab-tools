import type { Metadata } from "next";

import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";
import { SnellsLawCalculator } from "@/components/calculators/snells-law-calculator";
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

const pageTitle = "Snell's Law & Refraction Calculator | Step-by";
const pageDescription = "Calculate refracted angle, incident angle, refractive index, or critical angle at a boundary. Includes formulas, SI units, worked examples, and step-by-step guidance";
const pagePath = "/calculators/snells-law-calculator";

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
    question: `How do I use the Snell's Law & Refraction Calculator?`,
    answer: `Enter known physical quantities in consistent SI units and calculate to view step-by-step results for snell's law & refraction calculator.`,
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

export default function SnellsLawCalculatorPage() {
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
          <CalculatorBreadcrumb category="Physics" title="Snell's Law & Refraction Calculator" />
          <div className="tool-page-hero__content">
            <p className="eyebrow">Physics calculator</p>
            <h1>Snell&apos;s Law &amp; Refraction Calculator</h1>
            <p>Calculate refracted angle, incident angle, refractive index, or critical angle at a boundary.</p>
          </div>
        </Container>
      </section>

      <section className="tool-section" aria-label="Snell's Law & Refraction Calculator">
        <Container>
          <SnellsLawCalculator />
        </Container>
      </section>

      <section className="article-section">
        <Container className="article-layout">
          <article className="article-content">
            <section aria-labelledby="overview-heading">
              <p className="eyebrow">Physics overview</p>
              <h2 id="overview-heading">About Snell&apos;s Law &amp; Refraction Calculator</h2>
              <p>Calculate refracted angle, incident angle, refractive index, or critical angle at a boundary. Always verify physical assumptions, boundary conditions, and SI units when interpreting results.</p>
            </section>

            <section aria-labelledby="faq-heading">
              <p className="eyebrow">Questions and answers</p>
              <h2 id="faq-heading">Snell&apos;s Law &amp; Refraction Calculator FAQ</h2>
              <div className="faq-list">
                {faqItems.map((item) => (
                  <details key={item.question}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <RelatedCalculators currentSlug="snells-law-calculator" />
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
        <p>Sample snells law calculator calculation: substitute given SI/standard inputs into the formula and evaluate step by step to obtain the target output with units.</p>
      </section>
</main>
  );
}
