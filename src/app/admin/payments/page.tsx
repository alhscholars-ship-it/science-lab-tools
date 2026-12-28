import type { Metadata } from 'next';
import Link from 'next/link';
import ClientPage from './client-page';

export const metadata: Metadata = {
  title: 'Admin Payments & Subscriptions Queue',
  description:
    'Review JazzCash, Easypaisa, and Meezan Bank payment proofs, approve or reject subscriptions, and inspect audit logs.',
  alternates: { canonical: '/admin/payments' },
  robots: { index: false, follow: false },
};

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Admin Payments Queue',
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="sr-only">Admin Payments & Subscriptions Queue</h1>
      <ClientPage />
      <nav aria-label="Related routes" className="mx-auto flex max-w-5xl gap-4 px-4 pb-8 text-xs text-slate-400">
        <Link href="/advance-labs">Advance Labs</Link>
        <Link href="/checkout/pk">PK Checkout</Link>
        <Link href="/calculators">Calculators</Link>
      </nav>
    </>
  );
}
