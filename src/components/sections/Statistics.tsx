'use client';

import { CountUp } from '@/components/animations';
import { ScrollAnimation, StaggerContainer } from '@/components/animations';
import { Container } from '@/components/shared';
import { statistics } from '@/data/homepage';
import React from 'react';

/**
 * Statistics Section - Animated counters with statistics
 */
export const Statistics: React.FC = () => {
  return (
    <section id="statistics" className="py-20 bg-white">
      <Container>
        <StaggerContainer staggerDelay={0.15}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {statistics.map((stat: any) => (
              <ScrollAnimation
                key={stat.label}
                className="text-center p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 hover:border-blue-300 shadow-sm transition-all duration-300"
              >
                <div className="mb-4">
                  <CountUp
                    end={stat.value}
                    duration={2}
                    suffix={stat.suffix}
                    className="text-6xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-cyan-600"
                  />
                </div>
                <p className="text-lg font-medium text-blue-900">{stat.label}</p>
              </ScrollAnimation>
            ))}
          </div>
        </StaggerContainer>
      </Container>
    </section>
  );
};
