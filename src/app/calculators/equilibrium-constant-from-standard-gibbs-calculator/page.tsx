import type { Metadata } from "next";
import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";
import { EquilibriumConstantFromStandardGibbsCalculator } from "@/components/calculators/equilibrium-constant-from-standard-gibbs-calculator";
import { CalculatorTrustPanel } from "@/components/calculator-trust";
import { RelatedCalculators } from "@/components/related-calculators";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const pagePath = "/calculators/equilibrium-constant-from-standard-gibbs-calculator";
const pageTitle = "Equilibrium Constant From Standard Gibbs Calculator";
const pageDescription = "Calculate equilibrium constant from standard gibbs calculator with chemistry formulas, examples, and step-by-step guidance.";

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

export default function EquilibriumConstantFromStandardGibbsCalculatorPage() {
  return (
    <main>
      <section className="tool-page-hero">
        <Container>
          <CalculatorBreadcrumb category="Chemistry" title="Equilibrium Constant From Standard Gibbs Calculator" />
          <div className="tool-page-hero__content">
            <p className="eyebrow">Chemistry thermochemistry calculator</p>
            <h1>Equilibrium Constant From Standard Gibbs Calculator</h1>
            <p>{pageDescription}</p>
          </div>
        </Container>
      </section>
      <section className="tool-section" aria-label="Equilibrium Constant From Standard Gibbs Calculator">
        <Container>
          <EquilibriumConstantFromStandardGibbsCalculator />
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
          <RelatedCalculators currentSlug="equilibrium-constant-from-standard-gibbs-calculator" heading="Related chemistry calculators" />
          <CalculatorTrustPanel subject="chemistry" />
        </Container>
      </section>
    
      <section aria-labelledby="worked-example-heading">
        <h2 id="worked-example-heading">Worked numerical example</h2>
        <p>Sample equilibrium constant from standard gibbs calculator calculation: substitute given SI/standard inputs into the formula and evaluate step by step to obtain the target output with units.</p>
      </section>
</main>
  );
}
