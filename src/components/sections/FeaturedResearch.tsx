'use client';

import Image from 'next/image';
import { Container } from '@/components/shared';
import { ScrollAnimation, StaggerContainer } from '@/components/animations';
import { researchInitiatives } from '@/data/homepage';
import React from 'react';

/**
 * Featured Research section - Detailed research initiatives with full content
 */
export const FeaturedResearch: React.FC = () => {
  return (
    <section id="featured-research" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <Container>
        <ScrollAnimation className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Research</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            In-depth research initiatives advancing knowledge and policy in Liberia
          </p>
        </ScrollAnimation>

        <StaggerContainer staggerDelay={0.12}>
          <div className="space-y-12">
            {researchInitiatives.map((initiative: any) => (
              <ScrollAnimation key={initiative.id} className="group">
                <div className="bg-white rounded-3xl overflow-hidden border border-blue-100 shadow-sm hover:shadow-lg transition-all duration-300">
                  {/* Header with category and date */}
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-8 border-b border-blue-100">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 bg-white rounded-full border border-blue-200">
                          {initiative.category}
                        </span>
                        <span className="text-sm text-gray-600">{initiative.date}</span>
                      </div>
                      <span className="text-sm text-gray-600">{initiative.location}</span>
                    </div>
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{initiative.title}</h2>
                      <p className="text-lg text-blue-700 font-semibold">{initiative.subtitle}</p>
                    </div>
                  </div>

                  {/* Featured image */}
                  <div className="relative h-96 w-full">
                    <Image
                      src={initiative.image}
                      alt={initiative.title}
                      fill
                      className="object-cover"
                      priority={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-8 md:p-12">
                    <p className="text-lg text-gray-700 leading-relaxed mb-8">{initiative.excerpt}</p>
                    
                    <div className="prose prose-sm max-w-none mb-8">
                      {initiative.content.split('\n\n').map((paragraph: string, idx: number) => (
                        <p key={idx} className="text-gray-700 leading-relaxed mb-6">
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {/* Additional images */}
                    {initiative.images && initiative.images.length > 0 && (
                      <div className="mt-12 pt-8 border-t border-blue-100">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Research Documentation</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {initiative.images.map((img: string, idx: number) => (
                            <div key={idx} className="relative h-48 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                              <Image
                                src={img}
                                alt={`Research image ${idx + 1}`}
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* CTA */}
                    <div className="mt-8">
                      <button className="inline-flex items-center px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-900 to-blue-700 rounded-full hover:from-blue-800 hover:to-blue-600 transition-all duration-300 shadow-md hover:shadow-lg">
                        Download Full Report
                        <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                      </button>
                    </div>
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
