import { motion } from 'framer-motion';

export default function AboutClient() {
  const stats = [
    { label: 'Years experience', value: '1+' },
    { label: 'Daily users served', value: '50+' },
    { label: 'Graduated', value: 'Magna cum laude' },
  ];

  return (
    <section
      id="about"
      className="reveal section min-h-[70vh] flex flex-col lg:flex-row items-center"
    >
      {/* Left: CV content */}
      <div className="lg:w-1/2 px-4 mb-12 lg:mb-0 order-2 lg:order-1">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h2 className="section-title">About me</h2>
          <span className="section-divider mb-6"></span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-text-secondary leading-relaxed mb-10 max-w-xl"
        >
          <p className="mb-6 text-lg">
            I'm a{' '}
            <span className="font-semibold text-text-primary">
              full stack developer
            </span>{' '}
            based in Quezon City, Philippines, with 1 year of professional
            experience building internal systems, REST APIs, and inventory apps
            that replace paper-based workflows for 50+ daily users.
          </p>
          <p className="mb-6 text-lg">
            I led development of a real-time Resource Management System
            (Next.js, TypeScript, Firebase, JWT) and built n8n workflows that
            post staff status to Slack plus an in-Slack AI chatbot. I'm a{' '}
            <span className="font-semibold text-text-primary">
              Magna cum laude
            </span>{' '}
            Computer Science graduate from AMA University.
          </p>
          <p className="text-lg">
            <span className="font-semibold text-text-primary">
              📍 Quezon City, Philippines
            </span>{' · '}
            Open to relocation and remote work
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-surface border border-border rounded-lg p-4 text-center shadow-sm min-w-[140px]"
            >
              <div className="text-2xl font-bold text-primary">{stat.value}</div>
              <div className="text-text-muted text-sm uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Right: floating photo (SS2) — click bottom to go to next page */}
      <div className="lg:w-1/2 px-4 order-1 lg:order-2 flex justify-center">
        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative group max-w-xs"
        >
          {/* Photo placeholder — drop real photo at public/assets/photos/carl.jpg */}
          <div className="relative rounded-xl overflow-hidden border border-border bg-surface shadow-lg">
            <div
              className="h-80 bg-gradient-to-br from-primary/15 to-accent/15 relative"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-5xl font-bold text-primary">CI</span>
              </div>
              {/* Bottom click strip → next page */}
              <a
                href="/projects"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-t-lg rounded-bl-lg rounded-br-lg text-sm font-semibold uppercase tracking-wider transition-all hover:bg-primary-hover"
                aria-label="View my work"
              >
                View work
                <span className="text-xs">→</span>
              </a>
            </div>
          </div>
          <p className="mt-4 text-center text-text-muted text-sm">
            Float → click bottom to see my work
          </p>
        </motion.div>
      </div>
    </section>
  );
}
