import {
  Hero,
  Statistics,
  About,
  Services,
  ResearchAreas,
  FeaturedProjects,
  Publications,
  News,
  Partners,
  Team,
  ContactCTA,
} from '@/components/sections';
import React from 'react';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statistics />
      <About />
      <Services />
      <ResearchAreas />
      <FeaturedProjects />
      <Publications />
      <News />
      <Partners />
      <Team />
      <ContactCTA />
    </>
  );
}
