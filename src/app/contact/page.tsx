import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | ALH Science Hub",
  description: "Contact ALH Science Hub for feedback, formula corrections, classroom worksheets, or educator inquiries.",
  alternates: { canonical: "https://sciencecalchub.com/contact" },
};

export default function ContactPage() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\",\"name\":\"Contact Us | ALH Science Hub\",\"url\":\"https://sciencecalchub.com/contact\"}" }} />
      <main className="mx-auto max-w-4xl px-4 py-12 space-y-6">
      <h1 className="text-3xl font-bold">Contact Us</h1>
      <p className="text-base leading-relaxed opacity-90">
        Have feedback, spotted a formula correction, or want to suggest a new calculator? Reach out to our editorial and engineering team.
      </p>
      <section className="space-y-3 border-t pt-6">
        <h2 className="text-xl font-semibold">Direct Channels</h2>
        <ul className="list-disc pl-6 space-y-2 opacity-90">
          <li><strong>Email:</strong> <a href="mailto:support@sciencecalchub.com" className="text-cyan-400 hover:underline">support@sciencecalchub.com</a></li>
          <li><strong>Response Time:</strong> Typically within 1–2 business days.</li>
        </ul>
      </section>
      <nav className="flex gap-4 text-sm underline"><Link href="/calculators">Calculators</Link><Link href="/experiment-lab">Experiment Lab</Link></nav>
    </main>
      </>
  );
}
