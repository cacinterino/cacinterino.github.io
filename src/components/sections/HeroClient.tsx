import { motion } from 'framer-motion';
import { useState } from 'react';

export default function HeroClient() {
  const name = 'Carl Andre Interino';
  const letters = name.split('');
  const [swapped, setSwapped] = useState(false);

  const handleMouseEnter = () => setSwapped(true);
  const handleMouseLeave = () => setSwapped(false);

  // Render the name letter-by-letter so the first & last letters can swap
  // positions on hover via Framer Motion layoutId cross-animation.
  const nameLetters = letters.map((letter, i) => {
    let displayLetter = letter;
    let layoutId = String(i);

    if (swapped) {
      if (i === 0) {
        displayLetter = letters[letters.length - 1];
        layoutId = 'last';
      } else if (i === letters.length - 1) {
        displayLetter = letters[0];
        layoutId = 'first';
      }
    }

    return (
      <motion.span
        key={i}
        aria-hidden={true}
        layout
        layoutId={layoutId}
        style={{ display: 'inline-block' }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      >
        {displayLetter}
      </motion.span>
    );
  });

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-20" id="hero">
      {/* Decorative background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <motion.div
          className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px]"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-accent/10 blur-[120px]"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      <div className="container relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider"
        >
          <motion.div
            className="w-2 h-2 rounded-full bg-primary"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          Available for freelance &amp; full-time opportunities
        </motion.div>

        {/* Name with SS1 letter-swap on hover */}
        <motion.div
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="mb-6"
        >
          <motion.h1
            aria-label={`Hi, I'm ${name}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold leading-none text-text-primary mb-6"
          >
            Hi, I&apos;m{nameLetters}
          </motion.h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-text-secondary max-w-2xl mb-10 leading-relaxed"
        >
          I build thoughtful, accessible digital experiences — from concept to code.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#projects"
            className="btn-primary px-8 py-4 rounded-lg text-center text-base"
          >
            View my work
          </a>
          <a
            href="#contact"
            className="btn-outline px-8 py-4 rounded-lg text-center text-base"
          >
            Say hello
          </a>
        </motion.div>

        {/* Decorative underline accent */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 120 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 w-0 h-1 bg-primary rounded-full"
        />
      </div>
    </section>
  );
}
