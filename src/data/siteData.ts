export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ValueItem {
  title: string;
  description: string;
  icon: 'sparkles' | 'target' | 'trending';
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'layout' | 'refresh' | 'smartphone' | 'cpu' | 'workflow';
  badge?: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  fullSummary: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  features: string[];
  projectTypeValue: string;
  isDemo: boolean;
  demoLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface BenefitItem {
  title: string;
  description: string;
  icon: 'palette' | 'monitor' | 'gauge' | 'message';
}

/**
 * Editable Studio Configuration
 * Replace the placeholder contact values below before deploying to production.
 */
export const STUDIO_CONTACT = {
  brandName: 'NEXBYTE STUDIO',
  tagline: 'BUILD BEYOND THE ORDINARY.',
  email: 'nexbytestudioz@gmail.com',
  whatsappNumber: '919951830093',
  whatsappDisplay: '+91 99518 30093',
  linkedinUrl: 'https://www.linkedin.com/in/nexbyte-studio-b46757458/',
  // PLACEHOLDER: Replace with your location or remote indicator
  location: 'Remote-First Digital Studio',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Process', href: '#process', id: 'process' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const VALUES: ValueItem[] = [
  {
    title: 'Innovation',
    description: 'Creative thinking combined with modern technology.',
    icon: 'sparkles',
  },
  {
    title: 'Precision',
    description: 'Attention to detail, performance and user experience.',
    icon: 'target',
  },
  {
    title: 'Growth',
    description: 'Digital solutions designed to support business growth.',
    icon: 'trending',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    title: 'Website Development',
    description: 'Modern, responsive websites designed for businesses and startups.',
    icon: 'code',
    highlights: ['Clean component architecture', 'SEO-ready semantic markup', 'Fast static deployment'],
  },
  {
    id: 'landing-pages',
    title: 'Landing Page Development',
    description: 'High-converting landing pages designed to communicate value and generate enquiries.',
    icon: 'layout',
    highlights: ['Focused messaging hierarchy', 'Clear enquiry CTAs', 'Mobile-first layouts'],
  },
  {
    id: 'redesign',
    title: 'Website Redesign',
    description: 'Transform outdated websites into modern digital experiences.',
    icon: 'refresh',
    highlights: ['Visual system refresh', 'Improved readability & flow', 'Performance optimization'],
  },
  {
    id: 'responsive-design',
    title: 'Responsive Web Design',
    description: 'Seamless experiences across mobile, tablet and desktop.',
    icon: 'smartphone',
    highlights: ['Fluid grid systems', 'Touch-friendly navigation', 'Tested across breakpoints'],
  },
  {
    id: 'ai-solutions',
    title: 'AI-Powered Solutions',
    description: 'Explore AI integrations and intelligent digital experiences.',
    icon: 'cpu',
    badge: 'Available on Request',
    highlights: ['Scoped to your use case', 'API & assistant integration', 'Custom feasibility review'],
  },
  {
    id: 'automation',
    title: 'Business Automation',
    description: 'Streamline repetitive business workflows using technology.',
    icon: 'workflow',
    badge: 'Available on Request',
    highlights: ['Enquiry routing workflows', 'Tool & webhook connections', 'Tailored discovery call'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'restaurant-website',
    title: 'Restaurant Website',
    category: 'Hospitality Concept',
    description:
      'A modern restaurant website showcasing menus, business information and customer enquiries.',
    fullSummary:
      'A demonstration hospitality concept crafted to highlight seasonal tasting menus, dining ambience, opening hours, and a streamlined table enquiry experience for independent restaurants.',
    image: `${import.meta.env.BASE_URL}images/restaurant-demo.jpg`,
    imageAlt:
      'Demonstration concept mockup of a dark-themed fine dining restaurant website featuring a seasonal menu and table enquiry button.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
    features: [
      'Editorial hero presentation with clear booking CTA',
      'Clean evening menu layout designed for quick scanning',
      'Location, opening hours, and direct enquiry section',
      'Optimized mobile layout for guests browsing on the go',
    ],
    projectTypeValue: 'Website Development',
    isDemo: true,
    demoLabel: 'Demo Concept',
  },
  {
    id: 'fitness-gym-website',
    title: 'Fitness & Gym Website',
    category: 'Health & Fitness Concept',
    description:
      'A modern fitness website showcasing membership plans, training programs and gym services.',
    fullSummary:
      'A demonstration fitness studio website built to present strength and conditioning programs, transparent membership tiers, and frictionless trial enquiry flows across desktop and mobile.',
    image: `${import.meta.env.BASE_URL}images/fitness-demo.jpg?v=inr`,
    imageAlt:
      'Demonstration concept mockup of a modern fitness and gym website with dark athletic photography and membership tier cards.',
    technologies: ['React', 'Vite', 'TypeScript', 'Tailwind CSS'],
    features: [
      'High-impact athletic hero with clear trial CTA',
      'Side-by-side membership plan comparison cards',
      'Structured sections for programs and coaching services',
      'High-contrast dark interface with accessible typography',
    ],
    projectTypeValue: 'Landing Page Development',
    isDemo: true,
    demoLabel: 'Demo Concept',
  },
  {
    id: 'business-website',
    title: 'Business Website',
    category: 'Corporate & Advisory Concept',
    description:
      'A professional business website designed to communicate services and generate customer enquiries.',
    fullSummary:
      'A demonstration corporate consulting website designed around clarity, trust, and structured service communication — helping B2B firms present capabilities cleanly and capture qualified enquiries.',
    image: `${import.meta.env.BASE_URL}images/business-demo.jpg`,
    imageAlt:
      'Demonstration concept mockup of a corporate business and advisory website with modern glass architecture and service cards.',
    technologies: ['React', 'TypeScript', 'HTML5', 'CSS3'],
    features: [
      'Structured value proposition and executive visual hierarchy',
      'Dedicated service overview cards for scannability',
      'Clean brand positioning without visual clutter',
      'Built to guide visitors toward a clear contact enquiry',
    ],
    projectTypeValue: 'Website Development',
    isDemo: true,
    demoLabel: 'Demo Concept',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    description: "Understand the client's business, objectives and requirements.",
  },
  {
    number: '02',
    title: 'DESIGN',
    description: 'Create a visual direction and user-friendly experience.',
  },
  {
    number: '03',
    title: 'DEVELOP',
    description: 'Build a responsive, optimized and functional website.',
  },
  {
    number: '04',
    title: 'DELIVER',
    description: 'Test, deploy and hand over the completed project.',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    title: 'Modern Design',
    description:
      'Clean, contemporary visual systems tailored to your brand instead of cookie-cutter templates.',
    icon: 'palette',
  },
  {
    title: 'Responsive Development',
    description:
      'Thoughtfully engineered layouts that adapt smoothly across desktop, tablet, and mobile screens.',
    icon: 'monitor',
  },
  {
    title: 'Performance Focus',
    description:
      'Lightweight assets, clean semantic code, and smooth interactions that respect user devices.',
    icon: 'gauge',
  },
  {
    title: 'Clear Communication',
    description:
      'Straightforward scoping, regular progress updates, and transparent delivery expectations.',
    icon: 'message',
  },
];

export const PROJECT_TYPES = [
  'Website Development',
  'Landing Page Development',
  'Website Redesign',
  'Responsive Web Design',
  'AI-Powered Solutions (On Request)',
  'Business Automation (On Request)',
  'Other / Not Sure Yet',
];

export const BUDGET_RANGES = [
  'Under ₹15,000',
  '₹15,000 – ₹35,000',
  '₹35,000 – ₹75,000',
  '₹75,000+',
  'To be discussed',
];
