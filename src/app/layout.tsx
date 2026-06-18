import { Header, Footer } from '@/components/layout';
import '@/styles/globals.css';
import React from 'react';

export const metadata = {
  title: 'LRDN - Research & Development Network',
  description:
    'Liberia Research & Development Network - Advancing research, development and innovation through evidence-based solutions.',
  openGraph: {
    title: 'LRDN - Research & Development Network',
    description: 'Advancing research, development and innovation in Liberia',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">
        <Header />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
