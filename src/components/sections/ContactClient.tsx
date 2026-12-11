import { motion } from 'framer-motion';
import { useState } from 'react';
import { SITE } from '../../data/content';
import { staggerContainer, staggerItem } from '../../lib/motion';

export default function ContactClient() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="reveal section">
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
            project in mind? Let&apos;s talk.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start max-w-4xl mx-auto">
          {/* Left: contact details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="glass-card p-7"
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

          {/* Right: contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card p-7"
          >
            <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted mb-6">
              Send a message
            </h3>
            <form id="contact-form" onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold text-text-primary mb-1.5 uppercase tracking-wider"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-surface-alt text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-text-primary mb-1.5 uppercase tracking-wider"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-surface-alt text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-text-primary mb-1.5 uppercase tracking-wider"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 rounded-lg border border-border bg-surface-alt text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-vertical"
                  />
                </div>
                <button type="submit" className="btn btn-primary w-full py-3.5">
                  Send message
                </button>
                <div className="mt-2 text-sm min-h-[1.25rem]" role="status">
                  {sent && (
                    <span className="text-accent">
                      Thanks — message captured locally. I&apos;ll wire this up
                      to a real inbox soon.
                    </span>
                  )}
                </div>
              </div>
            </form>
            <p className="mt-5 text-[12px] text-text-muted">
              Form currently shows a client-side confirmation. To wire it up,
              point it at{' '}
              <a
                href="https://formspree.io/"
                target="_blank"
                rel="noreferrer"
                className="text-accent hover:underline"
              >
                Formspree
              </a>{' '}
              or EmailJS and replace the submit handler in ContactClient.tsx.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
