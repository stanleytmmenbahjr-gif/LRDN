'use client';

import { colors } from '@/constants';
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

/**
 * Button - Reusable button component
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const baseStyles = 'font-semibold rounded-lg transition-all duration-300 cursor-pointer';

  const variants = {
    primary: `bg-[${colors.primary}] text-white hover:bg-[${colors.secondary}]`,
    secondary: `bg-[${colors.secondary}] text-white hover:bg-[${colors.primary}]`,
    outline: `border-2 border-[${colors.primary}] text-[${colors.primary}] hover:bg-[${colors.primary}] hover:text-white`,
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  // Use Tailwind classes directly for better compatibility
  const tailwindVariants = {
    primary: 'bg-blue-900 text-white hover:bg-blue-800',
    secondary: 'bg-blue-600 text-white hover:bg-blue-700',
    outline: 'border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white',
  };

  const tailwindSizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${tailwindVariants[variant]} ${tailwindSizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
