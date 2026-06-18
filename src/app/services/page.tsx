import { Services } from '@/components/sections';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services | LRDN',
  description: 'Explore our research methods, consultancy services, and capacity building programs.',
};

export default function ServicesPage() {
  return (
    <main>
      <Services />
    </main>
  );
}
