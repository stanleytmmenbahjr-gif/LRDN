'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/shared';
import { ScrollAnimation, StaggerContainer } from '@/components/animations';
import { projects } from '@/data/homepage';
import React from 'react';

/**
 * Featured Projects section
 */
export const FeaturedProjects: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        <ScrollAnimation className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Highlighting flagship initiatives that drive sustainable impact across Liberia.
          </p>
        </ScrollAnimation>

        <StaggerContainer staggerDelay={0.12}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ScrollAnimation key={project.id} className="group rounded-3xl overflow-hidden border border-blue-100 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="relative h-72 w-full">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    priority={false}
                  />
                </div>
                <div className="p-6 bg-white">
                  <span className="inline-flex px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 bg-blue-50 rounded-full">
                    {project.category}
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold text-gray-900">{project.title}</h3>
                  <p className="mt-3 text-gray-600 leading-relaxed">{project.summary}</p>
                  {project.link ? (
                    <Link
                      href={project.link}
                      className="mt-6 inline-flex items-center text-sm font-semibold text-blue-900 hover:text-blue-700"
                    >
                      Read More
                    </Link>
                  ) : null}
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </StaggerContainer>
      </Container>
    </section>
  );
};
