import { FeaturedProjects } from '@/components/sections';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects | LRDN',
  description: 'View our portfolio of research and development projects.',
};

export default function ProjectsPage() {
  return (
    <main>
      <FeaturedProjects />
    </main>
  );
}
