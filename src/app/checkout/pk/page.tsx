import type { Metadata } from 'next';
import Link from 'next/link';
import ClientPage from './client-page';

export const metadata: Metadata = {
  title: 'Pakistan Checkout (PKR) — Pro Plans',
  description:
    'Submit JazzCash, Easypaisa, or Meezan Bank transfer proof to activate Student Pro or Teacher Pro on Science Lab Tools.',
  alternates: { canonical: '/checkout/pk' },
  robots: { index: false, follow: false },
};

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Pakistan Checkout',
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="sr-only">Pakistan Checkout (PKR) — Pro Plans</h1>
      <ClientPage />
      <nav aria-label="Related routes" className="mx-auto flex max-w-2xl gap-4 px-4 pb-8 text-xs text-slate-400">
        <Link href="/advance-labs">Advance Labs</Link>
        <Link href="/calculators">Calculators</Link>
      </nav>
    </>
  );
}
