import { motion } from 'framer-motion';
import { SITE } from '../../data/content';
import { staggerContainer, staggerItem } from '../../lib/motion';

export default function ContactClient() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="max-w-2xl mx-auto mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="section-eyebrow justify-center"
          >
            <span className="font-mono">05</span> Contact
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-3xl md:text-4xl font-extrabold mb-6"
          >
            Let&apos;s build something.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-text-secondary leading-relaxed"
          >
            I&apos;m always open to new opportunities and collaborations. Have a
            project in mind? Reach out directly.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="glass-card p-7 max-w-md mx-auto"
        >
          <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted mb-6">
            Contact details
          </h3>
          <motion.ul
            className="space-y-5"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {[
              { label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
              { label: 'Phone', value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, '')}` },
              { label: 'Location', value: SITE.location, href: undefined },
              { label: 'LinkedIn', value: SITE.linkedinHandle, href: SITE.linkedin },
              { label: 'Available for', value: 'Freelance · Full-time · Contract', href: undefined },
            ].map((item) => (
              <motion.li key={item.label} variants={staggerItem} className="flex gap-4 items-start">
                <span className="flex-shrink-0 w-10 h-10 rounded-lg bg-surface-alt border border-border flex items-center justify-center text-accent font-semibold text-sm">
                  {item.label === 'Email'
                    ? '✉'
                    : item.label === 'Phone'
                    ? '☎'
                    : item.label === 'Location'
                    ? '📍'
                    : item.label === 'LinkedIn'
                    ? 'in'
                    : '💼'}
                </span>
                <div>
                  <p className="text-xs text-text-muted uppercase tracking-wide mb-0.5">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-text-primary font-medium hover:text-accent"
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-text-primary font-medium">{item.value}</p>
                  )}
                </div>
              </motion.li>
            ))}
          </motion.ul>

          <div className="flex gap-3 mt-8 pt-6 border-t border-border">
            <a
              href={SITE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-lg border border-border bg-surface-alt flex items-center justify-center text-text-secondary text-sm font-semibold hover:border-accent hover:text-accent transition-all"
            >
              gh
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-lg border border-border bg-surface-alt flex items-center justify-center text-text-secondary text-sm font-semibold hover:border-accent hover:text-accent transition-all"
            >
              in
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
