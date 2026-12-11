import { motion } from 'framer-motion';
import { PROJECTS } from '../../data/content';

export default function ProjectsGrid() {
  const featured = PROJECTS.find((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="work" className="reveal section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="section-eyebrow"
        >
          <span className="font-mono">03</span> Work
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-3xl md:text-4xl font-extrabold mb-12"
        >
          Things I&apos;ve built.
        </motion.h2>

        {featured && (
          <motion.a
            href={featured.href}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -4 }}
            className="glass-card glass-card--hover group block p-8 md:p-10 mb-8 relative overflow-hidden"
          >
            <div
              className="glow-blob w-80 h-80 -top-20 -right-20 bg-primary/20 group-hover:bg-primary/30 transition-colors"
              aria-hidden
            />
            <div className="relative z-10">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                Centerpiece case study · {featured.year}
              </span>
              <h3 className="text-3xl md:text-4xl font-extrabold mt-3 mb-4">
                {featured.title}
              </h3>
              <p className="text-text-secondary max-w-xl leading-relaxed mb-6">
                {featured.blurb}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono px-2.5 py-1 rounded-md border border-border text-text-secondary bg-surface-alt"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-bold text-accent">
                Open case study
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </motion.a>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rest.map((project, i) => (
            <motion.a
              key={project.slug}
              href={project.href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass-card glass-card--hover group block p-6 flex flex-col h-full"
            >
              <span className="font-mono text-xs text-text-muted mb-3">{project.year}</span>
              <h3 className="text-lg font-bold text-text-primary mb-2">{project.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-4 flex-1">
                {project.blurb}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2 py-0.5 rounded border border-border text-text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-accent mt-auto">
                View details
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
