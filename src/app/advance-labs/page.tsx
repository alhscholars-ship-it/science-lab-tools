import type { Metadata } from 'next';
import Link from 'next/link';
import ClientPage from './client-page';

export const metadata: Metadata = {
  title: 'Advance Labs & 150+ Science Tools Hub',
  description:
    'Explore 6 flagship science labs and 150+ advance tools with 3 free trials per tool, plus 327 free calculators on Science Lab Tools.',
  alternates: { canonical: '/advance-labs' },
  robots: { index: true, follow: true },
};

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Advance Labs & 150+ Science Tools Hub',
    applicationCategory: 'EducationalApplication',
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="sr-only">Advance Labs & 150+ Science Tools Hub</h1>
      <ClientPage />
      <nav aria-label="Related science hubs" className="mx-auto flex max-w-5xl flex-wrap gap-4 px-4 pb-8 text-xs text-slate-400">
        <Link href="/calculators">All Calculators</Link>
        <Link href="/physics-calculators">Physics Calculators</Link>
        <Link href="/chemistry-calculators">Chemistry Calculators</Link>
        <Link href="/laboratory-calculators">Laboratory Calculators</Link>
        <Link href="/checkout/pk">PK Checkout</Link>
      </nav>
    </>
  );
}
