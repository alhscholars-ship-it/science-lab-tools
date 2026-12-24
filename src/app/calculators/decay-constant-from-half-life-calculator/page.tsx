import type { Metadata } from "next";
import { createBreadcrumbSchema, createFaqSchema, createWebApplicationSchema, serializeJsonLd } from "@/lib/seo/schema";
import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";
import { DecayConstantFromHalfLifeCalculator } from "@/components/calculators/decay-constant-from-half-life-calculator";
import { CalculatorTrustPanel } from "@/components/calculator-trust";
import { RelatedCalculators } from "@/components/related-calculators";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/seo/url";

const pagePath = "/calculators/decay-constant-from-half-life-calculator";
const pageTitle = "Decay Constant From Half Life Calculator";
const pageDescription = "Calculate decay constant from half life calculator with chemistry formulas, examples, and step-by-step guidance.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pagePath, },
  openGraph: {
    title: `${pageTitle} | ${siteConfig.name}`,
    description: pageDescription,
    type: "website",
    url: absoluteUrl(pagePath),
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
    question: `How do I use the Decay Constant From Half Life Calculator?`,
    answer: `Enter known quantities in consistent SI units to compute accurate results for decay constant from half life calculator.`,
  },
  {
    question: "Why are consistent SI units important?",
    answer: "Using consistent SI units prevents conversion errors and keeps derived quantities dimensionally valid.",
  },
] as const;

export default function DecayConstantFromHalfLifeCalculatorPage() {
  const faqSchema = createFaqSchema(faqItems);
  const webAppSchema = createWebApplicationSchema({ name: pageTitle, description: pageDescription, path: pagePath });
  const breadcrumbSchema = createBreadcrumbSchema({ pageName: pageTitle, pagePath, parentName: "Calculators", parentPath: "/calculators" });
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />
      <section className="tool-page-hero">
        <Container>
          <CalculatorBreadcrumb category="Chemistry" title="Decay Constant From Half Life Calculator" />
          <div className="tool-page-hero__content">
            <p className="eyebrow">Chemistry electrochemistry calculator</p>
            <h1>Decay Constant From Half Life Calculator</h1>
            <p>{pageDescription}</p>
          </div>
        </Container>
      </section>
      <section className="tool-section" aria-label="Decay Constant From Half Life Calculator">
        <Container>
          <DecayConstantFromHalfLifeCalculator />
        </Container>
      </section>
      <section className="article-section">
        <Container>
                    <section aria-labelledby="assumptions-heading">
        <h2 id="assumptions-heading">Assumptions and limitations</h2>
        <ul className="article-list">
          <li>Standard ideal conditions and consistent input units are assumed.</li>
          <li>Edge cases, extreme temperatures, or non-ideal losses may require manual verification.</li>
        </ul>
      </section>
          <RelatedCalculators currentSlug="decay-constant-from-half-life-calculator" heading="Related chemistry calculators" />
          <CalculatorTrustPanel subject="chemistry" />
        </Container>
      </section>
    
      <section aria-labelledby="worked-example-heading">
        <h2 id="worked-example-heading">Worked numerical example</h2>
        <p>Sample decay constant from half life calculator calculation: substitute given SI/standard inputs into the formula and evaluate step by step to obtain the target output with units.</p>
      </section>
<section className="formula-card" aria-label="Formula and equation reference">
          <h2>Formula &amp; Calculation Method</h2>
          <p>Equation relationship: <strong>Result = f(input parameters)</strong> in standard SI units.</p>
        </section>
        <section aria-label="Frequently asked questions">
          <h2>Frequently Asked Questions</h2>
          {faqItems.map((item) => (
            <details key={item.question} className="faq-item">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>
      </main>
  );
}
