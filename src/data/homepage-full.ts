import { ServiceCard, ResearchArea, Statistic, Project, Publication, NewsArticle, TeamMember, Partner, ContactInfo } from '@/types';

/**
 * Statistics Data
 */
export const statistics: Statistic[] = [
  { value: 50, label: 'Happy Clients', suffix: '+' },
  { value: 200, label: 'Research Project Proposals', suffix: '+' },
  { value: 190, label: 'Capacity Building Seminars', suffix: '+' },
];

/**
 * Services Data
 */
export const services: ServiceCard[] = [
  {
    id: 'research',
    icon: 'BookOpen',
    title: 'Research & Development',
    description: 'Comprehensive research services delivering evidence-based insights and innovative solutions.',
  },
  {
    id: 'capacity',
    icon: 'Users',
    title: 'Capacity Building',
    description: 'Strategic capacity building programs enhancing organizational capabilities and expertise.',
  },
  {
    id: 'consultancy',
    icon: 'Briefcase',
    title: 'Consultancy Services',
    description: 'Expert consulting services for strategic planning and organizational development.',
  },
  {
    id: 'methods',
    icon: 'Zap',
    title: 'Research Methods',
    description: 'Advanced research methodologies ensuring rigorous and reliable outcomes.',
  },
  {
    id: 'ethics',
    icon: 'Shield',
    title: 'Ethical Leadership',
    description: 'Promoting ethical standards and responsible leadership in research.',
  },
  {
    id: 'partnerships',
    icon: 'Handshake',
    title: 'Institutional Partnerships',
    description: 'Building strategic partnerships fostering innovation and collaborative growth.',
  },
];

/**
 * Research Areas
 */
export const researchAreas: ResearchArea[] = [
  {
    id: 'education',
    title: 'Education',
    description: 'Advancing educational research and capacity development',
    icon: 'BookMarked',
  },
  {
    id: 'health',
    title: 'Health',
    description: 'Improving healthcare systems and health outcomes',
    icon: 'Heart',
  },
  {
    id: 'agriculture',
    title: 'Agriculture',
    description: 'Sustainable agricultural development and innovation',
    icon: 'Leaf',
  },
  {
    id: 'technology',
    title: 'Technology',
    description: 'Digital transformation and tech innovation',
    icon: 'Cpu',
  },
  {
    id: 'gender',
    title: 'Gender',
    description: 'Gender equality and women empowerment',
    icon: 'Users',
  },
  {
    id: 'governance',
    title: 'Governance',
    description: 'Institutional governance and policy research',
    icon: 'Building2',
  },
  {
    id: 'youth',
    title: 'Youth Development',
    description: 'Youth empowerment and skills development',
    icon: 'Zap',
  },
  {
    id: 'economic',
    title: 'Economic Development',
    description: 'Economic growth and development research',
    icon: 'TrendingUp',
  },
  {
    id: 'environment',
    title: 'Environment',
    description: 'Environmental sustainability research',
    icon: 'Globe',
  },
  {
    id: 'innovation',
    title: 'Innovation',
    description: 'Innovation ecosystems and technology transfer',
    icon: 'Lightbulb',
  },
];

/**
 * Project Data
 */
export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'Liberia Education Insights',
    summary: 'A multi-year study on education equity and capacity building for rural schools.',
    category: 'Education',
    image: '/images/placeholder.svg',
    link: '#',
  },
  {
    id: 'project-2',
    title: 'Health Systems Strengthening',
    summary: 'Evidence-based recommendations for improving healthcare delivery in Liberia.',
    category: 'Health',
    image: '/images/placeholder.svg',
    link: '#',
  },
  {
    id: 'project-3',
    title: 'Agriculture Value Chains',
    summary: 'Research on sustainable agriculture models supporting local farmers.',
    category: 'Agriculture',
    image: '/images/placeholder.svg',
    link: '#',
  },
];

/**
 * Publications Data
 */
export const publications: Publication[] = [
  {
    id: 'pub-1',
    title: 'Liberia Development Review',
    category: 'Research Journal',
    date: 'June 2026',
    cover: '/images/placeholder.svg',
    downloadUrl: '#',
  },
  {
    id: 'pub-2',
    title: 'Policy Brief: Governance',
    category: 'Policy Brief',
    date: 'April 2026',
    cover: '/images/placeholder.svg',
    downloadUrl: '#',
  },
];

/**
 * News Articles
 */
export const newsArticles: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'LRDN Launches New Research Hub',
    excerpt: 'A new research hub aims to strengthen evidence-based policy across Liberia.',
    date: 'June 12, 2026',
    category: 'Announcement',
    image: '/images/placeholder.svg',
    featured: true,
  },
  {
    id: 'news-2',
    title: 'Capacity Building Workshop Held in Monrovia',
    excerpt: 'Leaders from public and private sectors attended the workshop to enhance research skills.',
    date: 'May 22, 2026',
    category: 'Event',
    image: '/images/placeholder.svg',
  },
  {
    id: 'news-3',
    title: 'New Publication on Environmental Policy',
    excerpt: 'The latest report examines sustainable practices and governance frameworks.',
    date: 'May 5, 2026',
    category: 'Publication',
    image: '/images/placeholder.svg',
  },
  {
    id: 'news-4',
    title: 'Partnership with Regional NGOs',
    excerpt: 'LRDN expands collaboration with NGOs to scale impact across communities.',
    date: 'April 18, 2026',
    category: 'Partnership',
    image: '/images/placeholder.svg',
  },
];

/**
 * Team Members
 */
export const teamMembers: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Dr. Mary Johnson',
    position: 'Executive Director',
    bio: 'Leading LRDN with a focus on research excellence, innovation and sustainable development.',
    image: '/images/placeholder.svg',
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'mary.johnson@lrdn.org',
    },
  },
  {
    id: 'team-2',
    name: 'Samuel Doe',
    position: 'Deputy Director',
    bio: 'Supporting strategic research partnerships and institutional capacity building.',
    image: '/images/placeholder.svg',
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'samuel.doe@lrdn.org',
    },
  },
  {
    id: 'team-3',
    name: 'Amina S. Kamara',
    position: 'Research Director',
    bio: 'Overseeing research programs and evidence synthesis across multiple sectors.',
    image: '/images/placeholder.svg',
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'amina.kamara@lrdn.org',
    },
  },
];

/**
 * Partners
 */
export const partners: Partner[] = [
  { id: 'partner-1', name: 'Partner 1', logo: '/images/placeholder.svg' },
  { id: 'partner-2', name: 'Partner 2', logo: '/images/placeholder.svg' },
  { id: 'partner-3', name: 'Partner 3', logo: '/images/placeholder.svg' },
  { id: 'partner-4', name: 'Partner 4', logo: '/images/placeholder.svg' },
  { id: 'partner-5', name: 'Partner 5', logo: '/images/placeholder.svg' },
];

/**
 * Contact Info
 */
export const contactInfo: ContactInfo = {
  address: 'Monrovia, Liberia',
  phone: '+231 777 123456',
  email: 'info@lrdn.org',
};

/**
 * Mission, Vision, Values
 */
export const institutionInfo = {
  mission:
    'To advance research, development and innovation in Liberia through evidence-based solutions and capacity building.',
  vision: 'To be a leading research institution contributing to sustainable development in Africa.',
  values: [
    { title: 'Excellence', description: 'Commitment to highest research standards' },
    { title: 'Integrity', description: 'Ethical practice in all endeavors' },
    { title: 'Innovation', description: 'Creative solutions to development challenges' },
    { title: 'Impact', description: 'Measurable contributions to societal progress' },
  ],
};
