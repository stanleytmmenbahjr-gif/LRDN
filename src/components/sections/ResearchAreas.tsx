'use client';

import { ScrollAnimation, StaggerContainer } from '@/components/animations';
import { Container } from '@/components/shared';
import { researchAreas } from '@/data/homepage';
import {
  BookMarked,
  Building2,
  Cpu,
  Globe,
  Heart,
  Leaf,
  Lightbulb,
  TrendingUp,
  Users,
  Zap,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import React, { useEffect, useState, useRef, useCallback } from 'react';

const iconMap: Record<string, React.ReactNode> = {
  BookMarked: <BookMarked className="w-6 h-6" />,
  Heart: <Heart className="w-6 h-6" />,
  Leaf: <Leaf className="w-6 h-6" />,
  Cpu: <Cpu className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  Building2: <Building2 className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  TrendingUp: <TrendingUp className="w-6 h-6" />,
  Globe: <Globe className="w-6 h-6" />,
  Lightbulb: <Lightbulb className="w-6 h-6" />,
};

/**
 * Research Areas Section - Interactive research area cards
 */
export const ResearchAreas: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = researchAreas[activeIndex];
  const intervalRef = useRef<number | null>(null);
  const pausedRef = useRef(false);

  const startAuto = useCallback(() => {
    if (intervalRef.current) window.clearInterval(intervalRef.current);
    intervalRef.current = window.setInterval(() => {
      if (!pausedRef.current) setActiveIndex((i) => (i + 1) % researchAreas.length);
    }, 10000);
  }, []);

  useEffect(() => {
    startAuto();
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [startAuto]);

  const handlePrev = useCallback(() => setActiveIndex((i) => (i - 1 + researchAreas.length) % researchAreas.length), []);
  const handleNext = useCallback(() => setActiveIndex((i) => (i + 1) % researchAreas.length), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handlePrev, handleNext]);

  return (
    <section className="py-20 bg-gray-50">
      <Container>
        <ScrollAnimation className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Research Areas</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive research addressing critical development challenges
          </p>
        </ScrollAnimation>

        <StaggerContainer staggerDelay={0.08}>
          <div
            className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-slate-950/95 p-6 shadow-[0_40px_80px_rgba(15,23,42,0.6)]"
            onMouseEnter={() => (pausedRef.current = true)}
            onMouseLeave={() => (pausedRef.current = false)}
            onFocus={() => (pausedRef.current = true)}
            onBlur={() => (pausedRef.current = false)}
            tabIndex={-1}
          >
            <div className="pointer-events-none absolute inset-0 opacity-40">
              <div className="absolute left-1/3 top-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
              <div className="absolute right-8 bottom-14 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
            </div>

            <button
              aria-label="Previous research area"
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center h-12 w-12 rounded-full bg-white/6 text-white hover:bg-white/10 transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              aria-label="Next research area"
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 inline-flex items-center justify-center h-12 w-12 rounded-full bg-white/6 text-white hover:bg-white/10 transition"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="relative z-10 overflow-hidden px-4 md:px-6 py-10">
              <div className="mx-auto max-w-3xl rounded-[2.5rem] border border-white/10 bg-slate-900/95 p-10 shadow-[0_32px_64px_rgba(15,23,42,0.5)]">
                <div className="mb-6 inline-flex items-center justify-center rounded-3xl bg-cyan-500/10 px-4 py-3 text-cyan-200 shadow-sm shadow-cyan-500/10 backdrop-blur-sm">
                  {iconMap[active.icon] || <Lightbulb className="w-6 h-6" />}
                </div>
                <h3 className="text-4xl font-semibold text-white mb-4">{active.title}</h3>
                <p className="text-base leading-8 text-slate-300">{active.description}</p>
              </div>

              <div className="mt-10 flex items-center justify-center gap-3">
                {researchAreas.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`h-3 w-3 rounded-full transition-all duration-300 ${
                      idx === activeIndex ? 'bg-cyan-300 shadow-[0_0_0_6px_rgba(34,211,238,0.12)]' : 'bg-white/20 hover:bg-white/40'
                    }`}
                    aria-label={`Show slide ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                  />
                ))}
              </div>

              <div className="sr-only" aria-live="polite">
                {active.title}
              </div>
            </div>
          </div>
        </StaggerContainer>
      </Container>
    </section>
  );
};
