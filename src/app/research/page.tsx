import { ResearchAreas, FeaturedResearch } from '@/components/sections';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Research | LRDN',
  description: 'Discover our research areas and initiatives at the Liberia Research & Development Network.',
};

export default function ResearchPage() {
  return (
    <main>
      <ResearchAreas />
      <FeaturedResearch />
    </main>
  );
}
