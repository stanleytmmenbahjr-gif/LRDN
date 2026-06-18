import { About } from '@/components/sections';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | LRDN',
  description: 'Learn about the Liberia Research & Development Network, our mission, vision, and values.',
};

export default function AboutPage() {
  return (
    <main>
      <About />
    </main>
  );
}
