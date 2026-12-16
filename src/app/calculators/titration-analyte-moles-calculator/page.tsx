import type { Metadata } from "next";
import { CalculatorBreadcrumb } from "@/components/calculator-breadcrumb";
import { TitrationAnalyteMolesCalculator } from "@/components/calculators/titration-analyte-moles-calculator";
import { CalculatorTrustPanel } from "@/components/calculator-trust";
import { RelatedCalculators } from "@/components/related-calculators";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const pagePath = "/calculators/titration-analyte-moles-calculator";
const pageTitle = "Titration Analyte Moles Calculator";
const pageDescription = "Calculate titration analyte moles calculator with chemistry formulas, examples, and step-by-step guidance.";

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

export default function TitrationAnalyteMolesCalculatorPage() {
  return (
    <main>
      <section className="tool-page-hero">
        <Container>
          <CalculatorBreadcrumb category="Chemistry" title="Titration Analyte Moles Calculator" />
          <div className="tool-page-hero__content">
            <p className="eyebrow">Chemistry stoichiometry calculator</p>
            <h1>Titration Analyte Moles Calculator</h1>
            <p>{pageDescription}</p>
          </div>
        </Container>
      </section>
      <section className="tool-section" aria-label="Titration Analyte Moles Calculator">
        <Container>
          <TitrationAnalyteMolesCalculator />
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
          <RelatedCalculators currentSlug="titration-analyte-moles-calculator" heading="Related chemistry calculators" />
          <CalculatorTrustPanel subject="chemistry" />
        </Container>
      </section>
    
      <section aria-labelledby="worked-example-heading">
        <h2 id="worked-example-heading">Worked numerical example</h2>
        <p>Sample titration analyte moles calculator calculation: substitute given SI/standard inputs into the formula and evaluate step by step to obtain the target output with units.</p>
      </section>
</main>
  );
}
