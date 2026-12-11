import { motion } from 'framer-motion';

export default function ContactClient() {
  return (
    <section id="contact" className="reveal section min-h-[70vh]">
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
            Get in touch
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold leading-tight text-text-primary mb-6"
          >
            Say hello
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-text-secondary max-w-xl mx-auto mb-12 leading-relaxed"
          >
            I&apos;m always open to new opportunities and collaborations. Have a project in mind? Let&apos;s talk.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: contact details */}
          <div className="lg:pr-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-10"
            >
              <h3 className="text-xl font-bold text-text-primary mb-6">Contact details</h3>
              <ul className="space-y-5">
                {[
                  {
                    label: 'Email',
                    value: 'interino.cac@gmail.com',
                    href: 'mailto:interino.cac@gmail.com',
                  },
                  {
                    label: 'Phone',
                    value: '+63 956 875 9640',
                    href: 'tel:+639568759640',
                  },
                  {
                    label: 'Location',
                    value: 'Quezon City, Philippines',
                    href: '#',
                  },
                  {
                    label: 'LinkedIn',
                    value: 'carl-andre-interino-b1428b2aa',
                    href: 'https://www.linkedin.com/in/carl-andre-interino-b1428b2aa',
                  },
                  {
                    label: 'Available for',
                    value: 'Freelance · Full-time · Contract',
                    href: '#',
                  },
                ].map((item) => (
                  <li key={item.label} className="flex gap-4 items-start">
                    <span
                      className="flex-shrink-0 w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center text-primary font-semibold text-sm"
                    >
                      {item.label === 'Email' ? '✉' : item.label === 'Phone' ? '☎' : item.label === 'Location' ? '📍' : item.label === 'LinkedIn' ? 'in' : '💼'}
                    </span>
                    <div>
                      <a
                        href={item.href}
                        className={`text-text-primary font-medium ${item.href.startsWith('http') ? 'hover:underline' : ''} ${item.label === 'LinkedIn' ? 'text-primary' : ''}`}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                      >
                        {item.value}
                      </a>
                      {item.label === 'Location' && (
                        <p className="text-[12px] text-text-muted mt-1">Open to relocation and remote work</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-10"
            >
              <h3 className="text-xl font-bold text-text-primary mb-4">Socials</h3>
              <div className="flex gap-3">
                {[
                  { label: 'GitHub', href: 'https://github.com/cacinterino', icon: 'cat' },
                  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/carl-andre-interino-b1428b2aa', icon: 'in' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-lg border border-border bg-surface flex items-center justify-center text-text-secondary text-sm font-semibold hover:bg-primary hover:text-white hover:border-primary transition-all group"
                  >
                    <span className="group-hover:translate-y-[-2px] transition-transform">{s.icon}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: photo (SS6 hover) + contact form */}
          <div className="lg:pl-8 flex flex-col gap-8">
            {/* SS6: Photo hover animation */}
            <motion.div
              whileHover={{ scale: 1.07, rotate: 4 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
              className="relative group rounded-2xl overflow-hidden border border-border bg-surface shadow-lg"
            >
              {/* Photo placeholder — drop real photo at public/assets/photos/carl.jpg */}
              <div
                className="h-72 bg-gradient-to-br from-primary/20 to-accent/20 relative group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-500"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl font-bold text-primary group-hover:text-white transition-colors">CI</span>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-lg border border-border shadow-sm">
                    <h4 className="font-bold text-text-primary">Carl Andre Interino</h4>
                    <p className="text-xs text-text-secondary mt-0.5">Full Stack Developer</p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-center text-text-muted text-sm">Hover → scale, rotate &amp; glow (SS6)</p>
            </motion.div>

            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-surface border border-border rounded-2xl p-8 shadow-lg max-w-md"
            >
              <h3 className="text-xl font-bold text-text-primary mb-6">Send a message</h3>
              <form id="contact-form" novalidate>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-text-primary mb-1.5 uppercase tracking-wider">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-text-primary mb-1.5 uppercase tracking-wider">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-text-primary mb-1.5 uppercase tracking-wider">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      required
                      placeholder="Tell me about your project..."
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-vertical"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full btn-primary py-3.5 rounded-lg text-base font-semibold"
                  >
                    Send message
                  </button>
                  <div id="form-message" className="mt-4 text-sm text-text-secondary min-h-[1.25rem]"></div>
                </div>
              </form>
              <p className="mt-5 text-[12px] text-text-muted">
                Form currently shows a client-side confirmation. To wire it up, point the form at{' '}
                <a
                  href="https://formspree.io/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary hover:underline"
                >
                  Formspree
                </a>{' '}
                or EmailJS and replace the submit handler in ContactClient.tsx.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
