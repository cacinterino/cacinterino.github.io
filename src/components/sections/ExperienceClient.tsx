import { motion } from 'framer-motion';
import { EXPERIENCE } from '../../data/content';
import { staggerContainer, staggerItem } from '../../lib/motion';

export default function ExperienceClient() {
  return (
    <section id="experience" className="reveal section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="section-eyebrow"
        >
          <span className="font-mono">02</span> Experience
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-3xl md:text-4xl font-extrabold mb-12"
        >
          Where I&apos;ve worked.
        </motion.h2>

        <div className="relative pl-8 sm:pl-10">
          <div
            className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px"
            style={{
              background:
                'linear-gradient(to bottom, var(--color-accent), transparent)',
            }}
          />

          {EXPERIENCE.map((job, i) => (
            <motion.div
              key={job.role + job.period}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative mb-12 last:mb-0"
            >
              <span
                className="absolute -left-8 sm:-left-10 top-1.5 w-4 h-4 rounded-full border-2"
                style={{
                  background: 'var(--color-bg)',
                  borderColor: 'var(--color-accent)',
                  boxShadow: '0 0 12px rgba(56,189,248,0.5)',
                }}
              />

              <div className="glass-card glass-card--hover p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-text-primary">{job.role}</h3>
                  <span className="font-mono text-xs text-accent uppercase tracking-widest">
                    {job.period}
                  </span>
                </div>
                <p className="text-text-secondary text-sm mb-4">
                  {job.company} · {job.location}
                </p>
                <motion.ul
                  className="space-y-2 mb-5"
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  {job.bullets.map((bullet) => (
                    <motion.li
                      key={bullet}
                      variants={staggerItem}
                      className="text-sm text-text-secondary leading-relaxed flex gap-2.5"
                    >
                      <span className="text-accent flex-shrink-0">▸</span>
                      {bullet}
                    </motion.li>
                  ))}
                </motion.ul>
                <div className="flex flex-wrap gap-2">
                  {job.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-md border border-border text-text-secondary bg-surface-alt"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
