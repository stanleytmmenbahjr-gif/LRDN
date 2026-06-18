'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { Container } from '@/components/shared';
import { heroSlides } from '@/data/homepage';
import { animations } from '@/constants';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useEffect, useState, useRef, useCallback } from 'react';

/**
 * Hero Section - Full viewport hero with gradient overlay
 */
export const Hero: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const pausedRef = useRef(false);
  const intervalRef = useRef<number | null>(null);
  const activeSlide = heroSlides[activeIndex];

  const handlePrev = useCallback(
    () => setActiveIndex((index) => (index - 1 + heroSlides.length) % heroSlides.length),
    [],
  );
  const handleNext = useCallback(
    () => setActiveIndex((index) => (index + 1) % heroSlides.length),
    [],
  );

  const handleSwipe = useCallback(
    (_: any, info: { offset: { x: number } }) => {
      if (info.offset.x < -100) {
        handleNext();
      }
      if (info.offset.x > 100) {
        handlePrev();
      }
    },
    [handleNext, handlePrev],
  );

  useEffect(() => {
    intervalRef.current = window.setInterval(() => {
      if (!pausedRef.current) {
        setActiveIndex((index) => (index + 1) % heroSlides.length);
      }
    }, 5000);

    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleNext, handlePrev]);

  const scrollToSection = () => {
    const element = document.getElementById('statistics');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-950 touch-pan-y"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      onFocus={() => {
        pausedRef.current = true;
      }}
      onBlur={() => {
        pausedRef.current = false;
      }}
      tabIndex={-1}
    >
      <motion.div
        className="absolute inset-0"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        dragMomentum={false}
        whileDrag={{ cursor: 'grabbing' }}
        onDragEnd={handleSwipe}
      >
        <div className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              <Image
                src={activeSlide.src}
                alt={activeSlide.alt}
                fill
                sizes="100vw"
                className="object-cover"
                priority
                unoptimized={activeSlide.src.includes('lrdnliberia.com')}
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-blue-950/40 to-slate-950/95" />
        </div>
      </motion.div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        />
        <motion.div
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        />
      </div>

      <Container className="relative z-10">
        <button
          type="button"
          onClick={handlePrev}
          className="absolute left-4 top-1/2 z-20 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white shadow-lg shadow-slate-950/20 transition hover:bg-white/20"
          aria-label="Previous hero image"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="absolute right-4 top-1/2 z-20 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white shadow-lg shadow-slate-950/20 transition hover:bg-white/20"
          aria-label="Next hero image"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        <motion.div
          initial="initial"
          animate="animate"
          variants={animations.staggerContainer}
          className="text-center"
        >
          {/* Main Headline */}
          <motion.p variants={animations.staggerItem} className="text-xs tracking-[0.3em] text-cyan-300 uppercase mb-4">
            {activeSlide.eyebrow}
          </motion.p>
          <motion.h1
            variants={animations.staggerItem}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            {activeSlide.headline}
          </motion.h1>

          <motion.p variants={animations.staggerItem} className="text-lg md:text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            {activeSlide.description}
          </motion.p>

          <motion.div variants={animations.staggerItem} className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={activeSlide.primaryHref}
              className="inline-flex items-center justify-center rounded-full bg-orange-500 px-8 py-4 text-base font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-orange-400"
            >
              {activeSlide.primaryLabel}
            </a>
            <a
              href={activeSlide.secondaryHref}
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 py-4 text-base font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-white/20"
            >
              {activeSlide.secondaryLabel}
            </a>
          </motion.div>

          <motion.div variants={animations.staggerItem} className="mt-10 flex items-center justify-center gap-3">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`h-3 w-3 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.15)]' : 'bg-white/20 hover:bg-white/40'
                }`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select hero image ${idx + 1}`}
              />
            ))}
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        onClick={scrollToSection}
      >
        <ChevronDown className="w-8 h-8 text-white cursor-pointer" />
      </motion.div>
    </section>
  );
};
