'use client';

import Image from 'next/image';
import { Button } from '@/components/shared';
import { Container } from '@/components/shared';
import { publications } from '@/data/homepage';
import { ScrollAnimation, StaggerContainer } from '@/components/animations';
import React from 'react';

export const Publications: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50">
      <Container>
        <ScrollAnimation className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Publications</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Research journal-style publications that showcase LRDN's latest studies and insights.
          </p>
        </ScrollAnimation>

        <StaggerContainer staggerDelay={0.13}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {publications.map((publication) => (
              <ScrollAnimation key={publication.id} className="flex flex-col lg:flex-row items-stretch gap-6 bg-white p-6 rounded-3xl border border-blue-100 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="relative h-64 w-full lg:w-72 rounded-3xl overflow-hidden bg-blue-900">
                  <Image src={publication.cover} alt={publication.title} fill className="object-cover" priority={false} />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-900">
                      {publication.category}
                    </span>
                    <h3 className="mt-4 text-3xl font-semibold text-gray-900">{publication.title}</h3>
                    <p className="mt-4 text-sm text-gray-600">Published {publication.date}</p>
                  </div>
                  <div className="mt-6">
                    <a
                      href={publication.downloadUrl}
                      className="inline-flex items-center justify-center rounded-lg bg-blue-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
                    >
                      Download PDF
                    </a>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </StaggerContainer>
      </Container>
    </section>
  );
};
