import Link from "next/link";
import type { Metadata } from "next";
import PhysicsClassHub from "@/components/physics/PhysicsClassHub";

export const metadata: Metadata = {
  title: "Class 10 Physics | ALH Hub",
  description:
    "Class 10 physics calculators and guides: simple pendulum, waves, optics, thin lens, Ohm's law, circuits, and radioactivity.",
  keywords: ["physics class 10", "class 10 physics numericals", "ohms law calculator", "thin lens calculator"],
  alternates: { canonical: "https://sciencecalchub.com/physics/class-10" },
};

export default function PhysicsClass10Page() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Physics Class 10 Hub", url: "https://sciencecalchub.com/physics/class-10" }) }} />
      <h1 className="sr-only">Class 10 Physics Calculators, Formulas &amp; Lab Guide</h1>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Physics Class 10 Hub", url: "https://sciencecalchub.com/physics/class-10" }) }} />
      <PhysicsClassHub
      classLevel="10"
      summary="Practical calculators and lab references for Class 10 Physics: oscillations, waves, optics, electricity, and nuclear decay."
      topics={["Simple Harmonic Motion", "Wave Speed", "Optics & Lenses", "Ohm's Law & Circuits", "Radioactive Decay"]}
      tools={[
        { href: "/calculators/simple-pendulum-calculator", title: "Simple Pendulum Calculator", note: "Time period, length, and gravity checks." },
        { href: "/calculators/wave-speed-calculator", title: "Wave Speed Calculator", note: "Frequency, wavelength, and wave velocity." },
        { href: "/calculators/thin-lens-calculator", title: "Thin Lens Calculator", note: "Focal length, object distance, and magnification." },
        { href: "/calculators/ohms-law-calculator", title: "Ohm's Law Calculator", note: "Voltage, current, resistance, and power." },
        { href: "/calculators/radioactive-decay-calculator", title: "Radioactive Decay Calculator", note: "Half-life and remaining activity." },
        { href: "/experiment-lab", title: "Virtual Experiment Lab", note: "Regression charts and PDF lab reports." },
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
