import type { Metadata } from 'next';
import AdminClientPage from './client-page';

export const metadata: Metadata = {
  title: 'Admin Portal | ALH Science Hub',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminClientPage />;
}
