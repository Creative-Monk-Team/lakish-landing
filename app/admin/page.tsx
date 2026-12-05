import type { Metadata } from 'next';
import AdminConcernsClient from '@/components/AdminConcernsClient';

export const metadata: Metadata = {
  title: 'Concern Desk Admin — Ward No. 32, Chandigarh',
  description: 'Authorized concern management portal for Ward No. 32, Chandigarh.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminConcernsClient />;
}
