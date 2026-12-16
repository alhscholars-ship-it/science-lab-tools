import type { Metadata } from "next";
import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";
import { MolarHeatCapacityFromHeatAndDeltaTCalculator } from "@/components/calculators/molar-heat-capacity-from-heat-and-delta-t-calculator";
import { CalculatorTrustPanel } from "@/components/calculator-trust";
import { RelatedCalculators } from "@/components/related-calculators";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const pagePath = "/calculators/molar-heat-capacity-from-heat-and-delta-t-calculator";
const pageTitle = "Molar Heat Capacity From Heat and Delta T Calculator";
const pageDescription = "Calculate molar heat capacity from heat and delta t calculator with chemistry formulas, examples, and step-by-step guidance.";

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

export default function MolarHeatCapacityFromHeatAndDeltaTCalculatorPage() {
  return (
    <main>
      <section className="tool-page-hero">
        <Container>
          <CalculatorBreadcrumb category="Chemistry" title="Molar Heat Capacity From Heat and Delta T Calculator" />
          <div className="tool-page-hero__content">
            <p className="eyebrow">Chemistry thermochemistry calculator</p>
            <h1>Molar Heat Capacity From Heat and Delta T Calculator</h1>
            <p>{pageDescription}</p>
          </div>
        </Container>
      </section>
      <section className="tool-section" aria-label="Molar Heat Capacity From Heat and Delta T Calculator">
        <Container>
          <MolarHeatCapacityFromHeatAndDeltaTCalculator />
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
          <RelatedCalculators currentSlug="molar-heat-capacity-from-heat-and-delta-t-calculator" heading="Related chemistry calculators" />
          <CalculatorTrustPanel subject="chemistry" />
        </Container>
      </section>
    
      <section aria-labelledby="worked-example-heading">
        <h2 id="worked-example-heading">Worked numerical example</h2>
        <p>Sample molar heat capacity from heat and delta t calculator calculation: substitute given SI/standard inputs into the formula and evaluate step by step to obtain the target output with units.</p>
      </section>
</main>
  );
}
