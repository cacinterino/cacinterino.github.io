import { motion } from 'framer-motion';

interface StackItem {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'devops';
}

const CENTERPIECE = {
  title: 'Booked.',
  subtitle: 'Appointment Booking Platform',
  role: 'Full Stack Developer (Solo)',
  description:
    'An online appointment booking platform for Philippine service businesses (clinics, salons, barbershops, spas) that replaces phone calls, walk-ins, and manual diaries with online booking and real-time availability checking.',
  stack: [
    { name: 'React 18 + TypeScript + Vite', category: 'frontend' },
    { name: 'Tailwind CSS v4', category: 'frontend' },
    { name: 'ASP.NET Core 9 Web API', category: 'backend' },
    { name: 'Clean Architecture · CQRS (MediatR)', category: 'backend' },
    { name: 'PostgreSQL 16 (EF Core 9)', category: 'database' },
    { name: 'ASP.NET Core Identity + JWT', category: 'backend' },
    { name: 'Docker Compose + Nginx', category: 'devops' },
  ] as StackItem[],
  features: [
    'Conflict-free booking — Postgres exclusion constraint guarantees exactly one winner per slot, clean 409 for the loser',
    'Asia/Manila timezone — all timestamps stored in UTC, converted at the API boundary',
    'Guest + authenticated booking with access codes',
    'Docker + Nginx containerization for repeatable deployments',
    'Idempotent booking creation via Idempotency-Key',
  ],
  apis: [
    { method: 'POST', path: '/api/bookings', desc: 'Create booking (idempotent)' },
    { method: 'GET', path: '/api/bookings/my-bookings', desc: 'View bookings' },
    { method: 'POST', path: '/api/bookings/{id}/cancel', desc: 'Cancel booking' },
    { method: 'POST', path: '/api/bookings/{id}/reschedule', desc: 'Reschedule booking' },
    { method: 'GET', path: '/api/bookings/calendar', desc: 'Calendar events' },
    { method: 'PUT', path: '/api/bookings/{id}/status', desc: 'Status transitions' },
    { method: 'GET', path: '/api/public/businesses/{slug}', desc: 'Public business discovery' },
    { method: 'GET', path: '/api/public/businesses/{slug}/availability', desc: 'Real-time slot availability' },
  ],
  designSystem: {
    name: 'Booked. design system',
    colors: [
      { name: 'Antique Brass', hex: '#B8862B' },
      { name: 'Warm Paper', hex: '#F5F0E4' },
      { name: 'Soft Ivory', hex: '#FFFDF8' },
      { name: 'Midnight Ink', hex: '#14213D' },
      { name: 'Sage', hex: '#4F7860' },
      { name: 'Slate', hex: '#5B6270' },
    ],
    typography: 'Fraunces (display) · IBM Plex Sans (body) · IBM Plex Mono (labels)',
    signature: 'Ticket cards — rotate-1 at rest, straighten + lift on hover',
  },
  notYetBuilt: [
    'PayMongo (GCash/Maya deposits)',
    'SignalR (real-time updates)',
    'Public booking wizard',
    'Customer dashboard',
    'Staff calendar',
    'Admin staff/schedules screens',
    'CI/CD deploy pipeline',
    'Playwright E2E tests',
  ],
} as const;

const OTHER_PROJECTS = [
  {
    slug: 'resource-management',
    title: 'Resource Management System',
    type: 'Internal system · Real-time',
    year: '2025',
    description:
      'Real-time Resource Management System syncing staff status instantly across internal teams, built with Next.js, TypeScript, Firebase, and JWT-authenticated REST APIs.',
    tags: ['Next.js', 'TypeScript', 'Firebase', 'JWT'],
  },
  {
    slug: 'inventory',
    title: 'Inventory Management Web App',
    type: 'Internal system · Laravel',
    year: '2025',
    description:
      'Replaced paper-based entry for 50 daily staff users. Laravel, Tailwind CSS, and Alpine.js, connected to a WordPress Online Store via webhooks, containerized with Docker and Nginx reverse proxy.',
    tags: ['Laravel', 'Tailwind', 'Alpine.js', 'Docker', 'WordPress'],
  },
  {
    slug: 'project-management',
    title: 'Project Management System',
    type: 'Backend · Internship',
    year: '2025',
    description:
      'Express.js / Node.js backend routes for a Project Management System, with CI/CD via GitHub Actions and API testing in Postman.',
    tags: ['Express.js', 'Node.js', 'GitHub Actions', 'Postman'],
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  frontend: 'var(--color-primary)',
  backend: 'var(--color-accent)',
  database: 'var(--color-text-muted)',
  devops: 'var(--color-primary)',
};

function Chip({ item }: { item: StackItem }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors"
      style={{
        backgroundColor: 'var(--color-surface-alt)',
        borderColor: 'var(--color-border)',
        color: CATEGORY_COLORS[item.category],
      }}
    >
      {item.name}
    </span>
  );
}

export default function ProjectsClient() {
  return (
    <section id="projects" className="section min-h-[70vh]">
      <div className="container">
        <div
          style={{
            maxWidth: '700px',
            margin: '0 auto var(--space-16)',
            textAlign: 'center',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex items-center justify-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Selected work
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold leading-tight text-text-primary mb-6"
          >
            Featured projects
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-text-secondary max-w-xl mx-auto mb-10 leading-relaxed"
          >
            A selection of things I&apos;ve built — with <strong>Booked.</strong> as the centerpiece case study.
          </motion.p>
        </div>

        {/* ===== CENTERPIECE CASE STUDY ===== */}
        <motion.div
          id="booked"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16 scroll-mt-24"
        >
          {/* Ticket card — rotate-1 at rest, straighten + lift on hover (Booked. signature) */}
          <motion.div
            style={{ rotate: -1 }}
            whileHover={{ rotate: 0, y: -12 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            className="relative rounded-2xl border border-border bg-surface shadow-xl overflow-hidden"
          >
            <div className="px-8 pt-8 pb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  Centerpiece case study
                </span>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <span className="text-xl font-bold text-primary">B.</span>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-text-primary leading-tight mb-1">
                    Booked.
                  </h3>
                  <p className="text-text-secondary text-lg">
                    Appointment Booking Platform
                  </p>
                  <p className="text-text-secondary text-sm mt-2 max-w-md">
                    Philippine service businesses · Full stack (solo)
                  </p>
                </div>
              </div>

              <p className="mt-6 text-text-secondary leading-relaxed">
                {CENTERPIECE.description}
              </p>

              {/* Stack */}
              <div className="mt-8">
                <h4 className="text-xs font-bold uppercase tracking-widest text-text-muted mb-3">
                  Tech stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {CENTERPIECE.stack.map((item) => (
                    <Chip key={item.name} item={item} />
                  ))}
                </div>
              </div>

              {/* Key features */}
              <div className="mt-8 border-t border-border pt-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-text-muted mb-4">
                  Key features (implemented)
                </h4>
                <ul className="space-y-3">
                  {CENTERPIECE.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-text-secondary text-sm leading-relaxed">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center mt-0.5">
                        {i + 1}
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* API contracts */}
              <div className="mt-8 border-t border-border pt-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-text-muted mb-3">
                  API contracts
                </h4>
                <div className="overflow-x-auto border border-border rounded-lg bg-surface-alt">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="px-3 py-2 text-text-muted font-normal uppercase">Method</th>
                        <th className="px-3 py-2 text-text-muted font-normal uppercase">Endpoint</th>
                        <th className="px-3 py-2 text-text-muted font-normal uppercase">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CENTERPIECE.apis.map((api) => (
                        <tr key={api.path} className="border-b border-border/50 hover:bg-primary/5">
                          <td className="px-3 py-2 font-mono text-primary font-bold">
                            {api.method}
                          </td>
                          <td className="px-3 py-2 font-mono text-text-primary">{api.path}</td>
                          <td className="px-3 py-2 text-text-secondary">{api.desc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Design system (SS4 color scheme example) */}
              <div className="mt-8 border-t border-border pt-6">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-text-muted">
                    Design system (SS4)
                  </h4>
                  <p className="text-xs text-text-muted">
                    Page colors derive from photo dominance (SS3)
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {CENTERPIECE.designSystem.colors.map((c) => (
                    <div
                      key={c.name}
                      className="flex flex-col items-center gap-1"
                    >
                      <div
                        className="w-10 h-10 rounded-lg border border-border"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span className="text-[10px] text-text-muted leading-tight">
                        {c.name}
                      </span>
                      <span className="text-[9px] text-text-muted">{c.hex}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] text-text-muted max-w-xs">
                  {CENTERPIECE.designSystem.typography} ·{' '}
                  {CENTERPIECE.designSystem.signature}
                </p>
              </div>

              {/* Transparency: what is NOT yet built */}
              <div className="mt-8 border-t border-border/50 pt-6 bg-surface/50 rounded-xl border border-border/30">
                <h4 className="text-xs font-bold uppercase tracking-widest text-text-secondary mb-3">
                  Not yet built (intentionally not claimed)
                </h4>
                <ul className="text-xs text-text-secondary space-y-1 leading-relaxed">
                  {CENTERPIECE.notYetBuilt.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="flex-shrink-0 w-3 h-3 rounded-full bg-text-muted mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Links */}
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#"
                  className="px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-colors"
                  rel="noreferrer"
                >
                  View case study
                </a>
                <a
                  href="#"
                  className="px-5 py-2.5 rounded-lg border border-border bg-transparent text-text-secondary text-sm font-semibold hover:text-primary hover:border-primary transition-colors"
                  rel="noreferrer"
                >
                  GitHub repo
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ===== OTHER PROJECTS GRID ===== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {OTHER_PROJECTS.map((project) => (
            <motion.div
              key={project.title}
              id={project.slug}
              initial={{ opacity: 0, y: 20, rotate: -1 }}
              whileInView={{ opacity: 1, y: 0, rotate: -1 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ rotate: 0, y: -8 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="relative rounded-xl border border-border bg-surface shadow-sm overflow-hidden flex flex-col scroll-mt-24"
            >
              <div className="h-40 bg-surface-alt flex items-center justify-center text-text-muted text-sm">
                [{project.title}]
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">
                    {project.year}
                  </span>
                  <span className="text-[10px] font-semibold text-primary">
                    {project.type}
                  </span>
                </div>
                <h4 className="text-xl font-bold text-text-primary mb-2">
                  {project.title}
                </h4>
                <p className="text-text-secondary text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium border"
                      style={{
                        backgroundColor: 'var(--color-primary-glow)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-primary)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto pt-4 border-t border-border/50">
                  <a
                    href="#"
                    className="text-sm font-semibold text-primary hover:underline"
                    rel="noreferrer"
                  >
                    View details →
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
