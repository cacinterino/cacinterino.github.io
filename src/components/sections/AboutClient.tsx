import { motion } from 'framer-motion';
import GithubStats from './GithubStats';
import CountUp from '../ui/CountUp';
import { EDUCATION, SITE } from '../../data/content';
import { staggerContainer, staggerItem } from '../../lib/motion';

const STATS: { label: string; countTo?: number; suffix?: string; text?: string }[] = [
  { label: 'Years pro experience', countTo: 1, suffix: '+' },
  { label: 'Daily users served', countTo: 50, suffix: '+' },
  { label: 'Graduated', text: 'Magna Cum Laude' },
];

export default function AboutClient() {
  return (
    <section id="about" className="reveal section">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="section-eyebrow"
            >
              <span className="font-mono">01</span> About
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="text-3xl md:text-4xl font-extrabold mb-6"
            >
              A developer who ships.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-text-secondary leading-relaxed space-y-4 max-w-xl"
            >
              <p>
                I&apos;m a <strong className="text-text-primary">full stack developer</strong>{' '}
                based in {SITE.location}, building internal systems, REST APIs, and
                booking platforms that replace manual, paper-based workflows with
                real-time software used by real staff every day.
              </p>
              <p>
                At Dotty Solutions Inc. I led a real-time resource management system
                syncing staff status across teams, shipped an inventory app now used
                by 50+ daily users, and wired up n8n automation and an in-Slack AI
                chatbot. On the side, I built{' '}
                <strong className="text-text-primary">Booked.</strong> — a full
                appointment-booking platform — solo, end to end.
              </p>
              <p>
                I&apos;m a <strong className="text-text-primary">Magna Cum Laude</strong>{' '}
                Computer Science graduate from {EDUCATION.school}.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card glass-card--hover px-5 py-4 text-center min-w-[140px]"
                >
                  <div className="text-xl font-extrabold text-accent font-mono">
                    {stat.countTo !== undefined ? (
                      <CountUp to={stat.countTo} suffix={stat.suffix} />
                    ) : (
                      stat.text
                    )}
                  </div>
                  <div className="text-text-muted text-[11px] uppercase tracking-widest mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            <div className="glass-card p-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted mb-4">
                Education
              </h3>
              <p className="text-text-primary font-semibold">{EDUCATION.degree}</p>
              <p className="text-text-secondary text-sm mt-1">
                {EDUCATION.school} · {EDUCATION.period}
              </p>
              <motion.ul
                className="mt-4 space-y-1.5"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.6 }}
              >
                {EDUCATION.notes.map((note) => (
                  <motion.li
                    key={note}
                    variants={staggerItem}
                    className="text-xs text-text-muted flex gap-2"
                  >
                    <span className="text-accent">·</span>
                    {note}
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            <GithubStats />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
