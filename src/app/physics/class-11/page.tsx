import Link from "next/link";
import type { Metadata } from "next";
import PhysicsClassHub from "@/components/physics/PhysicsClassHub";

export const metadata: Metadata = {
  title: "Class 11 Physics | ALH Hub",
  description:
    "Class 11 physics calculators and uncertainty tools: significant figures, error propagation, projectile motion, rotational dynamics, and thermodynamics.",
  keywords: ["physics class 11", "uncertainty propagation calculator", "projectile motion calculator", "significant figures"],
  alternates: { canonical: "https://sciencecalchub.com/physics/class-11" },
};

export default function PhysicsClass11Page() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Physics Class 11 Hub", url: "https://sciencecalchub.com/physics/class-11" }) }} />
      <h1 className="sr-only">Class 11 Physics Calculators, Formulas &amp; Lab Guide</h1>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Physics Class 11 Hub", url: "https://sciencecalchub.com/physics/class-11" }) }} />
      <PhysicsClassHub
      classLevel="11"
      summary="Higher-precision solvers and error-analysis tools for Class 11 Physics coursework and lab reports."
      topics={["Measurement Uncertainty", "Projectile Motion", "Rotational Dynamics", "Fluid Mechanics", "Thermodynamics"]}
      tools={[
        { href: "/calculators/measurement-uncertainty-calculator", title: "Measurement Uncertainty", note: "Absolute and relative uncertainty for lab readings." },
        { href: "/calculators/uncertainty-propagation-calculator", title: "Uncertainty Propagation", note: "Error propagation across derived formulas." },
        { href: "/calculators/projectile-motion-calculator", title: "Projectile Motion", note: "Range, max height, and flight time." },
        { href: "/calculators/moment-of-inertia-calculator", title: "Moment of Inertia", note: "Rotational inertia for standard geometries." },
        { href: "/calculators/ideal-gas-law-calculator", title: "Ideal Gas Law (PV = nRT)", note: "Pressure, volume, moles, and temperature." },
        { href: "/lab-reports/significant-figures-in-lab-reports", title: "Sig Figs in Lab Reports", note: "Rounding and reporting rules." },
      ]}
    />
      </>
  );
}

      <nav aria-label="Related physics resources" className="mt-8 flex flex-wrap gap-4 text-sm underline">
        <Link href="/calculators">All Calculators</Link>
        <Link href="/experiment-lab">Experiment Lab</Link>
        <Link href="/formulas">Formulas</Link>
      </nav>
