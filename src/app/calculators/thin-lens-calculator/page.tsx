import type { Metadata } from "next";

import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";
import { ThinLensCalculator } from "@/components/calculators/thin-lens-calculator";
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

const pageTitle = "Thin Lens & Magnification Calculator | Step-by-Step Physics Tool";
const pageDescription = "Solve focal length, object distance, image distance, and linear magnification for converging or diverging lenses.";
const pagePath = "/calculators/thin-lens-calculator";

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
    question: `How do I use the Thin Lens & Magnification Calculator?`,
    answer: `Enter known physical quantities in consistent SI units and calculate to view step-by-step results for thin lens & magnification calculator.`,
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

export default function ThinLensCalculatorPage() {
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
          <CalculatorBreadcrumb category="Physics" title="Thin Lens & Magnification Calculator" />
          <div className="tool-page-hero__content">
            <p className="eyebrow">Physics calculator</p>
            <h1>Thin Lens & Magnification Calculator</h1>
            <p>Solve focal length, object distance, image distance, and linear magnification for converging or diverging lenses.</p>
          </div>
        </Container>
      </section>

      <section className="tool-section" aria-label="Thin Lens & Magnification Calculator">
        <Container>
          <ThinLensCalculator />
        </Container>
      </section>

      <section className="article-section">
        <Container className="article-layout">
          <article className="article-content">
            <section aria-labelledby="overview-heading">
              <p className="eyebrow">Physics overview</p>
              <h2 id="overview-heading">About Thin Lens & Magnification Calculator</h2>
              <p>Solve focal length, object distance, image distance, and linear magnification for converging or diverging lenses. Always verify physical assumptions, boundary conditions, and SI units when interpreting results.</p>
            </section>

            <section aria-labelledby="faq-heading">
              <p className="eyebrow">Questions and answers</p>
              <h2 id="faq-heading">Thin Lens & Magnification Calculator FAQ</h2>
              <div className="faq-list">
                {faqItems.map((item) => (
                  <details key={item.question}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <RelatedCalculators currentSlug="thin-lens-calculator" />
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
        <p>Sample thin lens calculator calculation: substitute given SI/standard inputs into the formula and evaluate step by step to obtain the target output with units.</p>
      </section>
</main>
  );
}
