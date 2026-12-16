import type { Metadata } from "next";
import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";
import { WaterIonizationConstantKwAtTempCalculator } from "@/components/calculators/water-ionization-constant-kw-at-temp-calculator";
import { CalculatorTrustPanel } from "@/components/calculator-trust";
import { RelatedCalculators } from "@/components/related-calculators";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const pagePath = "/calculators/water-ionization-constant-kw-at-temp-calculator";
const pageTitle = "Water Ionization Constant Kw at Temp Calculator";
const pageDescription = "Calculate water ionization constant kw at temp calculator with chemistry formulas, examples, and step-by-step guidance.";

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

export default function WaterIonizationConstantKwAtTempCalculatorPage() {
  return (
    <main>
      <section className="tool-page-hero">
        <Container>
          <CalculatorBreadcrumb category="Chemistry" title="Water Ionization Constant Kw at Temp Calculator" />
          <div className="tool-page-hero__content">
            <p className="eyebrow">Chemistry equilibrium calculator</p>
            <h1>Water Ionization Constant Kw at Temp Calculator</h1>
            <p>{pageDescription}</p>
          </div>
        </Container>
      </section>
      <section className="tool-section" aria-label="Water Ionization Constant Kw at Temp Calculator">
        <Container>
          <WaterIonizationConstantKwAtTempCalculator />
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
          <RelatedCalculators currentSlug="water-ionization-constant-kw-at-temp-calculator" heading="Related chemistry calculators" />
          <CalculatorTrustPanel subject="chemistry" />
        </Container>
      </section>
    
      <section aria-labelledby="worked-example-heading">
        <h2 id="worked-example-heading">Worked numerical example</h2>
        <p>Sample water ionization constant kw at temp calculator calculation: substitute given SI/standard inputs into the formula and evaluate step by step to obtain the target output with units.</p>
      </section>
</main>
  );
}
