import {
  ServiceCard,
  ResearchArea,
  Statistic,
  Project,
  Publication,
  NewsArticle,
  TeamMember,
  Partner,
  ContactInfo,
} from '@/types';

/**
 * Shared Image Assets
 */
export const heroSlides = [
  {
    src: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/img5.jpg',
    alt: 'Research team meeting with Liberian stakeholders',
    eyebrow: 'LRDN',
    headline: 'Liberia Research & Development Network',
    description:
      'Our vision is to be a leading research and development institution dedicated to advancing, applying and facilitating high standards of social and natural science research practice for a wide variety of audiences within Liberia and abroad and promote development oriented activities.',
    primaryLabel: 'Our Services',
    primaryHref: 'https://lrdnliberia.com/services/',
    secondaryLabel: 'About LRDN',
    secondaryHref: 'https://lrdnliberia.com/about/',
  },
  {
    src: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/img33.jpg',
    alt: 'Community researchers capturing field data',
    eyebrow: 'We are development focused',
    headline: 'Capacity Building & Consultancy',
    description:
      'We accomplish this by sharing a diverse, trained and intellectually engaged research team, with efficient systems and processes guided by ethical leadership.',
    primaryLabel: 'What We Do',
    primaryHref: '/services',
    secondaryLabel: 'Reach Out To Us',
    secondaryHref: '/contact',
  },
  {
    src: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/portfolio/project-image-p1.jpg',
    alt: 'Data analysts reviewing survey results',
    eyebrow: 'We apply modern research methods',
    headline: 'Quality Research & Analysis',
    description:
      'Using innovative data collection, analysis, and consultancy to deliver actionable insights for national development.',
    primaryLabel: 'What We Do',
    primaryHref: '/services',
    secondaryLabel: 'Reach Out To Us',
    secondaryHref: '/contact',
  },
  {
    src: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/portfolio/project-image-p2.jpg',
    alt: 'Liberian researchers engaged in training',
    eyebrow: 'We build skills and systems',
    headline: 'Ethical Leadership & Capacity',
    description:
      'Sharing trained research analysts and officers with strong systems and ethical leadership for sustainable institutional growth.',
    primaryLabel: 'What We Do',
    primaryHref: '/services',
    secondaryLabel: 'Reach Out To Us',
    secondaryHref: '/contact',
  },
];
export const aboutImage = 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/img33.jpg';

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
    id: 'methods',
    icon: 'BookOpen',
    title: 'Quality Research Methods',
    description:
      'We conduct quality research through innovative data collection and analysis, build capacities and provide consultancy services.',
  },
  {
    id: 'ethics',
    icon: 'Shield',
    title: 'Ethical Leadership',
    description:
      'We share a diverse, trained and intellectually engaged research analysts and officers; efficient and effective system and process restrained by ethical leadership.',
  },
  {
    id: 'engaging',
    icon: 'Users',
    title: 'Engaging Schools',
    description:
      'We are also engaged in establishing and developing research relationships within Universities and Community Colleges across Liberia and with external public policy makers and researchers.',
  },
  {
    id: 'consultancy',
    icon: 'Briefcase',
    title: 'Consultancy Services',
    description:
      'We are also engaged in establishing and developing research relationships within Universities and Community Colleges across Liberia and with external public policy makers and researchers.',
  },
  {
    id: 'capacity',
    icon: 'Users',
    title: 'Capacity Building',
    description:
      'We accomplish this by sharing a diverse, trained and intellectually engaged research analysts and officers; efficient and effective system and process restrained by ethical leadership.',
  },
  {
    id: 'research',
    icon: 'BookOpen',
    title: 'Research & Development',
    description:
      'Our vision is to be a leading research and development institution dedicated to advancing, applying and facilitating high standards of social and natural science research practice for a wide variety of audiences within Liberia and abroad.',
  },
];

/**
 * Research Areas
 */
export const researchAreas: ResearchArea[] = [
  {
    id: 'methods',
    title: 'Quality Research Methods',
    description:
      'We conduct quality research through innovative data collection and analysis, build capacities and provide consultancy services.',
    icon: 'BookMarked',
  },
  {
    id: 'ethics',
    title: 'Ethical Leadership',
    description:
      'We share a diverse, trained and intellectually engaged research analysts and officers; efficient and effective system and process restrained by ethical leadership.',
    icon: 'Shield',
  },
  {
    id: 'schools',
    title: 'Engaging Schools',
    description:
      'We are also engaged in establishing and developing research relationships within Universities and Community Colleges across Liberia and with external public policy makers and researchers.',
    icon: 'Users',
  },
  {
    id: 'consultancy',
    title: 'Consultancy Services',
    description:
      'We are also engaged in establishing and developing research relationships within Universities and Community Colleges across Liberia and with external public policy makers and researchers.',
    icon: 'Briefcase',
  },
  {
    id: 'capacity',
    title: 'Capacity Building',
    description:
      'We accomplish this by sharing a diverse, trained and intellectually engaged research analysts and officers; efficient and effective system and process restrained by ethical leadership.',
    icon: 'Users',
  },
  {
    id: 'research',
    title: 'Research & Development',
    description:
      'Our vision is to be a leading research and development institution dedicated to advancing, applying and facilitating high standards of social and natural science research practice.',
    icon: 'Lightbulb',
  },
];

/**
 * Project Data
 */
export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'Nationwide TVET Gap Analysis Study',
    summary:
      'LRDN deployed enumerators in eight counties to begin data collection for a nationwide TVET gap analysis and compliance monitoring study sponsored by AITB through the Government of Liberia.',
    category: 'Research',
    image: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/portfolio/project-image-p1.jpg',
    link: '/research#featured-research',
  },
  {
    id: 'project-2',
    title: 'Education and Employment Alignment',
    summary:
      'A study to evaluate the relevance of training programs and ensure that skills development aligns with Liberia’s labor market demands.',
    category: 'Education',
    image: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/portfolio/project-image-p2.jpg',
    link: '/research#featured-research',
  },
  {
    id: 'project-3',
    title: 'Agricultural and Industrial Training Support',
    summary:
      'Research and policy recommendations designed to strengthen TVET sustainability, institutional capacity, and community outreach.',
    category: 'Agriculture',
    image: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/portfolio/project-image-p3.jpg',
    link: '/research#featured-research',
  },
];

/**
 * Research Initiatives Data
 */
export const researchInitiatives = [
  {
    id: 'research-1',
    title: 'LRDN Deploys Enumerators to Begin Data Collection for Nationwide TVET Gap Analysis Study',
    subtitle: 'Initiative is being sponsored by AITB through GOL',
    category: 'Research Initiative',
    date: 'July 10, 2025',
    location: 'Monrovia, Liberia',
    image: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/portfolio/project-image-p1.jpg',
    excerpt:
      'As part of efforts to align skills training with labor market demands under the Government of Liberia\'s ARREST Agenda for Inclusive Development, LRDN in partnership with AITB has deployed enumerators in eight counties to begin data collection for a Nationwide TVET Gap Analysis and Compliance Monitoring Study.',
    content: `As part of efforts to align skills training with labor market demands under the Government of Liberia's ARREST Agenda for Inclusive Development, the Liberia Research and Development Networks (LRDN), in partnership with the Agricultural and Industrial Training Bureau (AITB), has deployed enumerators in eight counties to begin data collection for a Nationwide Technical and Vocational Education and Training (TVET) Gap Analysis and Compliance Monitoring Study.

This initiative is fully funded by the Government of Liberia through the AITB.

This study seeks to conduct a comprehensive assessment of Technical and Vocational Education and Training (TVET) institutions across Liberia, with the aim of evaluating the extent to which TVET programs align with national standards and the evolving demands of the labor market. The primary objectives include: identifying existing skills gaps within the workforce; assessing the adequacy and relevance of training facilities, instructional materials, and equipment; evaluating the effectiveness of current training programs; analyzing institutional compliance with national regulatory frameworks; and examining trends in enrollment and graduate employment. The study will also engage industry stakeholders to ascertain their skill needs and expectations.

Based on the findings, the study will provide evidence-based policy recommendations to enhance the quality, relevance, and responsiveness of the TVET sector in Liberia.

TVET plays a pivotal role in achieving sustainable development, contributing to SDGs 4, 5, and 8 by promoting equitable education, gender equality in training access, and youth employment. However, Liberia's TVET sector continues to face challenges such as outdated curricula, limited infrastructure, inadequacy in training delivery, and lack of data-driven interventions.

This research seeks to provide actionable insights to inform stakeholders in enhancing the quality, accessibility, and relevance of TVET, which will ensure no one is left behind in Liberia's development journey.

LRDN is a non-profit, non-governmental research and development institution dedicated to promoting data-driven solutions across sectors. We specialize in the design and execution of large-scale research projects, field surveys, and monitoring and evaluation assignments, with a demonstrated commitment to institutional capacity building and regulatory strengthening.`,
    images: [
      'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/portfolio/project-image-p1.jpg',
      'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/portfolio/project-image-p2.jpg',
      'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/portfolio/project-image-p3.jpg',
    ],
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
    cover: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/img33.jpg',
    downloadUrl: '#',
  },
  {
    id: 'pub-2',
    title: 'Policy Brief: Governance',
    category: 'Policy Brief',
    date: 'April 2026',
    cover: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/portfolio/project-image-p1.jpg',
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
    image: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/latest-news-1.jpg',
    featured: true,
  },
  {
    id: 'news-2',
    title: 'Capacity Building Workshop Held in Monrovia',
    excerpt: 'Leaders from public and private sectors attended the workshop to enhance research skills.',
    date: 'May 22, 2026',
    category: 'Event',
    image: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/latest-news-2.jpg',
  },
  {
    id: 'news-3',
    title: 'New Publication on Environmental Policy',
    excerpt: 'The latest report examines sustainable practices and governance frameworks.',
    date: 'May 5, 2026',
    category: 'Publication',
    image: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/latest-news-3.jpg',
  },
  {
    id: 'news-4',
    title: 'Partnership with Regional NGOs',
    excerpt: 'LRDN expands collaboration with NGOs to scale impact across communities.',
    date: 'April 18, 2026',
    category: 'Partnership',
    image: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/latest-news-4.jpg',
  },
];

/**
 * Team Members
 */
export const teamMembers: TeamMember[] = [
  {
    id: 'team-1',
    name: 'John S.M. Yormie Jr.',
    position: 'Executive Director',
    bio: 'Executive Director. M.A. (Diplomacy, Law and Business), 2015.',
    image: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/team/team1.jpg',
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'info@lrdnliberia.com',
    },
  },
  {
    id: 'team-2',
    name: 'Terry J. Socro',
    position: 'Deputy Director for Finance and Administration',
    bio: 'Deputy Director for Finance and Administration. BSc, 2012; MD, 2019.',
    image: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/team/team2.jpg',
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'info@lrdnliberia.com',
    },
  },
  {
    id: 'team-3',
    name: 'P. Samuel Goweh',
    position: 'Deputy Director for Communication and Publication',
    bio: 'Deputy Director for Communication and Publication. MA-DLB, BSc.',
    image: 'https://lrdnliberia.com/wp-content/themes/lrdn-theme/assets/img/team/team3.jpg',
    social: {
      linkedin: '#',
      twitter: '#',
      email: 'info@lrdnliberia.com',
    },
  },
];

/**
 * Partners
 */
export const partners: Partner[] = [
  {
    id: 'partner-1',
    name: 'ACE 20 Years',
    logo: '/images/partners/ace.svg',
  },
  {
    id: 'partner-2',
    name: 'Youth for Change',
    logo: '/images/partners/yoc.svg',
  },
];

/**
 * Contact Info
 */
export const contactInfo: ContactInfo = {
  address: 'Police Academy Community, Zone 3, Block D, Old Sanitation Yard, Winger Compound, Monrovia, Liberia',
  phone: '+231(0)881-117-999 / +231(0)770-958-631',
  email: 'info@lrdnliberia.com',
};

/**
 * Mission, Vision, Values
 */
export const institutionInfo = {
  mission:
    'Our vision is to be a leading research and development institution dedicated to advancing, applying and facilitating high standards of social and natural science research practice for a wide variety of audiences within Liberia and abroad and promote development oriented activities.',
  vision:
    'To be a leading research and development institution dedicated to advancing, applying and facilitating high standards of social and natural science research practice for a wide variety of audiences within Liberia and abroad.',
  values: [
    {
      title: 'Research & Development',
      description:
        'Advancing, applying and facilitating high standards of social and natural science research practice.',
    },
    {
      title: 'Capacity Building',
      description:
        'Sharing diverse, trained and intellectually engaged research analysts and officers with effective systems and ethical leadership.',
    },
    {
      title: 'Consultancy Services',
      description:
        'Establishing research relationships within universities, community colleges, and public policy makers across Liberia.',
    },
    {
      title: 'Ethical Leadership',
      description:
        'Operating with efficient and effective systems and processes restrained by ethical leadership.',
    },
  ],
};
