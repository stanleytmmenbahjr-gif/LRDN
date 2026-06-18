'use client';

import Image from 'next/image';
import { Container } from '@/components/shared';
import { teamMembers } from '@/data/homepage';
import { ScrollAnimation, StaggerContainer } from '@/components/animations';
import { Linkedin, Mail, Twitter } from 'lucide-react';
import React from 'react';

export const Team: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <Container>
        <ScrollAnimation className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Leadership Team</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Meet the executives and senior leaders driving LRDN's mission and impact.
          </p>
        </ScrollAnimation>

        <StaggerContainer staggerDelay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <ScrollAnimation key={member.id} className="group overflow-hidden rounded-3xl border border-blue-100 bg-slate-50 p-6 transition-all duration-300 hover:shadow-xl">
                <div className="relative h-64 w-full overflow-hidden rounded-3xl bg-blue-900">
                  <Image src={member.image} alt={member.name} fill className="object-cover" priority={false} />
                </div>
                <div className="mt-6">
                  <h3 className="text-2xl font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-sm uppercase tracking-[0.2em] text-blue-900">{member.position}</p>
                  <p className="mt-4 text-gray-600 leading-relaxed">{member.bio}</p>
                </div>
                <div className="mt-6 flex items-center gap-4 text-blue-700">
                  {member.social?.twitter ? (
                    <a href={member.social.twitter} aria-label={`Twitter profile for ${member.name}`}>
                      <Twitter className="h-5 w-5" />
                    </a>
                  ) : null}
                  {member.social?.linkedin ? (
                    <a href={member.social.linkedin} aria-label={`LinkedIn profile for ${member.name}`}>
                      <Linkedin className="h-5 w-5" />
                    </a>
                  ) : null}
                  {member.social?.email ? (
                    <a href={`mailto:${member.social.email}`} aria-label={`Email ${member.name}`}>
                      <Mail className="h-5 w-5" />
                    </a>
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
