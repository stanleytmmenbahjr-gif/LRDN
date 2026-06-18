'use client';

import Image from 'next/image';
import { Container } from '@/components/shared';
import { newsArticles } from '@/data/homepage';
import { ScrollAnimation, StaggerContainer } from '@/components/animations';
import React from 'react';

export const News: React.FC = () => {
  const featured = newsArticles.find((article) => article.featured) ?? newsArticles[0];
  const latest = newsArticles.filter((article) => !article.featured).slice(0, 3);

  return (
    <section className="py-20 bg-white">
      <Container>
        <ScrollAnimation className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest News</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay up to date with LRDN's recent news, announcements, and featured stories.
          </p>
        </ScrollAnimation>

        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <ScrollAnimation className="group rounded-3xl overflow-hidden border border-blue-100 shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="relative h-96 w-full">
              <Image src={featured.image} alt={featured.title} fill className="object-cover" priority={false} />
            </div>
            <div className="p-8 bg-white">
              <p className="text-sm uppercase tracking-[0.2em] text-blue-900">{featured.category}</p>
              <h3 className="mt-4 text-4xl font-semibold text-gray-900">{featured.title}</h3>
              <p className="mt-4 text-gray-600 leading-relaxed">{featured.excerpt}</p>
              <p className="mt-6 text-sm text-gray-500">{featured.date}</p>
            </div>
          </ScrollAnimation>

          <StaggerContainer staggerDelay={0.12}>
            <div className="space-y-6">
              {latest.map((article) => (
                <ScrollAnimation key={article.id} className="flex gap-4 rounded-3xl border border-blue-100 p-5 hover:border-blue-300 transition-all duration-300">
                  <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-3xl bg-blue-900">
                    <Image src={article.image} alt={article.title} fill className="object-cover" priority={false} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-blue-900">{article.category}</p>
                    <h4 className="mt-2 text-lg font-semibold text-gray-900">{article.title}</h4>
                    <p className="mt-2 text-sm text-gray-600">{article.excerpt}</p>
                    <p className="mt-3 text-xs text-gray-500">{article.date}</p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </Container>
    </section>
  );
};
