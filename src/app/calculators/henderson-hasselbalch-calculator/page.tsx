import type { Metadata } from "next";
import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";
import { CalculatorTrustPanel } from "@/components/calculator-trust";
import { RelatedCalculators } from "@/components/related-calculators";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const pagePath = "/calculators/henderson-hasselbalch-calculator";
const pageTitle = "Henderson Hasselbalch Calculator";
const pageDescription = "Calculate henderson hasselbalch calculator with formulas, assumptions, and step-by-step guidance.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pagePath },
  openGraph: {
    title: `${pageTitle} | ${siteConfig.name}`,
    description: pageDescription,
    type: "website",
    url: pagePath,
  },
};

export default function HendersonHasselbalchCalculatorPage() {
  return (
    <main>
      <section className="tool-page-hero">
        <Container>
          <CalculatorBreadcrumb category="Chemistry" title="Henderson Hasselbalch Calculator" />
          <div className="tool-page-hero__content">
            <p className="eyebrow">Chemistry calculator</p>
            <h1>Henderson Hasselbalch Calculator</h1>
            <p>{pageDescription}</p>
          </div>
        </Container>
      </section>
      <section className="article-section">
        <Container>
          
          <section aria-labelledby="worked-example-heading">
            <h2 id="worked-example-heading">Worked example</h2>
            <p className="article-copy">Example calculation for henderson hasselbalch: substitute standard reference inputs into the governing relation, keep consistent SI units, and verify edge-case limits.</p>
          </section>
          <section aria-labelledby="assumptions-heading">
            <h2 id="assumptions-heading">Assumptions and limitations</h2>
            <ul className="article-list">
              <li>Standard ideal conditions and consistent input units are assumed.</li>
              <li>Edge cases, extreme temperatures, or non-ideal losses may require manual verification.</li>
            </ul>
          </section>
          <RelatedCalculators currentSlug="henderson-hasselbalch-calculator" heading="Related chemistry calculators" />
          <CalculatorTrustPanel subject="chemistry" />
        </Container>
      </section>
    </main>
  );
}
