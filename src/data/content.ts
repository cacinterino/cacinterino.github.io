// Single source of truth for CV-backed content — no fabricated clients/numbers.
export const SITE = {
  name: 'Carl Interino',
  fullName: 'Carl Andre Interino',
  role: 'Full Stack Developer',
  tagline:
    'I build real-time systems, booking platforms, and the APIs behind them — based in Quezon City, Philippines.',
  location: 'Quezon City, Philippines',
  email: 'interino.cac@gmail.com',
  phone: '+63 956 875 9640',
  linkedin: 'https://www.linkedin.com/in/carl-andre-interino-b1428b2aa',
  linkedinHandle: 'carl-andre-interino-b1428b2aa',
  github: 'https://github.com/cacinterino',
  githubUsername: 'cacinterino',
  resumeHref: '/assets/carl-interino-cv.pdf',
};

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  stack: string[];
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: 'Software Developer',
    company: 'Dotty Solutions Inc.',
    period: 'Nov 2025 — Present',
    location: 'Quezon City, Philippines',
    bullets: [
      'Led development of a real-time Resource Management System (Next.js, TypeScript, Firebase) syncing staff status instantly across internal teams via JWT-authenticated REST APIs.',
      'Built n8n workflows posting real-time staff status to Slack, plus an in-Slack AI chatbot for staff questions.',
      'Led development of Inventory Management Web Apps (Laravel, Tailwind CSS, Alpine.js) replacing paper-based entry for 50 daily staff, wired to a WordPress store via webhooks.',
      'Containerized services with Docker and configured Nginx reverse proxies for repeatable deployments.',
    ],
    stack: ['Next.js', 'TypeScript', 'Firebase', 'Laravel', 'Alpine.js', 'Docker', 'Nginx', 'n8n'],
  },
  {
    role: 'Software Developer Intern',
    company: 'Dotty Solutions Inc.',
    period: 'Oct 2025 — Nov 2025',
    location: 'Quezon City, Philippines',
    bullets: [
      'Maintained responsive React interfaces and built Express.js / Node.js backend routes for a Project Management System.',
      'Set up CI/CD workflows with GitHub Actions and tested APIs with Postman.',
    ],
    stack: ['React', 'Express.js', 'Node.js', 'GitHub Actions', 'Postman'],
  },
];

export const EDUCATION = {
  degree: 'BS Computer Science, Magna Cum Laude',
  school: 'AMA University',
  period: '2022 — 2026',
  location: 'Quezon City, Philippines',
  notes: ['Quezon City Government Scholar (2022 — 2026)', 'Auditor, AMA Student Council (2023 — 2024)'],
};

export interface ProjectCard {
  slug: string;
  title: string;
  blurb: string;
  year: string;
  tags: string[];
  featured: boolean;
  href: string;
}

export const PROJECTS: ProjectCard[] = [
  {
    slug: 'booked',
    title: 'Booked.',
    blurb:
      'An online appointment booking platform for Philippine service businesses — conflict-free scheduling, real-time availability, guest + authenticated booking.',
    year: '2025',
    tags: ['React', 'TypeScript', 'ASP.NET Core', 'PostgreSQL', 'Docker'],
    featured: true,
    href: '/projects#booked',
  },
  {
    slug: 'resource-management',
    title: 'Resource Management System',
    blurb:
      'Real-time staff status sync across internal teams, with Slack workflows and an in-Slack AI chatbot.',
    year: '2025',
    tags: ['Next.js', 'TypeScript', 'Firebase', 'JWT'],
    featured: false,
    href: '/projects#resource-management',
  },
  {
    slug: 'inventory',
    title: 'Inventory Management Web App',
    blurb:
      'Replaced paper-based entry for 50 daily staff users, wired to a WordPress store via webhooks.',
    year: '2025',
    tags: ['Laravel', 'Tailwind', 'Alpine.js', 'Docker'],
    featured: false,
    href: '/projects#inventory',
  },
  {
    slug: 'project-management',
    title: 'Project Management System',
    blurb:
      'Express.js / Node.js backend routes with CI/CD via GitHub Actions and API testing in Postman.',
    year: '2025',
    tags: ['Express.js', 'Node.js', 'GitHub Actions', 'Postman'],
    featured: false,
    href: '/projects#project-management',
  },
];

export const SKILLS = [
  {
    category: 'Frontend',
    items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS', 'Astro', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend & Databases',
    items: ['Laravel', 'PHP', 'Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'MySQL', 'MongoDB', 'Firebase'],
  },
  {
    category: 'DevOps & Tools',
    items: ['Docker', 'Nginx', 'GitHub Actions', 'CI/CD', 'Git', 'Bitbucket', 'Postman', 'n8n'],
  },
  {
    category: 'AI-Assisted Development',
    items: ['Claude Code', 'GitHub Copilot', 'Cursor'],
  },
];
