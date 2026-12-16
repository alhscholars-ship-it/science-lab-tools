import type { Metadata } from "next";
import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";
import { MolecularFormulaMultiplierCalculator } from "@/components/calculators/molecular-formula-multiplier-calculator";
import { CalculatorTrustPanel } from "@/components/calculator-trust";
import { RelatedCalculators } from "@/components/related-calculators";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const pagePath = "/calculators/molecular-formula-multiplier-calculator";
const pageTitle = "Molecular Formula Multiplier Calculator";
const pageDescription = "Calculate molecular formula multiplier calculator with chemistry formulas, examples, and step-by-step guidance.";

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

export default function MolecularFormulaMultiplierCalculatorPage() {
  return (
    <main>
      <section className="tool-page-hero">
        <Container>
          <CalculatorBreadcrumb category="Chemistry" title="Molecular Formula Multiplier Calculator" />
          <div className="tool-page-hero__content">
            <p className="eyebrow">Chemistry stoichiometry calculator</p>
            <h1>Molecular Formula Multiplier Calculator</h1>
            <p>{pageDescription}</p>
          </div>
        </Container>
      </section>
      <section className="tool-section" aria-label="Molecular Formula Multiplier Calculator">
        <Container>
          <MolecularFormulaMultiplierCalculator />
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
          <RelatedCalculators currentSlug="molecular-formula-multiplier-calculator" heading="Related chemistry calculators" />
          <CalculatorTrustPanel subject="chemistry" />
        </Container>
      </section>
    
      <section aria-labelledby="worked-example-heading">
        <h2 id="worked-example-heading">Worked numerical example</h2>
        <p>Sample molecular formula multiplier calculator calculation: substitute given SI/standard inputs into the formula and evaluate step by step to obtain the target output with units.</p>
      </section>
</main>
  );
}
