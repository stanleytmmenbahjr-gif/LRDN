'use client';

import { animations } from '@/constants/animations';
import { motion, MotionProps, Variants } from 'framer-motion';
import React from 'react';

interface ScrollAnimationProps extends Omit<MotionProps, 'variants'> {
  children: React.ReactNode;
  variants?: Variants;
  threshold?: number;
  className?: string;
  delay?: number;
}

/**
 * ScrollAnimation - Component that triggers animation on scroll
 */
export const ScrollAnimation: React.FC<ScrollAnimationProps> = ({
  children,
  variants,
  threshold = 0.1,
  className = '',
  delay,
  ...props
}) => {
  const defaultVariants = delay 
    ? animations.floatInDelay(delay)
    : animations.floatIn;

  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: threshold }}
      variants={variants || defaultVariants}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface StaggerContainerProps {
  children: React.ReactNode;
  staggerDelay?: number;
}

/**
 * StaggerContainer - Container for staggered child animations
 */
export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  staggerDelay = 0.1,
}) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
    >
      {children}
    </motion.div>
  );
};
