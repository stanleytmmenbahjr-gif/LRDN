/**
 * Global TypeScript Types
 */

export interface ServiceCard {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface ResearchArea {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  category: string;
  image: string;
  link?: string;
}

export interface Publication {
  id: string;
  title: string;
  category: string;
  date: string;
  cover: string;
  downloadUrl?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  featured?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  bio: string;
  image: string;
  social?: {
    twitter?: string;
    linkedin?: string;
    email?: string;
  };
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  website?: string;
}

export interface Statistic {
  value: number;
  label: string;
  suffix?: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
}
