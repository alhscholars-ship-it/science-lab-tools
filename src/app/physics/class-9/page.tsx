import Link from "next/link";
import type { Metadata } from "next";
import PhysicsClassHub from "@/components/physics/PhysicsClassHub";

export const metadata: Metadata = {
  title: "Class 9 Physics | ALH Hub",
  description:
    "Class 9 physics calculators and practical guides: kinematics, force, momentum, work, energy, density, pressure, and scientific notation.",
  keywords: ["physics class 9", "class 9 physics numericals", "physics calculators", "science lab tools"],
  alternates: { canonical: "https://sciencecalchub.com/physics/class-9" },
};

export default function PhysicsClass9Page() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Physics Class 9 Hub", url: "https://sciencecalchub.com/physics/class-9" }) }} />
      <h1 className="sr-only">Class 9 Physics Calculators, Formulas &amp; Lab Guide</h1>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Physics Class 9 Hub", url: "https://sciencecalchub.com/physics/class-9" }) }} />
      <PhysicsClassHub
      classLevel="9"
      summary="Structured numerical solvers, unit helpers, and practical lab links for Class 9 Physics students and teachers."
      topics={["Kinematics & Motion", "Newton's Laws", "Work & Energy", "Density & Pressure", "Thermal Properties"]}
      tools={[
        { href: "/calculators/scientific-calculator", title: "Scientific Calculator", note: "DEG/RAD, trig, logs, and SCI notation for numericals." },
        { href: "/calculators/kinematic-equations-calculator", title: "Kinematic Equations Solver", note: "SUVAT motion calculations with step checks." },
        { href: "/calculators/force-calculator", title: "Force (F = ma) Calculator", note: "Net force, mass, and acceleration." },
        { href: "/calculators/density-calculator", title: "Density Calculator", note: "Mass, volume, and specific gravity." },
        { href: "/calculators/work-calculator", title: "Work Calculator", note: "Mechanical work with angle and displacement." },
        { href: "/lab-equipment", title: "Lab Equipment Guide", note: "Vernier calipers, balances, and safety rules." },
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
