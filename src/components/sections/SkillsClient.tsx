import { motion } from 'framer-motion';
import { SKILLS } from '../../data/content';
import { staggerContainer, staggerItem } from '../../lib/motion';

export default function SkillsClient() {
  return (
    <section id="skills" className="reveal section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="section-eyebrow"
        >
          <span className="font-mono">04</span> Skills
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-3xl md:text-4xl font-extrabold mb-12"
        >
          What I work with.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILLS.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card p-6"
            >
              <h3 className="text-sm font-bold uppercase tracking-widest text-text-muted mb-4">
                {group.category}
              </h3>
              <motion.div
                className="flex flex-wrap gap-2"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                {group.items.map((item) => (
                  <motion.span
                    key={item}
                    variants={staggerItem}
                    whileHover={{ scale: 1.06, y: -2 }}
                    className="text-xs font-mono px-2.5 py-1.5 rounded-md border border-border text-text-secondary bg-surface-alt hover:border-accent hover:text-accent transition-colors cursor-default"
                  >
                    {item}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
