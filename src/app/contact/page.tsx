import { ContactCTA } from '@/components/sections';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | LRDN',
  description: 'Get in touch with the Liberia Research & Development Network.',
};

export default function ContactPage() {
  return (
    <main>
      <ContactCTA />
    </main>
  );
}
