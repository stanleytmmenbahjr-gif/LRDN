'use client';

import Image from 'next/image';
import { ScrollAnimation } from '@/components/animations';
import { Container } from '@/components/shared';
import { aboutImage, institutionInfo } from '@/data/homepage';
import React from 'react';

/**
 * About Section - Mission, Vision, and Values
 */
export const About: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Shared home/about image */}
          <ScrollAnimation className="relative">
            <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
              <Image src={aboutImage} alt="Liberia Development Review cover" fill className="object-cover object-top" priority />
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/30 via-transparent to-slate-950/40" />
            </div>
          </ScrollAnimation>

          {/* Right: Mission, Vision, Values */}
          <ScrollAnimation className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">About LRDN</h2>
              <p className="text-lg text-gray-700 leading-relaxed">{institutionInfo.mission}</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-blue-900 mb-2">Our Vision</h3>
              <p className="text-gray-700">{institutionInfo.vision}</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">What We Do</h3>
              <div className="grid grid-cols-1 gap-4">
                {institutionInfo.values.map((value: any) => (
                  <div key={value.title} className="bg-white p-4 rounded-lg border border-blue-100">
                    <h4 className="font-semibold text-blue-900 mb-1">{value.title}</h4>
                    <p className="text-sm text-gray-600">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </Container>
    </section>
  );
};
