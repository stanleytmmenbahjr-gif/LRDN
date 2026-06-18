/**
 * Design System - Colors
 * Based on LRDN 2.0 Frontend Master Plan
 */

export const colors = {
  primary: '#003366',
  secondary: '#0056B3',
  accent: '#0EA5E9',
  background: '#FFFFFF',
  dark: '#111827',
  muted: '#6B7280',
  border: '#E5E7EB',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  light: '#F9FAFB',
} as const;

export const gradients = {
  primary: 'linear-gradient(135deg, #003366 0%, #0056B3 100%)',
  accent: 'linear-gradient(135deg, #0EA5E9 0%, #06B6D4 100%)',
  overlay: 'linear-gradient(180deg, rgba(0, 51, 102, 0.7) 0%, rgba(0, 0, 0, 0.5) 100%)',
} as const;
