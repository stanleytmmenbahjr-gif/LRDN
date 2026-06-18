'use client';

import { Container } from '@/components/shared';
import { partners } from '@/data/homepage';
import { ScrollAnimation, StaggerContainer } from '@/components/animations';
import Image from 'next/image';
import React from 'react';

export const Partners: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50">
      <Container>
        <ScrollAnimation className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Partners</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Strategic collaborations with institutions and organizations that share our research vision.
          </p>
        </ScrollAnimation>

        <StaggerContainer staggerDelay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center">
            {partners.map((partner) => (
              <ScrollAnimation key={partner.id} className="flex items-center justify-center rounded-3xl border border-blue-100 bg-white p-6 transition-all duration-300 hover:border-blue-300 hover:shadow-lg">
                <div className="relative h-20 w-32">
                  <Image src={partner.logo} alt={partner.name} fill className="object-contain" priority={false} />
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </StaggerContainer>
      </Container>
    </section>
  );
};
