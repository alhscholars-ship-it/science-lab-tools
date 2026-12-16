import type { Metadata } from "next";
import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";
import { ArrheniusRateConstantAtTargetTempCalculator } from "@/components/calculators/arrhenius-rate-constant-at-target-temp-calculator";
import { CalculatorTrustPanel } from "@/components/calculator-trust";
import { RelatedCalculators } from "@/components/related-calculators";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const pagePath = "/calculators/arrhenius-rate-constant-at-target-temp-calculator";
const pageTitle = "Arrhenius Rate Constant at Target Temp Calculator";
const pageDescription = "Calculate arrhenius rate constant at target temp calculator with chemistry formulas, examples, and step-by-step guidance.";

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

export default function ArrheniusRateConstantAtTargetTempCalculatorPage() {
  return (
    <main>
      <section className="tool-page-hero">
        <Container>
          <CalculatorBreadcrumb category="Chemistry" title="Arrhenius Rate Constant at Target Temp Calculator" />
          <div className="tool-page-hero__content">
            <p className="eyebrow">Chemistry kinetics calculator</p>
            <h1>Arrhenius Rate Constant at Target Temp Calculator</h1>
            <p>{pageDescription}</p>
          </div>
        </Container>
      </section>
      <section className="tool-section" aria-label="Arrhenius Rate Constant at Target Temp Calculator">
        <Container>
          <ArrheniusRateConstantAtTargetTempCalculator />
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
          <RelatedCalculators currentSlug="arrhenius-rate-constant-at-target-temp-calculator" heading="Related chemistry calculators" />
          <CalculatorTrustPanel subject="chemistry" />
        </Container>
      </section>
    
      <section aria-labelledby="worked-example-heading">
        <h2 id="worked-example-heading">Worked numerical example</h2>
        <p>Sample arrhenius rate constant at target temp calculator calculation: substitute given SI/standard inputs into the formula and evaluate step by step to obtain the target output with units.</p>
      </section>
</main>
  );
}
