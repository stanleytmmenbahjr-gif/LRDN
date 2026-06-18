import { News } from '@/components/sections';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'News | LRDN',
  description: 'Stay updated with the latest news and announcements from LRDN.',
};

export default function NewsPage() {
  return (
    <main>
      <News />
    </main>
  );
}
