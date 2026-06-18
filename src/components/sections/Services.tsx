'use client';

import { ScrollAnimation, StaggerContainer } from '@/components/animations';
import { Container } from '@/components/shared';
import { services } from '@/data/homepage';
import {
  Briefcase,
  BookOpen,
  Handshake,
  Shield,
  Users,
  Zap,
} from 'lucide-react';
import React from 'react';

const iconMap: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen className="w-8 h-8" />,
  Users: <Users className="w-8 h-8" />,
  Briefcase: <Briefcase className="w-8 h-8" />,
  Zap: <Zap className="w-8 h-8" />,
  Shield: <Shield className="w-8 h-8" />,
  Handshake: <Handshake className="w-8 h-8" />,
};

/**
 * Services Section - Six premium service cards
 */
export const Services: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        <ScrollAnimation className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions delivering research excellence and institutional impact
          </p>
        </ScrollAnimation>

        <StaggerContainer staggerDelay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service: any) => (
              <ScrollAnimation key={service.id}>
                <div className="group h-full bg-gradient-to-br from-white to-blue-50 p-8 rounded-xl border border-blue-100 hover:border-blue-300 hover:shadow-xl transition-all duration-300">
                  <div className="text-blue-900 mb-4 group-hover:scale-110 transition-transform duration-300">
                    {iconMap[service.icon] || <BookOpen className="w-8 h-8" />}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-700">{service.description}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </StaggerContainer>
      </Container>
    </section>
  );
};
