import type { PortfolioContent } from './types';

/** Professional facts: supplied résumé p1. Project statuses: owner's current brief. */
export const portfolio = {
  identity: {
    brand: 'S4HiL',
    name: 'Sahil Mukesh Shah',
    location: 'Pune, India',
    email: 'shahsahil669@gmail.com',
    github: 'https://github.com/S4HiL-Coder',
    linkedin: 'https://www.linkedin.com/in/sahilshah212006',
    summary:
      'BCA undergraduate specializing in Cloud Virtualization. Developing independent projects in business automation, shared finance and AI assistance, with hands-on Shopify development experience.',
    seeking: [
      'AI & Automation Developer',
      'Full-Stack Developer',
      'Software Developer',
      'Internships',
      'Full-time roles',
    ],
  },
  resume: {
    url: `${import.meta.env.BASE_URL}resume/Sahil_Mukesh_Shah_Resume.pdf`,
    filename: 'Sahil_Mukesh_Shah_Resume.pdf',
  },
  navigation: [
    { label: 'Index', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ],
  projects: [
    {
      id: 'gym-automation',
      name: 'Gym Automation System',
      category: 'Business automation',
      status: 'demo-ready',
      statusLabel: 'Demo ready · owner reported',
      description:
        'An independent project focused on digitizing gym administration and automating repetitive tasks.',
      technologies: { demonstrated: [], planned: [] },
      media: {},
      links: {},
      source: 'Owner brief (status); supplied résumé p1 (project focus).',
    },
    {
      id: 'spendsync',
      name: 'SpendSync',
      category: 'Personal & shared expense management',
      status: 'in-development',
      statusLabel: 'In development',
      description:
        'Intelligent personal and shared expense management. Expense tracking, shared budgets, secure sign-in and cross-device synchronization are planned features.',
      technologies: {
        demonstrated: [],
        planned: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
      },
      media: {},
      links: {},
      source: 'Owner brief; supplied résumé p1. Stack is planned, not implementation evidence.',
    },
    {
      id: 'aris-ai',
      name: 'ARIS AI',
      category: 'Personalized cross-device AI assistant',
      status: 'coming-soon',
      statusLabel: 'Coming soon',
      description:
        'A personalized AI assistant with planned Mac and PC synchronization and desktop automation.',
      technologies: { demonstrated: [], planned: [] },
      media: {},
      links: {},
      source: 'Owner brief (status and direction); supplied résumé p1.',
    },
    {
      id: 'set-drip',
      name: 'SET DRIP',
      category: 'E-Commerce & Shopify Development',
      status: 'storefront-developed',
      statusLabel: 'Storefront developed',
      description:
        'Shopify-powered gym wear and streetwear storefront with customized branding, product presentation and customer notifications.',
      technologies: {
        demonstrated: ['Shopify', 'Shopify Liquid', 'HTML5', 'CSS3', 'Shopify Admin'],
        planned: [],
      },
      media: {
        cover: 'assets/projects/set-drip/cover.webp',
        logo: 'assets/projects/set-drip/logo.webp',
        screenshots: [{ src: 'assets/projects/set-drip/mobile.webp', alt: 'SET DRIP mobile storefront mockup' }],
      },
      links: { live: 'https://setdrip.shop/' },
      source: 'Owner project brief and supplied storefront mockups.',
    },
  ],
  skills: [
    {
      label: 'Web development',
      level: 'demonstrated',
      items: ['HTML5', 'CSS3', 'JavaScript', 'Responsive web design'],
    },
    {
      label: 'E-commerce development',
      level: 'demonstrated',
      items: [
        'Shopify',
        'Shopify Liquid',
        'Shopify Admin',
        'SEO',
        'Website performance optimization',
      ],
    },
    {
      label: 'Academic foundations',
      level: 'academic',
      items: ['C', 'C++', 'Object-oriented programming', 'Database management systems'],
    },
    {
      label: 'Cloud & DevOps exposure',
      level: 'exposure',
      items: ['AWS', 'Docker', 'Kubernetes', 'Helm', 'GitHub Actions'],
    },
    {
      label: 'Development tools',
      level: 'demonstrated',
      items: ['Git', 'GitHub', 'Visual Studio Code'],
    },
    {
      label: 'Ongoing learning',
      level: 'learning',
      items: [
        'Python',
        'React',
        'TypeScript',
        'Supabase',
        'PostgreSQL',
        'Artificial intelligence',
        'AI agents',
        'Workflow automation',
        'API integration',
      ],
    },
  ],
  experience: [
    {
      organization: 'Drip District',
      role: 'Shopify Web Development Intern',
      start: '2026-05-18',
      end: '2026-08-18',
      highlights: [
        'Customized a Shopify storefront using Liquid, HTML5, CSS3 and JavaScript.',
        'Configured the storefront with Shopify Admin and supported functionality, responsiveness and usability improvements.',
        'Contributed to storefront performance optimization and SEO.',
      ],
    },
  ],
  education: [
    {
      institution: 'D Y Patil International University, Akurdi, Pune',
      qualification: 'Bachelor of Computer Applications (BCA)',
      specialization: 'Cloud Virtualization',
      period: 'Aug 2024 – May 2027',
      expected: true,
    },
    {
      institution: 'Pemraj Sarda College',
      qualification: 'Higher Secondary Certificate (HSC), Science (PCM), Maharashtra State Board',
      period: '2022–2024',
      result: '55.70%',
    },
    {
      institution: 'Renuka English Medium School',
      qualification: 'Secondary School Certificate (SSC), Maharashtra State Board',
      period: '2012–2022',
      result: '87.60%',
    },
  ],
  certifications: [
    {
      title: 'Introduction to Security Principles in Cloud Computing',
      provider: 'Google Cloud / Coursera',
      awarded: '2026-11-20',
      credentialId: 'R6D1TL577PKD',
      credentialUrl: 'https://coursera.org/verify/R6D1TL577PKD',
    },
    {
      title:
        'Beyond the Sustainable Development Goals (SDGs): Addressing Sustainability and Development',
      provider: 'University of Michigan / Coursera',
      awarded: '2026-02-07',
      credentialId: 'LSPYVWTZ5PL8',
      credentialUrl: 'https://coursera.org/verify/LSPYVWTZ5PL8',
    },
  ],
  languages: ['English', 'Hindi', 'Marathi'],
} as const satisfies PortfolioContent;
